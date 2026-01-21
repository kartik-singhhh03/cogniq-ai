import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export function ServiceCard({ icon, title, description, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group p-6 bg-white rounded-xl border border-border shadow-card card-hover cursor-pointer"
    >
      <div className="w-12 h-12 rounded-lg bg-purple/10 flex items-center justify-center mb-4 group-hover:bg-purple/15 transition-colors">
        {icon}
      </div>
      <h3 className="text-base font-bold text-purple mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}
