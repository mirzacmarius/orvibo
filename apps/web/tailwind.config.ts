import baseConfig from "@v1/ui/tailwind.config";
import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

/**
 * The site's type roles and container, in the look of ORVIBO's global site
 * (global.orvibo.com). Sizes are in px and vw, never rem: the root font size
 * follows orvibo.com's rem layout (75–133px, see orvibo.css).
 */
// eslint-disable-next-line typescript/unbound-method -- Tailwind hands plugins these functions to destructure
const orviboSite = plugin(({ addComponents }) => {
  const heading = {
    fontWeight: "450",
    textWrap: "balance",
  };
  addComponents({
    ".ov-wrap": {
      width: "100%",
      maxWidth: "calc(1280px + 2 * var(--ov-pad))",
      marginInline: "auto",
      paddingInline: "var(--ov-pad)",
    },
    ".ov-display": {
      ...heading,
      fontSize: "clamp(40px, 5.4vw, 84px)",
      letterSpacing: "-0.038em",
      lineHeight: "1.02",
    },
    ".ov-h1": {
      ...heading,
      fontSize: "clamp(38px, 4.6vw, 68px)",
      letterSpacing: "-0.036em",
      lineHeight: "1.04",
    },
    ".ov-h2": {
      ...heading,
      fontSize: "clamp(32px, 3.6vw, 54px)",
      letterSpacing: "-0.032em",
      lineHeight: "1.06",
    },
    ".ov-h3": {
      fontSize: "clamp(22px, 2vw, 28px)",
      fontWeight: "500",
      letterSpacing: "-0.022em",
      lineHeight: "1.18",
      textWrap: "balance",
    },
    ".ov-lead": {
      fontSize: "clamp(17px, 1.45vw, 19.5px)",
      lineHeight: "1.6",
      textWrap: "pretty",
    },
    ".ov-eyebrow": {
      display: "inline-flex",
      alignItems: "center",
      gap: "12px",
      fontSize: "12px",
      fontWeight: "600",
      letterSpacing: "0.24em",
      lineHeight: "1.4",
      textTransform: "uppercase",
      "&::before": {
        content: '""',
        flex: "none",
        width: "28px",
        height: "1px",
        background: "#b8996a",
      },
    },
  });
});

