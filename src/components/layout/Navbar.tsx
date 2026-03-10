import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, Calculator, TrendingUp, Wallet, Clock, ChevronDown, Building2, Globe, BookOpen, PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCurrency, SUPPORTED_CURRENCIES } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { MetalPriceTicker } from "./MetalPriceTicker";
import { Logo } from "@/components/Logo";

const navLinks = [
  { href: "/zakat", labelKey: "nav.zakat", icon: Calculator },
  { href: "/guides", labelKey: "nav.guides", icon: BookOpen },
  { href: "/blog", labelKey: "nav.blog", icon: PenSquare },
  { href: "/financing", labelKey: "nav.financing", icon: Building2 },
  { href: "/investment", labelKey: "nav.investment", icon: TrendingUp },
  { href: "/salary", labelKey: "nav.salary", icon: Wallet },
  { href: "/prayer-times", labelKey: "nav.prayer", icon: Clock },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { currency, setCurrency } = useCurrency();
  const { language, setLanguage, isRTL, t } = useLanguage();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <MetalPriceTicker />
      <header className="backdrop-blur-md bg-background/80 border-b border-accent/20">
      <nav className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center h-12">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-accent/10 text-accent"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <link.icon className={`h-4 w-4 ${isRTL ? "icon-directional" : ""}`} />
              {t(link.labelKey)}
            </Link>
          ))}
        </div>

        {/* Right Side Actions - Always Visible */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Currency Selector - Icon on mobile, full on desktop */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center gap-1 px-2 sm:px-3" aria-label={`Currency: ${currency.code}`}>
                <span className="text-sm font-medium">{currency.symbol}</span>
                <span className="hidden sm:inline text-xs text-muted-foreground">{currency.code}</span>
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isRTL ? "start" : "end"} className="w-48 max-h-80 overflow-y-auto">
              {SUPPORTED_CURRENCIES.map((curr) => (
                <DropdownMenuItem
                  key={curr.code}
                  onClick={() => setCurrency(curr)}
                  className={currency.code === curr.code ? "bg-accent/10" : ""}
                >
                  <span className="font-medium w-8">{curr.symbol}</span>
                  <span className="text-sm">{curr.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Language Selector - Icon on mobile, text on desktop */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center gap-1 px-2 sm:px-3" aria-label={`Language: ${language === "en" ? "English" : "Arabic"}`}>
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline text-sm">{language === "en" ? "EN" : "ع"}</span>
                <ChevronDown className="h-3 w-3 text-muted-foreground hidden sm:inline" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isRTL ? "start" : "end"}>
              <DropdownMenuItem
                onClick={() => setLanguage("en")}
                className={language === "en" ? "bg-accent/10" : ""}
              >
                <span className="text-sm">{t("lang.english")}</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setLanguage("ar")}
                className={language === "ar" ? "bg-accent/10" : ""}
              >
                <span className="text-sm">{t("lang.arabic")}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side={isRTL ? "left" : "right"} className="w-80 p-0">
              <div className="flex flex-col p-6">
                <div className="mb-8">
                  <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center h-12">
                    <Logo />
                  </Link>
                </div>
                
                <div className="flex flex-col gap-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                          isActive(link.href)
                            ? "bg-accent text-accent-foreground"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        <link.icon className="h-5 w-5" />
                        {t(link.labelKey)}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
      </header>
    </div>
  );
}
