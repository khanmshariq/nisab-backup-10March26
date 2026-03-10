import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Twitter, Linkedin } from "lucide-react";

// Islamic geometric star pattern SVG
const GeometricPattern = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity="0.05" stroke="currentColor" strokeWidth="0.5">
      <polygon points="50,10 58,42 90,50 58,58 50,90 42,58 10,50 42,42" />
      <polygon points="50,20 55,45 80,50 55,55 50,80 45,55 20,50 45,45" />
      <circle cx="50" cy="50" r="15" />
      <circle cx="50" cy="50" r="25" />
      <line x1="35" y1="35" x2="65" y2="65" />
      <line x1="65" y1="35" x2="35" y2="65" />
      <line x1="50" y1="25" x2="50" y2="75" />
      <line x1="25" y1="50" x2="75" y2="50" />
    </g>
  </svg>
);

const Contact = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      <Helmet>
        <title>{t("contact.title")} | Nisab.ai</title>
        <meta name="description" content="Have questions about our Zakat tools? Get in touch with the Nisab.ai team for support and feedback on our Shariah-compliant financial platform." />
        <link rel="canonical" href="https://nisab.ai/contact" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title" content="Contact Nisab.ai" />
        <meta property="og:site_name" content="Nisab" />
        <meta property="og:url" content="https://nisab.ai/contact" />
        <meta property="og:description" content="Have questions about our Zakat tools? Get in touch with the Nisab.ai team for support and feedback on our Shariah-compliant financial platform." />
        <meta property="og:image" content="https://nisab.ai/favicon.svg" />
        <meta name="twitter:title" content="Contact Nisab.ai" />
        <meta name="twitter:description" content="Have questions about our Zakat tools? Get in touch with the Nisab.ai team for support and feedback on our Shariah-compliant financial platform." />
        <meta name="twitter:image" content="https://nisab.ai/favicon.svg" />
      </Helmet>
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t("contact.title")}
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t("contact.subtitle")}
            </p>
          </motion.div>

          {/* Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-lg mx-auto"
          >
            <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-parchment dark:bg-card backdrop-blur-sm shadow-lg">
              {/* Geometric Patterns */}
              <GeometricPattern className="absolute -top-4 -left-4 w-32 h-32 text-accent" />
              <GeometricPattern className="absolute -top-4 -right-4 w-32 h-32 text-accent -scale-x-100" />
              <GeometricPattern className="absolute -bottom-4 -left-4 w-32 h-32 text-accent -scale-y-100" />
              <GeometricPattern className="absolute -bottom-4 -right-4 w-32 h-32 text-accent scale-[-1]" />

              {/* Content */}
              <div className="relative px-8 py-12 md:px-12 md:py-16 text-center">
                <div className="mb-8">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <Mail className="h-8 w-8 text-accent" />
                  </div>
                  <h2 className="text-2xl font-semibold text-foreground mb-3">
                    {t("contact.getInTouch")}
                  </h2>
                  <p className="text-muted-foreground">
                    {t("contact.questionsText")}
                  </p>
                </div>

                {/* Email Link */}
                <a
                  href="mailto:contact@nisab.ai"
                  className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-accent/10 hover:bg-accent/20 border border-accent/20 transition-all duration-200 group"
                >
                  <Mail className="h-5 w-5 text-accent" />
                  <span className="text-lg font-medium text-foreground group-hover:text-accent transition-colors">
                    contact@nisab.ai
                  </span>
                </a>

                {/* Social Links */}
                <div className="mt-10 pt-8 border-t border-accent/10">
                  <p className="text-sm text-muted-foreground mb-4">
                    {t("contact.followUs")}
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <a
                      href="https://twitter.com/nisabai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-background/50 hover:bg-accent/10 text-muted-foreground hover:text-accent transition-all duration-200 border border-transparent hover:border-accent/20"
                      aria-label="Twitter"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                    <a
                      href="https://linkedin.com/company/nisabai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-background/50 hover:bg-accent/10 text-muted-foreground hover:text-accent transition-all duration-200 border border-transparent hover:border-accent/20"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