export default {
  content: ["./src/**/*.{ts,tsx}", "../../packages/ui/src/**/*.{ts,tsx}"],
  presets: [baseConfig],
  theme: {
    extend: {
      animation: {
        "ov-settle": "ov-settle 10s cubic-bezier(0.2, 0.65, 0.2, 1) both",
        "mixpad-marquee": "mixpad-marquee 24s linear infinite",
        "bubble-ripple": "bubble-ripple 4s linear infinite",
        "bubble-ripple-wide": "bubble-ripple-wide 4s linear infinite",
        "tap-ripple": "tap-ripple 2s ease 0.2s infinite",
        "hotspot-ripple": "tap-ripple 2s ease infinite",
        "gradient-drift": "gradient-drift 5s ease-in-out infinite forwards",
        "warn-pulse": "warn-pulse 3s ease-out infinite",
        "nudge-left": "nudge-left 1.6s linear infinite",
        "nudge-right": "nudge-right 1.6s linear infinite",
        "caption-ticker": "caption-ticker 6s ease infinite",
        "spotlight-dim": "spotlight-dim 6s ease infinite",
        "spotlight-caption": "spotlight-caption 6s ease infinite",
        "bar-fill": "bar-fill 5s linear forwards",
        "circle-wave": "circle-wave 2s ease-in-out infinite",
        "circle-wave-linear": "circle-wave 2.1s linear infinite",
      },
      colors: {
        orvibo: {
          bg: "#f0f2f5",
          fg: "#111111",
          // eslint-disable-next-line typescript/no-deprecated -- a colour named link, not the deprecated String#link the checker confuses it with
          link: "#0d7fef",
          "link-hover": "#359ffc",
          "link-active": "#005ec9",
          header: "#000000",
        },
        // global.orvibo.com's palette (its site.css :root).
        ov: {
          ink: "#101214",
          "ink-2": "#2a2e33",
          muted: "#5f646a",
          line: "#e2ded5",
          "line-2": "#cfc9bd",
          paper: "#f4f2ed",
          card: "#fbfaf7",
          soft: "#ebe8e1",
          mist: "#f2f2f4",
          tile: "#f5f5f7",
          dark: "#0b0c0e",
          "dark-2": "#141619",
          "dark-3": "#1d2024",
          on: "#f3f1ec",
          "on-2": "#a4a9af",
          gold: "#b8996a",
          "gold-2": "#d9c39b",
          "gold-ink": "#806432",
        },
      },
      fontFamily: {
        ov: [
          "var(--font-instrument)",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
        orvibo: [
          "var(--font-inter)",
          "PingFang SC",
          "Helvetica",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      keyframes: {
        "mixpad-marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        // Voice rings pulsing around a product (MixPad Elf).
        "bubble-ripple": {
          "0%": { transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(1.45)" },
          "75%": { opacity: "0.3", transform: "scale(1.9)" },
          "100%": { opacity: "0.2", transform: "scale(2)" },
        },
        "bubble-ripple-wide": {
          "0%": { transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.6)" },
          "75%": { opacity: "0.65", transform: "scale(3.2)" },
          "100%": { opacity: "0.2", transform: "scale(6)" },
        },
        // Rings spreading from a key being pressed (MixSwitch); without the
        // delay, the ring pulsing round a hotspot (the pan-tilt camera's
        // device icons, orvibo.com's sh-ripple).
        "tap-ripple": {
          "0%": { transform: "scale(0)" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0", transform: "scale(1)" },
        },
        // Gradient text whose colors drift sideways and back (orvibo.com's
        // dancingColors); set the distance with `[--drift:-5.2rem]`.
        "gradient-drift": {
          "50%": { backgroundPosition: "var(--drift)" },
        },
        // A ring swelling out of a dot and fading (orvibo.com's warn: the
        // Super Smart curtain's motors).
        "warn-pulse": {
          "0%": { opacity: "0", transform: "scale(0)" },
          "25%": { opacity: "0.1", transform: "scale(0)" },
          "50%": { opacity: "0.3", transform: "scale(0.1)" },
          "75%": { opacity: "0.5", transform: "scale(0.5)" },
          "100%": { opacity: "0", transform: "scale(1)" },
        },
        // An arrow gliding away and fading, as a curtain moves (move and
        // moveRight).
        "nudge-left": {
          "0%": { opacity: "0", transform: "translateX(0)" },
          "50%": { opacity: "1", transform: "translateX(-0.5rem)" },
          "100%": { opacity: "0", transform: "translateX(-1rem)" },
        },
        "nudge-right": {
          "0%": { opacity: "0", transform: "translateX(0)" },
          "50%": { opacity: "1", transform: "translateX(0.5rem)" },
          "100%": { opacity: "0", transform: "translateX(1rem)" },
        },
        // Four one-line captions scrolling up a line at a time, the last a
        // copy of the first so the loop is seamless (orvibo.com's mymove).
        "caption-ticker": {
          "0%": { transform: "translateY(0)" },
          "13.333%, 33.333%": { transform: "translateY(-25%)" },
          "46.667%, 66.667%": { transform: "translateY(-50%)" },
          "80%, 100%": { transform: "translateY(-75%)" },
        },
        // Three photos taking turns in the spotlight, one third of the
        // cycle each (myshow and myhide): the shade over the others and
        // the caption on the lit one. Offset the second and third photos
        // with `[animation-delay:-4s]` and `[animation-delay:-2s]`.
        "spotlight-dim": {
          "0%": { opacity: "0.4" },
          "13.333%, 33.333%": { opacity: "0" },
          "46.667%, 100%": { opacity: "0.4" },
        },
        "spotlight-caption": {
          "0%": { opacity: "0" },
          "13.333%, 33.333%": { opacity: "1" },
          "46.667%, 100%": { opacity: "0" },
        },
        // A slideshow's progress bar filling up while its slide shows
        // (slidesjs' im_progress); set the time with an inline
        // `animationDuration`.
        "bar-fill": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        // A disc swelling out of a point and fading as it grows (orvibo.com's
        // circleWave: the S1 2K camera's radar rings); stagger the rings
        // with `[animation-delay:…]`.
        "circle-wave": {
          "0%": { opacity: "1", transform: "scale(0)" },
          "100%": { opacity: "0", transform: "scale(1)" },
        },
        // A hero picture easing back from a slight zoom (global.orvibo.com's
        // settle and hxkb).
        "ov-settle": {
          "0%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
      },
      maxWidth: {
        orvibo: "1760px",
        ov: "1280px",
      },
      borderRadius: {
        ov: "14px",
        "ov-lg": "22px",
      },
      boxShadow: {
        "ov-lift": "0 18px 50px rgba(16, 18, 20, 0.09)",
        "ov-panel": "0 30px 80px rgba(0, 0, 0, 0.28)",
      },
      transitionTimingFunction: {
        ov: "cubic-bezier(0.2, 0.65, 0.2, 1)",
      },
      spacing: {
        "orvibo-header": "130px",
      },
    },
  },
  plugins: [orviboSite],
} satisfies Config;
