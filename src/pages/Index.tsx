import { useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Header, Hero } from "@/components/Header";
import { ReportUpload } from "@/components/ReportUpload";
import { ResultsTable } from "@/components/ResultsTable";
import { ExplanationCard } from "@/components/ExplanationCard";
import { Disclaimer, Footer } from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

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
  error?: string;
}

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const analyzeReport = useCallback(
    async (base64: string) => {
      setIsLoading(true);
      setResult(null);

      try {
        const { data, error } = await supabase.functions.invoke("analyze-report", {
          body: { imageBase64: base64 },
        });

        if (error) {
          throw new Error(error.message);
        }

        if (data.error) {
          toast({
            title: "Analysis Error",
            description: data.error,
            variant: "destructive",
          });
        }

        setResult(data);
      } catch (err) {
        console.error("Error analyzing report:", err);
        toast({
          title: "Something went wrong",
          description: "Please try again with a clear image of your report.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    },
    [toast]
  );

  const handleImageSelect = useCallback(
    (base64: string) => {
      analyzeReport(base64);
    },
    [analyzeReport]
  );

  return (
    <>
      <Helmet>
        <title>Mediscan_Ai - Understand Your Medical Reports in Hindi</title>
        <meta
          name="description"
          content="Upload your CBC, Blood Sugar reports and get simple AI explanations in English, Hindi & Hinglish. No medical knowledge needed!"
        />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <Hero />

        <main className="flex-1 px-4 pb-12">
          <div className="max-w-2xl mx-auto space-y-10">
            {/* Upload Section */}
            <section className="animate-fade-in-up delay-300">
              <ReportUpload
                onImageSelect={handleImageSelect}
                isLoading={isLoading}
              />
            </section>

            {/* Results Section */}
            {result && result.values && result.values.length > 0 && (
              <section>
                <ResultsTable
                  values={result.values}
                  reportType={result.reportType}
                />
              </section>
            )}

            {/* Explanation Section */}
            {result && result.explanationEnglish && (
              <section>
                <ExplanationCard
                  explanationEnglish={result.explanationEnglish}
                  explanationHinglish={result.explanationHinglish}
                  explanationHindi={result.explanationHindi}
                />
              </section>
            )}

            {/* Disclaimer */}
            {result && <Disclaimer />}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
