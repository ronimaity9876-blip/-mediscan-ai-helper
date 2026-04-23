import { useState } from "react";
import { MessageCircle, Languages } from "lucide-react";

interface ExplanationCardProps {
  explanationEnglish: string;
  explanationHinglish: string;
  explanationHindi: string;
}

type Language = "english" | "hinglish" | "hindi";

export function ExplanationCard({
  explanationEnglish,
  explanationHinglish,
  explanationHindi,
}: ExplanationCardProps) {
  const [language, setLanguage] = useState<Language>("english");

  const explanations: Record<Language, string> = {
    english: explanationEnglish,
    hinglish: explanationHinglish,
    hindi: explanationHindi,
  };

  const languageLabels: Record<Language, string> = {
    english: "English",
    hinglish: "Hinglish",
    hindi: "हिंदी",
  };

  return (
    <div className="w-full animate-fade-in-up delay-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-accent/10">
          <MessageCircle className="w-5 h-5 text-accent" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-foreground">
            AI Explanation / समझाइए
          </h3>
          <p className="text-sm text-muted-foreground">
            Simple explanation for everyone
          </p>
        </div>
      </div>

      {/* Language Toggle */}
      <div className="flex items-center gap-2 mb-4">
        <Languages className="w-4 h-4 text-muted-foreground" />
        <div className="inline-flex rounded-full bg-secondary p-1">
          {(["english", "hinglish", "hindi"] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                language === lang
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {languageLabels[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Explanation Content */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-card p-6 shadow-md">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative">
          <p
            className={`text-lg leading-relaxed text-foreground ${
              language === "hindi" ? "font-medium" : ""
            }`}
          >
            {explanations[language]}
          </p>
        </div>
      </div>
    </div>
  );
}
