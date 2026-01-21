import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ProcessCard } from "@/components/ui/ProcessCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import {
  MessageSquare,
  Calendar,
  Package,
  Puzzle,
  Shield,
  TrendingUp,
  Sparkles,
  Users,
  ArrowRight,
  Zap,
  Target,
  Plus
} from "lucide-react";

// Images
import heroRobot from "@/assets/hero-robot.jpg";
import processDiscovery from "@/assets/process-discovery.jpg";
import processDesign from "@/assets/process-design.jpg";
import processDevelopment from "@/assets/process-development.jpg";
import processLaunch from "@/assets/process-launch.jpg";

const services = [
  {
    icon: <MessageSquare className="w-6 h-6 text-purple" />,
    title: "AI-Powered Customer Service",
    description: "Automate 80% of routine queries and turn your support center into a revenue driver.",
  },
  {
    icon: <Calendar className="w-6 h-6 text-purple" />,
    title: "Automated Scheduling & Operations",
    description: "Eliminate no-shows and recover thousands in lost revenue with intelligent automation.",
  },
  {
    icon: <Package className="w-6 h-6 text-purple" />,
    title: "Intelligent Inventory Management",
    description: "Prevent stockouts and make data-driven decisions with predictive forecasting.",
  },
  {
    icon: <Puzzle className="w-6 h-6 text-purple" />,
    title: "Micro Tools & Extensions",
    description: "Lightweight tools powered by AI to boost productivity.",
  },
];

const features = [
  {
    icon: <Shield className="w-5 h-5 text-purple" />,
    title: "High-Trust Engineering",
    description: "Research-backed methods with transparent communication.",
  },
  {
    icon: <TrendingUp className="w-5 h-5 text-purple" />,
    title: "Built for Scale",
    description: "Your product grows without breaking.",
  },
  {
    icon: <Sparkles className="w-5 h-5 text-purple" />,
    title: "Gen AI Expertise",
    description: "Deep experience with LLMs and custom AI.",
  },
  {
    icon: <Users className="w-5 h-5 text-purple" />,
    title: "User-Centered Design",
    description: "Every feature is intuitive and purposeful.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "Understand challenges and design a strategic AI roadmap.",
    image: processDiscovery,
  },
  {
    number: "02",
    title: "Design & Prototype",
    description: "Detailed wireframes and interactive prototypes.",
    image: processDesign,
  },
  {
    number: "03",
    title: "Development & Testing",
    description: "Rigorous testing and continuous collaboration.",
    image: processDevelopment,
  },
  {
    number: "04",
    title: "Launch & Growth",
    description: "Deploy and optimize for continued success.",
    image: processLaunch,
  },
];

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center grid-pattern-left grid-pattern-right overflow-hidden">
        {/* Hero Glow */}
        <div className="absolute inset-0 hero-glow pointer-events-none" />

        {/* Decorative elements - Exact positions from reference */}
        {/* Top left sparkle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute top-[100px] left-[100px] w-5 h-5 text-muted-foreground/30"
        >
          <Sparkles className="w-full h-full" />
        </motion.div>

        {/* Top right target/circle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="absolute top-[120px] right-[150px] w-10 h-10 text-purple/25"
        >
          <Target className="w-full h-full" />
        </motion.div>

        {/* Right side plus */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="absolute top-[120px] right-[930px] w-4 h-4 text-muted-foreground/20"
        >
          <Plus className="w-full h-full" />
        </motion.div>

        {/* Bottom left plus */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-[450px] left-[40px] w-4 h-4 text-muted-foreground/15"
        >
          <Plus className="w-full h-full" />
        </motion.div>

        {/* Bottom right sparkle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="absolute bottom-[350px] right-[150px] w-6 h-6 text-purple/20"
        >
          <Sparkles className="w-full h-full" />
        </motion.div>

        {/* Bottom right plus */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="absolute bottom-[450px] right-[890px] w-4 h-4 text-muted-foreground/15"
        >
          <Plus className="w-full h-full" />
        </motion.div>

        <div className="container mx-auto px-6 py-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-[56px] font-bold text-foreground max-w-4xl mx-auto leading-[1.15]"
          >
            Building <span className="gradient-text">Intelligent</span>, scalable AI<br />
            solutions for the <span className="gradient-text">Next<br />Generation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base text-muted-foreground max-w-2xl mx-auto"
          >
            Your premier AI & Software engineering partner – transforming ideas into
            reliable, high-performance products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-foreground text-foreground text-sm font-medium rounded-lg hover:bg-foreground hover:text-background transition-all duration-300"
            >
              Explore our services
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple text-white text-sm font-medium rounded-lg hover:bg-purple-dark transition-all duration-300 shadow-button"
            >
              Book a Strategy Call
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Purple accent bar */}
              <div className="absolute -left-6 top-0 bottom-0 w-1 bg-purple rounded-full" />
              <img
                src={heroRobot}
                alt="AI Technology"
                className="rounded-2xl shadow-card w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="pill pill-purple text-xs font-semibold uppercase tracking-wider">
                About Us
              </span>
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">Engineering Trust.</span>{" "}
                <span className="text-purple">Delivering Intelligence.</span>
              </p>
              <h2 className="text-3xl font-bold text-foreground">At Cogniq AI</h2>
              <p className="text-muted-foreground leading-relaxed">
                We don't just develop features, we build full-scale AI systems
                designed for clarity, transparency, and long-term growth. From
                startups to enterprises, we partner with teams that want to
                innovate without compromising on <strong>quality</strong>.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple text-white text-sm font-medium rounded-lg hover:bg-purple-dark transition-all duration-300 shadow-button"
              >
                Know more about Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground section-title-underline inline-block">
              OUR SERVICES
            </h2>
            <p className="mt-4 text-muted-foreground">
              Solve your biggest challenges with end-to-end AI <span className="text-purple">solutions</span>.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.1}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-purple transition-colors"
            >
              View all Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground section-title-underline inline-block">
                WHY CHOOSE US
              </h2>
              <p className="mt-4 text-muted-foreground">
                Passion for precision, commitment to quality.
              </p>
            </motion.div>

            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground section-title-underline inline-block">
                OUR PROCESS
              </h2>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-muted-foreground"
            >
              From concept to creation, seamlessly.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <ProcessCard
                key={index}
                number={step.number}
                title={step.title}
                description={step.description}
                image={step.image}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Unlock AI Potential Banner */}
      <section className="py-8 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-purple/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-purple" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Unlock AI Potential</h3>
                <p className="text-sm text-muted-foreground">
                  Discover how we can transform your operations
                </p>
              </div>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground text-sm font-medium rounded-lg hover:bg-gray-light transition-colors"
            >
              Explore Solutions
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </Layout>
  );
}
