import { Zap, Shield, Download, Layers, Clock, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "Results in under 5 seconds using advanced AI models." },
  { icon: Shield, title: "Secure & Private", desc: "Images auto-deleted after processing. No permanent storage." },
  { icon: Download, title: "HD Downloads", desc: "Get high-resolution transparent PNGs for professional use." },
  { icon: Layers, title: "Before/After", desc: "Compare originals with results using an interactive slider." },
  { icon: Clock, title: "No Waiting", desc: "Real-time processing with instant preview of results." },
  { icon: Smartphone, title: "Works Everywhere", desc: "Fully responsive design optimized for mobile and desktop." },
];

const FeaturesSection = () => (
  <section className="py-24 bg-card/50">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose PixelClear AI?</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Professional background removal powered by cutting-edge AI technology.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all duration-300">
              <f.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
