// Every colour is a CSS variable in src/index.css, so the palette is changed in
// one place and Tailwind's opacity modifiers (`bg-brand/10`) keep working.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // --- brand ---------------------------------------------------------
        brand: {
          DEFAULT: v("brand"),
          deep: v("brand-deep"),
          light: v("brand-light"),
          soft: v("brand-soft"),
        },
        navy: v("navy"),
        plate: v("plate"),
        overlay: v("overlay"),

        // --- surfaces ------------------------------------------------------
        bg: v("bg"),
        surface: {
          DEFAULT: v("surface"),
          // Raised: bottom sheets, the drawer, an unread row.
          2: v("surface"),
          // A quiet well inside a card: icon tiles, tracks, inactive tabs.
          sunken: v("surface-sunken"),
        },
        line: v("line"),

        // --- text ----------------------------------------------------------
        ink: {
          DEFAULT: v("ink"),
          soft: v("ink-soft"),
          faint: v("ink-faint"),
        },

        // --- state (never decoration) ---------------------------------------
        // Dark enough to be read as text on white or on their own tint.
        teal: v("teal"),
        rose: v("rose"),
        amber: v("amber"),
        sky: v("sky"),

        // --- pastel card backgrounds ----------------------------------------
        tint: {
          mint: v("tint-mint"),
          rose: v("tint-rose"),
          peach: v("tint-peach"),
          butter: v("tint-butter"),
          sky: v("tint-sky"),
          lilac: v("tint-lilac"),
        },

        // Old brand name, still used by the screens not yet moved to the new
        // look. Points at the new blue; delete it with the last of them.
        carrot: {
          DEFAULT: v("brand"),
          bright: v("brand"),
          deep: v("brand-deep"),
        },
      },

      borderRadius: {
        card: "22px",
        btn: "14px",
      },

      fontFamily: {
        // Headings and big numbers only — everything else is Inter.
        display: ["Outfit", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },

      boxShadow: {
        card: "0 1px 2px rgba(20,24,38,.04), 0 8px 24px rgba(20,24,38,.05)",
        float: "0 12px 32px -8px rgba(20,24,38,.18), 0 2px 6px rgba(20,24,38,.05)",
        brand: "0 8px 18px -6px rgba(37,99,235,.5)",
        sheet: "0 -16px 48px -12px rgba(20,24,38,.25)",
        drawer: "18px 0 48px -16px rgba(20,24,38,.28)",
        tabbar: "0 14px 36px -10px rgba(20,24,38,.22), 0 2px 6px rgba(20,24,38,.05)",
      },

      backgroundImage: {
        "brand-grad": "linear-gradient(150deg, #3B82F6, #1D4ED8)",
        "navy-grad": "linear-gradient(140deg, #0B1D47, #16337A)",
        // Same as `carrot` above: an alias for the screens still to be moved.
        "carrot-grad": "linear-gradient(150deg, #3B82F6, #1D4ED8)",
      },

      keyframes: {
        snow: {
          from: { transform: "translate3d(0, -6%, 0)" },
          "50%": { transform: "translate3d(14px, 48%, 0)" },
          to: { transform: "translate3d(-4px, 102%, 0)" },
        },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        // A reaction arrives the way a message does: from above, settling.
        "drop-in": {
          from: { opacity: "0", transform: "translateY(-14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "sheet-up": {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        "drawer-in": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
      },
      animation: {
        snow: "snow 12s linear infinite",
        "fade-in": "fade-in .2s ease-out",
        "drop-in": "drop-in .28s cubic-bezier(.32,.72,0,1)",
        "sheet-up": "sheet-up .3s cubic-bezier(.32,.72,0,1)",
        "drawer-in": "drawer-in .28s cubic-bezier(.32,.72,0,1)",
      },
    },
  },
  plugins: [],
};
