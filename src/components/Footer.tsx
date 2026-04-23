import { AlertTriangle } from "lucide-react";

export function Disclaimer() {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-start gap-3 p-4 rounded-xl bg-warning-soft/50 border border-warning/20">
        <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold text-warning mb-1">Important Disclaimer</p>
          <p className="text-warning/80 leading-relaxed">
            This app is for <strong>informational purposes only</strong> and is{" "}
            <strong>not a substitute for professional medical advice</strong>.
            Always consult a qualified doctor for diagnosis and treatment.
          </p>
          <p className="text-warning/80 mt-2 leading-relaxed">
            यह ऐप केवल जानकारी के लिए है। कृपया हमेशा डॉक्टर से परामर्श लें।
          </p>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="w-full py-8 px-4 border-t border-border mt-12 bg-muted/30">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-left">
          <h3 className="text-lg font-bold text-foreground">
            Mediscan<span className="text-primary">_Ai</span>
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Empowering patients with clear health insights.
          </p>
        </div>
        
        <div className="flex gap-6 text-sm text-muted-foreground font-medium">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Contact Support</a>
        </div>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Mediscan Ai. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
