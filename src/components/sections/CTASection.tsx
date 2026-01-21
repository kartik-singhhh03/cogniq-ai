import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export function CTASection({
  title = "Ready to transform Your Workflow?",
  subtitle = "Let's build a clear, actionable roadmap to solve your biggest operational challenges with AI.",
  buttonText = "Book a Strategy Call",
  buttonHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="cta-section rounded-3xl py-16 px-8 md:px-16 text-center relative overflow-hidden"
        >
          {/* CTA Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-purple/20 to-transparent pointer-events-none opacity-50" />

          {/* Decorative bars */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
            <div className="w-1.5 h-8 bg-purple rounded-full" />
            <div className="w-1.5 h-12 bg-purple rounded-full" />
            <div className="w-1.5 h-8 bg-purple rounded-full" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 mt-8 relative z-10">
            {title}
          </h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8 relative z-10">
            {subtitle}
          </p>
          <Link
            to={buttonHref}
            className="inline-flex items-center gap-2 px-6 py-3 bg-purple text-white font-medium rounded-lg hover:bg-purple-dark transition-all duration-300 shadow-button relative z-10"
          >
            {buttonText}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
