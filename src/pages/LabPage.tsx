import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { ImageCard } from "@/components/ui/ImageCard";
import { ArrowRight, Check } from "lucide-react";

// Images
import heroRobot from "@/assets/hero-robot.jpg";
import labEmail from "@/assets/lab-email.jpg";
import labCalendar from "@/assets/lab-calendar.jpg";
import labPodcast from "@/assets/lab-podcast.jpg";
import processDiscovery from "@/assets/process-discovery.jpg";
import processLaunch from "@/assets/process-launch.jpg";

const postGeniusCapabilities = [
  {
    image: labEmail,
    label: "AI Personalized Outreach",
  },
  {
    image: labCalendar,
    label: "Seamless Calendar Integration",
  },
  {
    image: labPodcast,
    label: "Content-Aware Generation",
  },
];

const jobMailCapabilities = [
  {
    image: labEmail,
    label: "AI-Personalized Email Generation",
  },
  {
    image: labCalendar,
    label: "Seamless LinkedIn Integration",
  },
  {
    image: labPodcast,
    label: "Accelerated Interviews And Outreach Success",
  },
];

const salesAgentFeatures = [
  "Automated Prospect Profiling & Research",
  "AI-Drafted Personalized Sales Communication",
  "Sales Workflow Automation Boosters",
  "Intelligent Lead Prioritization (Future)",
];

const workflowEngineFeatures = [
  "Smart Process Automation",
  "Adaptive Workflow Learning",
  "Multi-App Integration Hub",
  "Performance Optimization",
];

export default function LabPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <span className="pill pill-purple text-xs font-semibold uppercase tracking-wider">
                Our Lab
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Our In-House AI{" "}
                <span className="gradient-text">Development</span> Lab
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                We build advanced <span className="text-foreground font-medium">AI solutions</span> alongside our consulting work. Our
                lab gives us the freedom to experiment, validate new ideas, and
                develop practical tools that show how our engineering translates
                into real-world impact.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This is where we build, test, and learn - turning{" "}
                <span className="text-foreground font-medium">innovation</span> into usable products for our clients.
              </p>
              <Link
                to="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple text-accent-foreground font-medium rounded-lg btn-glow transition-all duration-300 hover:scale-105"
              >
                Explore Our Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
                <img
                  src={heroRobot}
                  alt="AI Lab"
                  className="w-full"
                />
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-purple rounded-xl flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-accent-foreground" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Lab Projects */}
      <section id="projects" className="py-16 bg-gray-light">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-xl font-bold text-purple section-title-underline inline-block uppercase">
              Featured Lab Projects
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              Real products developed inside Cogniq Labs — proving our hands-on approach
              to AI engineering, automation, and applied machine intelligence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PostGenius Section */}
      <section className="py-16">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              PostGenius
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              A sophisticated multi-modal AI content engine that automates entire content
              strategies. PostGenius demonstrates our ability to build complex AI systems
              that understand brand voice and generate contextually relevant content at
              scale.
            </p>
            <p className="mt-4 text-sm text-foreground font-medium underline decoration-purple">
              Key Capabilities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {postGeniusCapabilities.map((item, index) => (
              <ImageCard
                key={index}
                image={item.image}
                label={item.label}
                delay={index * 0.1}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              to="#"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background font-medium rounded-lg btn-glow transition-all duration-300 hover:scale-105"
            >
              Try PostGenius for Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* JobMail AI Section */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              JobMail AI
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              An intelligent Chrome extension showcasing our expertise in browser
              automation and highly personalized AI generation. JobMail AI integrates
              seamlessly with platforms like LinkedIn to understand context and create
              tailored outreach for specific use cases.
            </p>
            <p className="mt-4 text-sm text-foreground font-medium underline decoration-purple">
              Key Capabilities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {jobMailCapabilities.map((item, index) => (
              <ImageCard
                key={index}
                image={item.image}
                label={item.label}
                delay={index * 0.1}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              to="#"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple text-accent-foreground font-medium rounded-lg btn-glow transition-all duration-300 hover:scale-105"
            >
              Try JobMail for Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Next-Gen AI Solutions */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-xl font-bold text-foreground section-title-underline inline-block uppercase">
              Next-Gen AI Solutions
            </h2>
            <p className="mt-4 text-muted-foreground">
              AI solutions currently in development — designed to transform how you work,
              scale, and grow.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* AI Sales Agent */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden"
            >
              <img
                src={processDiscovery}
                alt="AI Sales Agent"
                className="w-full h-full object-cover absolute inset-0"
              />
              <div className="relative bg-foreground/90 p-8 h-full">
                <h3 className="text-2xl font-bold text-primary-foreground mb-4">
                  AI Sales Agent
                </h3>
                <p className="text-primary-foreground/70 text-sm mb-6">
                  Empower your sales team with an AI assistant that automates lead
                  research, crafts targeted outreach, and provides real-time sales
                  intelligence.
                </p>
                <p className="text-sm font-medium text-primary-foreground mb-4">
                  What our Agents Do
                </p>
                <ul className="space-y-3">
                  {salesAgentFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-purple flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-primary-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* AI Workflow Engine */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative rounded-2xl overflow-hidden"
            >
              <img
                src={processLaunch}
                alt="AI Workflow Engine"
                className="w-full h-full object-cover absolute inset-0"
              />
              <div className="relative bg-foreground/90 p-8 h-full">
                <h3 className="text-2xl font-bold text-primary-foreground mb-4">
                  AI Workflow Engine
                </h3>
                <p className="text-primary-foreground/70 text-sm mb-6">
                  Automate complex business processes with intelligent workflows that
                  adapt and optimize themselves based on your patterns and preferences.
                </p>
                <p className="text-sm font-medium text-primary-foreground mb-4">
                  What our Agents Do
                </p>
                <ul className="space-y-3">
                  {workflowEngineFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-purple flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-primary-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Apply Our Innovation to Your Business. Bring Our Expertise to Your Challenge"
        subtitle="The same innovation that powers our internal lab projects can be applied to your business. If you have a unique challenge or want a custom AI solution, we're ready to build something remarkable together."
        buttonText="Start your AI Journey"
      />
    </Layout>
  );
}
