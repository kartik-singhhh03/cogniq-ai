import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { NewsCard } from "@/components/ui/NewsCard";

// Images
import newsAi from "@/assets/news-ai.jpg";
import newsRoom from "@/assets/news-room.jpg";
import newsStrategy from "@/assets/news-strategy.jpg";
import newsTyping from "@/assets/news-typing.jpg";
import heroRobot from "@/assets/hero-robot.jpg";

const newsArticles = [
  {
    image: newsAi,
    date: "November 9, 2025",
    categories: ["AI Automation", "Business Operations", "Artificial Intelligence"],
    title: "How AI is Transforming Business Operations in 2025: A Complete...",
    excerpt: "Discover how artificial intelligence is revolutionizing business operations in 2025. Learn about AI automation, customer service...",
  },
  {
    image: newsRoom,
    date: "November 4, 2025",
    categories: ["Scheduling", "Reminders", "No-Shows"],
    title: "Reducing No-Shows with Tiered Reminders: Data-Backed...",
    excerpt: "A practical, data-backed approach to reminder timing, channel mix, and guardrails that measurably cuts no-shows without spamming...",
  },
  {
    image: newsStrategy,
    date: "October 7, 2025",
    categories: ["Scheduling", "Operations", "Reminders"],
    title: "AI for Scheduling & Operations: A No-Nonsense Playbook",
    excerpt: "Practical steps to reduce no-shows, cut manual scheduling work, and increase utilization—without overhauling your entire stack, and boo...",
  },
  {
    image: newsTyping,
    date: "October 3, 2025",
    categories: ["Customer Service", "Automation", "Chatbots"],
    title: "AI Customer Service Automation: A Practical Guide t...",
    excerpt: "A clear, hands-on guide to automating common support work without hurting the customer experience—metrics, workflows, tools, and...",
  },
  {
    image: heroRobot,
    date: "September 15, 2025",
    categories: ["Product", "Launch", "PostGenius"],
    title: "Introducing PostGenius — The AI Marketing OS for Modern Teams",
    excerpt: "PostGenius helps teams generate, plan, and publish scroll-stopping content across LinkedIn, X, and Reddit — powered by an AI Generation...",
  },
];

export default function NewsPage() {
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
            News & Insights
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          >
            Latest from <span className="gradient-text">Cogniq AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Insights, updates, and deep dives into how AI is transforming business
            operations.
          </motion.p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article, index) => (
              <NewsCard
                key={index}
                image={article.image}
                date={article.date}
                categories={article.categories}
                title={article.title}
                excerpt={article.excerpt}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
