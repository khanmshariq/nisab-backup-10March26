import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Non-blocking font loader — injects Google Fonts via JS to avoid render-blocking
if (typeof window !== "undefined") {
  const fonts = [
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
    "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap",
    "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&display=swap",
  ];

  fonts.forEach((href) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.media = "print";
    link.onload = () => { link.media = "all"; };
    document.head.appendChild(link);
  });
}

createRoot(document.getElementById("root")!).render(<App />);
