import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface NewsCardProps {
  image: string;
  date: string;
  categories: string[];
  title: string;
  excerpt: string;
  href?: string;
  delay?: number;
}

export function NewsCard({
  image,
  date,
  categories,
  title,
  excerpt,
  href = "#",
  delay = 0,
}: NewsCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="news-card card-hover"
    >
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover"
        />
        <span className="absolute top-4 left-4 pill pill-outline text-xs">
          {date}
        </span>
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {categories.map((cat, index) => (
            <span
              key={index}
              className="pill pill-outline text-xs uppercase tracking-wider"
            >
              {cat}
            </span>
          ))}
        </div>
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {excerpt}
        </p>
        <Link
          to={href}
          className="inline-flex items-center gap-2 text-sm font-medium text-purple hover:gap-3 transition-all"
        >
          Read Article
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
}
