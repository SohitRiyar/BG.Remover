import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Sarah M.", role: "E-commerce Owner", text: "Saves me hours every week. Product photos look professional in seconds.", rating: 5 },
  { name: "Alex T.", role: "Graphic Designer", text: "The quality is incredible. I use it daily for client projects.", rating: 5 },
  { name: "Priya K.", role: "Content Creator", text: "So fast and easy! Way better than manual editing in Photoshop.", rating: 5 },
];

const TestimonialsSection = () => (
  <section className="py-24">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl font-bold text-foreground mb-4">Loved by Creators</h2>
        <p className="text-muted-foreground">Join thousands of happy users worldwide.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-card border border-border/50"
          >
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm text-foreground mb-4 leading-relaxed">"{t.text}"</p>
            <div>
              <p className="text-sm font-semibold text-foreground">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
