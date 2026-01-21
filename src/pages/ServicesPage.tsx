import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { CTASection } from "@/components/sections/CTASection";
import { 
  MessageSquare, 
  Calendar, 
  Package, 
  Puzzle,
  Bot,
  Workflow,
  BarChart3,
  Cog
} from "lucide-react";

const services = [
  {
    icon: <MessageSquare className="w-6 h-6 text-purple" />,
    title: "AI-Powered Customer Service",
    description: "Automate 80% of routine queries and turn your support center into a revenue driver. Our AI agents handle customer inquiries 24/7 with human-like understanding.",
  },
  {
    icon: <Calendar className="w-6 h-6 text-purple" />,
    title: "Automated Scheduling & Operations",
    description: "Eliminate no-shows and recover thousands in lost revenue with intelligent automation. Smart scheduling that learns from your patterns.",
  },
  {
    icon: <Package className="w-6 h-6 text-purple" />,
    title: "Intelligent Inventory Management",
    description: "Prevent stockouts and make data-driven decisions with predictive forecasting. AI-powered inventory optimization for modern businesses.",
  },
  {
    icon: <Puzzle className="w-6 h-6 text-purple" />,
    title: "Micro Tools & Extensions",
    description: "Lightweight tools powered by AI to boost productivity. Custom browser extensions and integrations built for your specific workflows.",
  },
  {
    icon: <Bot className="w-6 h-6 text-purple" />,
    title: "Custom AI Agents",
    description: "Purpose-built AI agents that understand your business context. From sales to support, we create intelligent agents that work for you.",
  },
  {
    icon: <Workflow className="w-6 h-6 text-purple" />,
    title: "Workflow Automation",
    description: "Streamline complex business processes with intelligent automation. Connect your tools and let AI handle the repetitive work.",
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-purple" />,
    title: "AI Analytics & Insights",
    description: "Transform raw data into actionable insights. Our AI analyzes patterns and trends to help you make smarter business decisions.",
  },
  {
    icon: <Cog className="w-6 h-6 text-purple" />,
    title: "System Integration",
    description: "Seamlessly connect your existing tools with AI capabilities. We integrate with your tech stack to enhance what you already use.",
  },
];

export default function ServicesPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 grid-pattern-left grid-pattern-right overflow-hidden">
        <div className="absolute top-20 left-8 w-3 h-3 border-l-2 border-t-2 border-purple/30" />
        <div className="absolute top-20 right-8 w-3 h-3 border-r-2 border-t-2 border-purple/30" />
        <div className="absolute bottom-20 left-8 w-3 h-3 border-l-2 border-b-2 border-purple/30" />
        <div className="absolute bottom-20 right-8 w-3 h-3 border-r-2 border-b-2 border-purple/30" />

        <div className="container mx-auto px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="pill pill-purple text-xs font-semibold uppercase tracking-wider mb-6 inline-block"
          >
            Our Services
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          >
            End-to-End <span className="gradient-text">AI Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            From strategy to deployment, we build intelligent systems that solve
            your biggest operational challenges.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </Layout>
  );
}
