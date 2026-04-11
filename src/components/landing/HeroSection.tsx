import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Upload, ArrowRight, Zap } from "lucide-react";
import { motion } from "framer-motion";

const HeroSection = () => (
  <section className="relative pt-32 pb-20 overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0 bg-gradient-hero" />
    <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
    <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <Zap className="w-3.5 h-3.5" />
          AI-Powered Background Removal
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
          Remove Backgrounds{" "}
          <span className="text-gradient">Instantly</span>{" "}
          with AI
        </h1>

        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
          Upload any image and get a clean, transparent background in under 5 seconds. No design skills needed.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/app">
            <Button variant="hero" size="xl" className="gap-3">
              <Upload className="w-5 h-5" />
              Upload Image
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link to="/pricing">
            <Button variant="hero-outline" size="xl">
              View Pricing
            </Button>
          </Link>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Free to try • No signup required • JPG, PNG, WEBP supported
        </p>
      </motion.div>

      {/* Demo preview */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-16 max-w-4xl mx-auto"
      >
        <div className="relative rounded-2xl border border-border/50 bg-card p-2 shadow-lg">
          <div className="rounded-xl bg-muted/50 aspect-video flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-primary mx-auto mb-4 flex items-center justify-center animate-float">
                <Upload className="w-7 h-7 text-primary-foreground" />
              </div>
              <p className="text-muted-foreground font-medium">Drop your image here to see the magic</p>
              <p className="text-sm text-muted-foreground/60 mt-1">or click to browse files</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
