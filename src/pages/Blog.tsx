import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { 
  Search, BookOpen, ChevronRight, ChevronLeft,
  AlertTriangle, TrendingUp, Calendar, Coins, Scale, Clock
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/contexts/LanguageContext";
import { blogPosts, blogSEOMap, getPostContent, getPostSEO } from "@/data/blogPosts";
import type { BlogPostData } from "@/data/blogPosts";

const iconMap = {
  AlertTriangle,
  TrendingUp,
  Calendar,
  Scale,
  Coins,
} as const;

export default function Blog() {
  const { language, isRTL, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedArticle = searchParams.get("article");
  const searchQuery = searchParams.get("q") || "";
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const filteredPosts = useMemo(() => {
    if (!localSearch.trim()) return blogPosts;
    const query = localSearch.toLowerCase();
    return blogPosts.filter((post) => {
      const content = getPostContent(post, language);
      return (
        content.title.toLowerCase().includes(query) ||
        content.description.toLowerCase().includes(query) ||
        content.category.toLowerCase().includes(query)
      );
    });
  }, [localSearch, language]);

  const handleSearch = (value: string) => {
    setLocalSearch(value);
    if (value.trim()) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  // Single Article View
  const activePost = selectedArticle
    ? blogPosts.find((p) => p.id === selectedArticle)
    : null;

  if (activePost) {
    const seo = getPostSEO(activePost.id, language);
    const postContent = getPostContent(activePost, language);
    const Icon = iconMap[activePost.iconName];
    const BackArrow = isRTL ? ChevronRight : ChevronLeft;

    return (
      <Layout>
        <Helmet>
          <title>{seo?.headline || postContent.title} | Nisab.ai {t("blog.badge")}</title>
          <meta name="description" content={seo?.description || postContent.description} />
          <link rel="canonical" href={`https://nisab.ai/blog?article=${activePost.id}`} />
          <meta property="og:title" content={seo?.headline || postContent.title} />
          <meta property="og:description" content={seo?.description || postContent.description} />
          <meta property="og:url" content={`https://nisab.ai/blog?article=${activePost.id}`} />
          <meta property="og:type" content="article" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={seo?.headline || postContent.title} />
          <meta name="twitter:description" content={seo?.description || postContent.description} />
        </Helmet>

        {/* BlogPosting Schema */}
        <script
          type="application/ld+json"
          id={`schema-${activePost.id}`}
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              "@id": `https://nisab.ai/blog#schema-${activePost.id}`,
              headline: seo?.headline || postContent.title,
              description: seo?.description || postContent.description,
              datePublished: activePost.datePublished,
              dateModified: activePost.datePublished,
              inLanguage: language === "ar" ? "ar" : "en",
              author: {
                "@type": "Organization",
                name: "Nisab.ai",
                url: "https://nisab.ai",
              },
              publisher: {
                "@type": "Organization",
                name: "Nisab.ai",
                url: "https://nisab.ai",
              },
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `https://nisab.ai/blog?article=${activePost.id}`,
              },
            }),
          }}
        />

        {/* BreadcrumbList Schema */}
        <script
          type="application/ld+json"
          id={`breadcrumb-${activePost.id}`}
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: language === "ar" ? "الرئيسية" : "Home",
                  item: "https://nisab.ai/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: t("blog.badge"),
                  item: "https://nisab.ai/blog",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: seo?.headline || postContent.title,
                  item: `https://nisab.ai/blog?article=${activePost.id}`,
                },
              ],
            }),
          }}
        />

        <section className="py-12 md:py-16">
          <div className="container max-w-4xl">
            <Link
              to="/blog"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              <BackArrow className="h-4 w-4" />
              {t("blog.backToAll").replace("← ", "")}
            </Link>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                  {postContent.category}
                </span>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {postContent.readTime}
                  </span>
                  <span>{activePost.datePublished}</span>
                </div>
              </div>
            </div>

            <article className={`prose prose-emerald dark:prose-invert max-w-none ${isRTL ? "font-arabic" : ""}`}>
              {postContent.content.split("\n").map((line, i) => {
                const trimmed = line.trim();
                if (!trimmed) return null;
                if (trimmed.startsWith("## "))
                  return (
                    <h2 key={i} className="font-display text-2xl font-black text-foreground mt-8 mb-4">
                      {trimmed.replace("## ", "")}
                    </h2>
                  );
                if (trimmed.startsWith("### "))
                  return (
                    <h3 key={i} className="font-display text-xl font-bold text-foreground mt-6 mb-3">
                      {trimmed.replace("### ", "")}
                    </h3>
                  );
                if (trimmed.startsWith("**") && trimmed.endsWith("**"))
                  return (
                    <p key={i} className="font-semibold text-foreground my-2">
                      {trimmed.replace(/\*\*/g, "")}
                    </p>
                  );
                if (trimmed.startsWith("- [ ]"))
                  return (
                    <div key={i} className="flex items-start gap-2 my-1 ms-4">
                      <span className="mt-1.5 h-3 w-3 rounded-sm border border-muted-foreground/40 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{trimmed.replace("- [ ] ", "")}</span>
                    </div>
                  );
                if (trimmed.startsWith("- "))
                  return (
                    <li key={i} className="text-muted-foreground ms-4 my-1">
                      {trimmed.replace("- ", "")}
                    </li>
                  );
                if (trimmed.startsWith("|"))
                  return null;
                if (trimmed.startsWith("*") && trimmed.endsWith("*") && !trimmed.startsWith("**"))
                  return (
                    <p key={i} className="italic text-muted-foreground my-2">
                      {trimmed.replace(/^\*|\*$/g, "")}
                    </p>
                  );
                return (
                  <p key={i} className="text-muted-foreground leading-relaxed my-3">
                    {trimmed.split(/(\*\*[^*]+\*\*)/).map((part, j) => {
                      if (part.startsWith("**") && part.endsWith("**")) {
                        return <strong key={j} className="text-foreground">{part.replace(/\*\*/g, "")}</strong>;
                      }
                      return part;
                    })}
                  </p>
                );
              })}
            </article>

            {/* CTA */}
            <div className="mt-12 rounded-xl bg-accent/5 border border-accent/20 p-8 text-center">
              <h3 className="font-display text-xl font-bold text-foreground mb-2">
                {t("blog.ctaTitle")}
              </h3>
              <p className="text-muted-foreground mb-4">
                {t("blog.ctaDesc")}
              </p>
              <Link
                to="/zakat"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground hover:bg-accent/90 transition-colors"
              >
                {t("blog.ctaBtn")} {isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  // Blog Listing View
  return (
    <Layout>
      <Helmet>
        <title>{language === "ar" ? "مدونة المالية الإسلامية | نصائح الزكاة والاستثمار الحلال | Nisab.ai" : "Islamic Finance Blog | Zakat Tips, Halal Investing & More | Nisab.ai"}</title>
        <meta
          name="description"
          content={language === "ar" 
            ? "مقالات عملية حول نصائح الزكاة والاستثمار الحلال والتحضير لرمضان ورؤى المالية الإسلامية. محدّث لعام ٢٠٢٦."
            : "Read practical articles on Zakat calculation tips, halal investing, Ramadan preparation, and Islamic finance insights. Updated for 2026."
          }
        />
        <link rel="canonical" href="https://nisab.ai/blog" />
        <meta property="og:title" content={language === "ar" ? "مدونة المالية الإسلامية | Nisab.ai" : "Islamic Finance Blog | Nisab.ai"} />
        <meta property="og:description" content={language === "ar" ? "مقالات عملية حول نصائح الزكاة والاستثمار الحلال والتمويل الإسلامي." : "Practical articles on Zakat tips, halal investing, and Islamic finance for everyday Muslims."} />
        <meta property="og:url" content="https://nisab.ai/blog" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={language === "ar" ? "مدونة المالية الإسلامية | Nisab.ai" : "Islamic Finance Blog | Nisab.ai"} />
        <meta name="twitter:description" content={language === "ar" ? "مقالات عملية حول نصائح الزكاة والاستثمار الحلال والتمويل الإسلامي." : "Practical articles on Zakat tips, halal investing, and Islamic finance."} />
      </Helmet>

      {/* BreadcrumbList */}
      <script
        type="application/ld+json"
        id="blog-breadcrumb"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: language === "ar" ? "الرئيسية" : "Home", item: "https://nisab.ai/" },
              { "@type": "ListItem", position: 2, name: t("blog.badge"), item: "https://nisab.ai/blog" },
            ],
          }),
        }}
      />

      <section className="py-12 md:py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <BookOpen className="h-4 w-4" />
              {t("blog.badge")}
            </div>
            <h1 className="font-display text-3xl font-black text-foreground md:text-5xl">
              {t("blog.title")}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("blog.subtitle")}
            </p>
          </motion.div>

          {/* Search */}
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search className={`absolute ${isRTL ? "right-3" : "left-3"} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder={t("blog.searchPlaceholder")}
                className={`w-full rounded-lg border border-border bg-background ${isRTL ? "pr-10 pl-4" : "pl-10 pr-4"} py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50`}
              />
            </div>
          </div>

          {/* Posts Grid */}
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">{t("blog.noResults")} "{localSearch}"</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, index) => {
                const Icon = iconMap[post.iconName];
                const content = getPostContent(post, language);
                return (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={`/blog?article=${post.id}`}
                      className="card-elevated p-6 flex flex-col h-full hover:shadow-lg transition-shadow group block"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
                          <Icon className="h-5 w-5 text-accent" />
                        </div>
                        <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                          {content.category}
                        </span>
                      </div>
                      <h2 className="font-display text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                        {content.title}
                      </h2>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                        {content.description}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {content.readTime}
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
                          {t("blog.readPost")} {isRTL ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
