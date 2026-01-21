import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { CTASection } from "@/components/sections/CTASection";
import { ImageCard } from "@/components/ui/ImageCard";
import { Sparkles } from "lucide-react";

// Images
import puzzleImage from "@/assets/puzzle.jpg";
import teamImage from "@/assets/team.jpg";
import aiTechImage from "@/assets/ai-tech.jpg";
import buildingsImage from "@/assets/buildings.jpg";
import robotKeyboardImage from "@/assets/robot-keyboard.jpg";

const whatWeDo = [
  {
    image: aiTechImage,
    label: "Custom AI Systems & Integrations",
  },
  {
    image: buildingsImage,
    label: "Rapid MVPs and Full SaaS Platforms",
  },
  {
    image: robotKeyboardImage,
    label: "Automation & Operational Intelligence Tools",
  },
];

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 grid-pattern-left grid-pattern-right overflow-hidden">
        {/* Decorative corners */}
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
            About us
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-4"
          >
            Cogniq AI
            <span className="inline-block ml-3">
              <Sparkles className="w-8 h-8 text-purple/50" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            A Cogniq Labs Division
          </motion.p>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xl font-bold text-foreground section-title-underline inline-block">
                WHO WE ARE
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2"
            >
              <p className="text-muted-foreground leading-relaxed">
                <span className="text-purple font-semibold">Cogniq AI</span> is a premier AI and
                engineering partner that builds intelligent, scalable software for
                startups and enterprises. We combine deep technical expertise with
                real product-building experience.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-light rounded-3xl p-8 md:p-12"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <img
                  src={puzzleImage}
                  alt="Our Mission"
                  className="rounded-2xl shadow-card w-full"
                />
              </div>
              <div className="space-y-4">
                <span className="pill pill-purple text-xs font-semibold uppercase tracking-wider">
                  Our Focus
                </span>
                <h3 className="text-2xl md:text-3xl font-bold gradient-text">
                  Our Mission
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower organizations by building intelligent technologies that
                  drive clarity, efficiency, and long-term advantage. We believe
                  modern businesses deserve more than "AI plugins" — they deserve
                  custom-built, high-trust systems engineered for their vision, their
                  workflows, and their scale.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xl font-bold text-foreground section-title-underline inline-block">
                WHAT WE DO
              </h2>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-muted-foreground text-right max-w-md"
            >
              We design and build. We also offer proven AI modules for support,
              scheduling, and inventory optimization.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {whatWeDo.map((item, index) => (
              <ImageCard
                key={index}
                image={item.image}
                label={item.label}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-light rounded-3xl p-8 md:p-12"
          >
            <h2 className="text-xl font-bold text-foreground mb-4">OUR APPROACH</h2>
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              Engineering-first, outcome-driven, and built for scale. We work in fast,
              collaborative cycles - turning complex ideas into clear, practical
              solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-xl font-bold text-purple section-title-underline inline-block">
                OUR TEAM
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                A focused group of engineers, designers, and AI builders from Cogniq
                Labs dedicated to delivering <span className="text-foreground font-medium">high-quality software</span> and meaningful
                business <span className="text-foreground font-medium">impact</span>.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={teamImage}
                alt="Our Team"
                className="rounded-2xl shadow-card w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Cogniq AI"
        subtitle="Building intelligent AI apps that transform how you interact with technology."
        buttonText="Book a Strategy Call"
      />
    </Layout>
  );
}
