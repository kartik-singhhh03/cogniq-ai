import { motion } from "framer-motion";

interface ProcessCardProps {
  number: string;
  title: string;
  description: string;
  image: string;
  delay?: number;
}

export function ProcessCard({ number, title, description, image, delay = 0 }: ProcessCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="process-card-overlay group card-hover relative overflow-hidden rounded-2xl"
    >
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover"
      />
      <div className="absolute inset-0 z-10 p-6 flex flex-col justify-between">
        <span className="w-10 h-10 rounded-full bg-purple flex items-center justify-center text-white text-sm font-bold">
          {number}
        </span>
        <div>
          <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
          <p className="text-sm text-white/90 leading-snug">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
