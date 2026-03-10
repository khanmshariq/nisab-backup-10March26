import { useState, useEffect } from "react";

const GCC_COUNTRIES = ["SA", "AE", "QA", "KW", "OM", "BH"];
const PREF_KEY = "preferred_language";

export function useGeoLanguage() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // If user already chose, skip entirely
    if (localStorage.getItem(PREF_KEY)) return;

    const controller = new AbortController();

    fetch("https://ipapi.co/json/", { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (data?.country_code && GCC_COUNTRIES.includes(data.country_code)) {
          setShowModal(true);
        } else {
          // Non-GCC — remember English silently
          localStorage.setItem(PREF_KEY, "en");
        }
      })
      .catch(() => {
        // API blocked / failed — default English silently
        localStorage.setItem(PREF_KEY, "en");
      });

    return () => controller.abort();
  }, []);

  const dismiss = (choice: "en" | "ar") => {
    localStorage.setItem(PREF_KEY, choice);
    setShowModal(false);
  };

  return { showModal, dismiss };
}
