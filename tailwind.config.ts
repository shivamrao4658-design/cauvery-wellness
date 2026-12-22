import type { Config } from "tailwindcss";
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        leaf: "#0F4A32", sage: "#7E9B82", gold: "#B08D4C", "gold-text": "#7D5F28",
        turmeric: "#C98A1B", mist: "#FAF9F4", cream: "#F5F1E4", fog: "#EDF2EC", ink: "#23332B",
      },
      fontFamily: { heading: ['"Crimson Pro"', "Georgia", "serif"], body: ["Lato", "system-ui", "sans-serif"] },
      spacing: { section: "clamp(4rem, 9vw, 7rem)", gutter: "clamp(1.25rem, 5vw, 3rem)" },
      maxWidth: { site: "72rem" },
      borderRadius: { field: "6px", card: "12px" },
      boxShadow: { float: "0 12px 32px rgba(15,74,50,0.08)" },
    },
  },
} satisfies Config;
