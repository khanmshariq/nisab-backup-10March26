import React, { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CurrencyProvider } from "@/contexts/CurrencyContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { HelmetProvider } from "react-helmet-async";
import Loading from "@/components/ui/Loading";
import { usePageTracking } from "@/hooks/usePageTracking";
import { GeoLanguageModal } from "@/components/GeoLanguageModal";

// Critical pages loaded synchronously for LCP optimization
import Index from "./pages/Index";
import ZakatCalculator from "./pages/ZakatCalculator";

// Lazy load non-critical page components
const InvestmentCalculator = lazy(() => import("./pages/InvestmentCalculator"));
const SalaryCalculator = lazy(() => import("./pages/SalaryCalculator"));
const PrayerTimes = lazy(() => import("./pages/PrayerTimes"));
const FinancingCalculator = lazy(() => import("./pages/FinancingCalculator"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Guides = lazy(() => import("./pages/Guides"));
const Blog = lazy(() => import("./pages/Blog"));
const NotFound = lazy(() => import("./pages/NotFound"));

const AppRoutes = () => {
  usePageTracking();
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/zakat" element={<ZakatCalculator />} />
        <Route path="/investment" element={<InvestmentCalculator />} />
        <Route path="/salary" element={<SalaryCalculator />} />
        <Route path="/financing" element={<FinancingCalculator />} />
        <Route path="/prayer-times" element={<PrayerTimes />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

const App = () => (
  <HelmetProvider>
    <CurrencyProvider>
      <LanguageProvider>
        <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <GeoLanguageModal />
          <AppRoutes />
        </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </CurrencyProvider>
  </HelmetProvider>
);

export default App;
