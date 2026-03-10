import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>Page Not Found | Nisab.ai</title>
        <meta name="description" content="Page not found. Looking for our 2026 Zakat Calculator or Halal Investment tools? Head back to Nisab.ai to manage your wealth." />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:title" content="Page Not Found | Nisab.ai" />
        <meta property="og:description" content="Page not found. Looking for our 2026 Zakat Calculator or Halal Investment tools? Head back to Nisab.ai to manage your wealth." />
        <meta name="twitter:title" content="Page Not Found | Nisab.ai" />
        <meta name="twitter:description" content="Page not found. Looking for our 2026 Zakat Calculator or Halal Investment tools? Head back to Nisab.ai to manage your wealth." />
      </Helmet>
      <div className="flex min-h-screen items-center justify-center bg-muted">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
          <h2 className="text-2xl font-semibold mb-6">Looking for Our Zakat or Investment Tools?</h2>
          <a href="/" className="text-primary underline hover:text-primary/90">
            Return to Home
          </a>
        </div>
      </div>
    </>
  );
};

export default NotFound;
