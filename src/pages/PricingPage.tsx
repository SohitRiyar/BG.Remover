import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    desc: "Try it out with basic features",
    features: ["5 images per day", "Standard resolution", "Basic processing speed", "PNG downloads"],
    cta: "Get Started",
    variant: "hero-outline" as const,
    popular: false,
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/month",
    desc: "Unlimited HD for professionals",
    features: ["Unlimited images", "HD resolution", "Priority processing", "Transparent PNG", "API access", "Priority support"],
    cta: "Upgrade to Pro",
    variant: "hero" as const,
    popular: true,
  },
  {
    name: "Credits",
    price: "₹199",
    period: "for 50 images",
    desc: "Pay as you go",
    features: ["50 HD images", "Never expires", "Full HD resolution", "Bulk processing"],
    cta: "Buy Credits",
    variant: "hero-outline" as const,
    popular: false,
  },
];

const PricingPage = () => (
  <>
    <Helmet>
      <title>Pricing — PixelClear AI</title>
      <meta name="description" content="Affordable pricing plans for AI background removal. Free plan available." />
    </Helmet>
    <Navbar />
    <main className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h1>
          <p className="text-muted-foreground max-w-md mx-auto">Choose the plan that works for you. Upgrade or cancel anytime.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-2xl border ${
                plan.popular
                  ? "border-primary shadow-glow bg-card"
                  : "border-border/50 bg-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-semibold">
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{plan.desc}</p>
              <div className="mt-6 mb-6">
                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                <span className="text-sm text-muted-foreground ml-1">{plan.period}</span>
              </div>
              <Button variant={plan.variant} className="w-full mb-6" size="lg">
                {plan.cta}
              </Button>
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-foreground">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default PricingPage;
