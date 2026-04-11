import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CTASection = () => (
  <section className="py-24">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center rounded-3xl bg-gradient-primary p-12"
      >
        <h2 className="text-3xl font-bold text-primary-foreground mb-4">Ready to Get Started?</h2>
        <p className="text-primary-foreground/80 mb-8">
          Remove backgrounds from your images in seconds. No signup required.
        </p>
        <Link to="/app">
          <Button size="xl" className="bg-background text-foreground hover:bg-background/90 shadow-lg gap-2">
            Try It Free <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
