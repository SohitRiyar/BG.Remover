import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  { q: "How does PixelClear AI work?", a: "Upload your image and our AI model instantly detects the foreground subject, removes the background, and delivers a transparent PNG — all in under 5 seconds." },
  { q: "What image formats are supported?", a: "We support JPG, PNG, and WEBP files up to 10MB." },
  { q: "Is my data secure?", a: "Absolutely. All uploaded images are processed in real-time and automatically deleted after processing. We never store your images permanently." },
  { q: "Can I use it for free?", a: "Yes! Free users get 5 background removals per day with standard resolution downloads. Upgrade to Pro for unlimited HD downloads." },
  { q: "What payment methods do you accept?", a: "We accept all major cards, UPI, and net banking via Razorpay." },
];

const FAQSection = () => (
  <section className="py-24 bg-card/50">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border border-border/50 rounded-xl px-6 data-[state=open]:bg-card">
              <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline py-4">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground pb-4">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FAQSection;
