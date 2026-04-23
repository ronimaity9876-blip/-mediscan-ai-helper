import { Heart, Shield, Sparkles } from "lucide-react";

export function Header() {
  return (
    <header className="w-full py-6 px-4">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
            <div className="relative p-2.5 rounded-xl bg-gradient-hero shadow-glow">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight">
              Mediscan<span className="text-primary">_Ai</span>
            </h1>
            <p className="text-xs text-muted-foreground">
              Smart Health Reports
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
          <Shield className="w-4 h-4" />
          <span>Secure & Private</span>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="relative py-12 px-4 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-10 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-pulse-soft delay-200" />
      </div>

      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border mb-6 animate-fade-in-up">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">
            AI-Powered Analysis
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4 animate-fade-in-up delay-100">
          Samjhiye Apni{" "}
          <span className="text-gradient">Health Report</span>
        </h2>

        <p className="text-lg text-muted-foreground max-w-lg mx-auto animate-fade-in-up delay-200">
          Upload your medical report and get simple explanations in Hindi &
          Hinglish. No medical knowledge needed!
        </p>

        <p className="text-base text-primary font-medium mt-3 animate-fade-in-up delay-300">
          अपनी रिपोर्ट आसानी से समझें 🩺
        </p>
      </div>
    </section>
  );
}
