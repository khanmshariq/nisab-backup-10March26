import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, ChevronRight, Coins, Users, Scale } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Resource {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  link: string;
}

interface RelatedResourcesProps {
  context: "zakat" | "investment";
}

const zakatResources: Resource[] = [
  {
    id: "halal-kids",
    title: "A Parent's Guide to Halal Investing for Children",
    description: "Teach the next generation about ethical wealth with the 'Honey & Salt' metaphor.",
    icon: Users,
    link: "/guides#halal-kids"
  },
  {
    id: "precious-metals",
    title: "Investing in Precious Metals: Gold & Silver in 2026",
    description: "Understand why gold and silver are the Nisab standard and how Zakat applies.",
    icon: Coins,
    link: "/guides#precious-metals"
  },
  {
    id: "zakat-jewelry",
    title: "Zakat on Gold & Silver Jewelry",
    description: "Scholarly opinions on calculating Zakat for personal jewelry.",
    icon: Scale,
    link: "/guides#zakat-jewelry"
  }
];

const investmentResources: Resource[] = [
  {
    id: "halal-kids",
    title: "A Parent's Guide to Halal Investing for Children",
    description: "Teach ethical investing principles using the 'Date Palm' growth metaphor.",
    icon: Users,
    link: "/guides#halal-kids"
  },
  {
    id: "precious-metals",
    title: "Precious Metals: Gold & Silver in 2026",
    description: "A technical deep-dive into gold as an inflation hedge and Zakat calculations.",
    icon: Coins,
    link: "/guides#precious-metals"
  },
  {
    id: "zakat-stocks",
    title: "Zakat on Stocks & Investments",
    description: "Calculate Zakat on your stock portfolio and investment accounts.",
    icon: BookOpen,
    link: "/guides#zakat-stocks"
  }
];

export function RelatedResources({ context }: RelatedResourcesProps) {
  const resources = context === "zakat" ? zakatResources : investmentResources;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mt-12 pt-8 border-t border-border"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
          <BookOpen className="h-5 w-5 text-accent" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-foreground">
            Related Resources
          </h3>
          <p className="text-sm text-muted-foreground">
            Expand your Islamic finance knowledge
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource, index) => (
          <Link
            key={resource.id}
            to={resource.link}
            className="group card-elevated p-5 hover:shadow-lg hover:border-accent/30 transition-all"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10 group-hover:bg-gold/20 transition-colors">
                <resource.icon className="h-5 w-5 text-gold" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2">
                  {resource.title}
                </h4>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {resource.description}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent">
                  Read guide <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
