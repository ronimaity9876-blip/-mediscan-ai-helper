import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface HealthValue {
  name: string;
  nameHindi: string;
  value: string;
  unit: string;
  normalRange: string;
  status: "normal" | "low" | "high";
}

interface AnalysisResult {
  values: HealthValue[];
  explanationEnglish: string;
  explanationHinglish: string;
  explanationHindi: string;
  reportType: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      throw new Error("No image provided");
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Analyzing medical report with AI...");

    const prompt = `You are a medical report analyzer. Analyze this medical report image and extract the following information.

IMPORTANT: Respond ONLY with a valid JSON object, no markdown, no code blocks, just pure JSON.

Extract these values if present:
- Haemoglobin (Hemoglobin)
- WBC (White Blood Cell Count)
- Platelet Count
- RBC (Red Blood Cell Count)
- Blood Sugar (Fasting or Random)
- Any other important values you find

For each value, determine if it's Normal, Low, or High based on standard medical ranges:
- Hemoglobin: Male 13.5-17.5 g/dL, Female 12-15.5 g/dL (assume average if gender unknown: 12-17 g/dL)
- WBC: 4,500-11,000 cells/mcL
- Platelet Count: 150,000-400,000 cells/mcL
- RBC: 4.5-5.5 million cells/mcL
- Fasting Blood Sugar: 70-100 mg/dL (normal), 100-125 (prediabetic), >126 (diabetic)
- Random Blood Sugar: 70-140 mg/dL (normal)

Respond with this exact JSON structure:
{
  "values": [
    {
      "name": "Hemoglobin",
      "nameHindi": "हीमोग्लोबिन",
      "value": "12.5",
      "unit": "g/dL",
      "normalRange": "12-17 g/dL",
      "status": "normal"
    }
  ],
  "explanationEnglish": "Write a simple English explanation that common people can understand. Avoid complex medical terms. Example: Your blood test looks good overall...",
  "explanationHinglish": "Yahan Hinglish mein simple explanation likho jo normal logon ko samajh aaye. Medical terms avoid karo. Example: Aapka blood test dekhne mein theek lag raha hai...",
  "explanationHindi": "यहां हिंदी में सरल व्याख्या लिखें जो आम लोगों को समझ आए।",
  "reportType": "CBC Report"
}

If you cannot read the report clearly or if it's not a medical report, return:
{
  "values": [],
  "explanationEnglish": "Having trouble reading this report. Please upload a clearer image.",
  "explanationHinglish": "Is report ko padhne mein problem ho rahi hai. Please clear image upload karein.",
  "explanationHindi": "इस रिपोर्ट को पढ़ने में समस्या हो रही है। कृपया स्पष्ट छवि अपलोड करें।",
  "reportType": "Unknown"
}`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${imageBase64}`,
                },
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Service temporarily unavailable. Please try again later." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("No response from AI");
    }

    console.log("AI response received:", content.substring(0, 200));

    // Parse the JSON response - clean up any markdown formatting
    let cleanedContent = content.trim();
    if (cleanedContent.startsWith("```json")) {
      cleanedContent = cleanedContent.slice(7);
    }
    if (cleanedContent.startsWith("```")) {
      cleanedContent = cleanedContent.slice(3);
    }
    if (cleanedContent.endsWith("```")) {
      cleanedContent = cleanedContent.slice(0, -3);
    }
    cleanedContent = cleanedContent.trim();

    let result: AnalysisResult;
    try {
      result = JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error("Failed to parse AI response:", cleanedContent);
      result = {
        values: [],
        explanationEnglish: "There was an issue analyzing the report. Please try again or upload a clearer image.",
        explanationHinglish: "Report ko analyze karne mein thodi problem hui. Please dobara try karein ya clear image upload karein.",
        explanationHindi: "रिपोर्ट का विश्लेषण करने में समस्या हुई। कृपया दोबारा प्रयास करें या स्पष्ट छवि अपलोड करें।",
        reportType: "Unknown",
      };
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in analyze-report:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Unknown error occurred",
        values: [],
        explanationEnglish: "Something went wrong. Please try again in a moment.",
        explanationHinglish: "Kuch gadbad ho gayi. Please thodi der baad dobara try karein.",
        explanationHindi: "कुछ गड़बड़ हो गई। कृपया थोड़ी देर बाद दोबारा प्रयास करें।",
        reportType: "Error"
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
