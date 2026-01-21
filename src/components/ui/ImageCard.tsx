import { motion } from "framer-motion";

interface ImageCardProps {
  image: string;
  label: string;
  delay?: number;
}

export function ImageCard({ image, label, delay = 0 }: ImageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="relative rounded-2xl overflow-hidden card-hover"
    >
      <img
        src={image}
        alt={label}
        className="w-full h-56 object-cover"
      />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="inline-block px-4 py-2 bg-background rounded-lg text-xs font-medium text-foreground uppercase tracking-wider shadow-lg">
          {label}
        </span>
      </div>
    </motion.div>
  );
}
