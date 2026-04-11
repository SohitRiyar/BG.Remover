import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CreditCard, BarChart3, Zap, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const stats = [
  { icon: Zap, label: "Images Processed", value: "0" },
  { icon: CreditCard, label: "Credits Remaining", value: "5" },
  { icon: BarChart3, label: "Plan", value: "Free" },
  { icon: Clock, label: "Member Since", value: "Today" },
];

const DashboardPage = () => (
  <>
    <Helmet>
      <title>Dashboard — PixelClear AI</title>
    </Helmet>
    <Navbar />
    <main className="pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Your account overview</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border/50"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <s.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="rounded-2xl bg-card border border-border/50 p-8 text-center">
          <h2 className="text-lg font-bold text-foreground mb-2">Upgrade to Pro</h2>
          <p className="text-sm text-muted-foreground mb-6">Get unlimited HD downloads and priority processing.</p>
          <Link to="/pricing">
            <Button variant="hero" size="lg">View Plans</Button>
          </Link>
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default DashboardPage;
