// /** @type {import('tailwindcss').Config} */
// export default {
//   darkMode: "class",

//   content: ["./index.html", "./src/**/*.{ts,tsx}"],

//   theme: {
//     extend: {
//       colors: {
//         paper: {
//           DEFAULT: "#F6F1E7",
//           card: "#FFFDF8",
//           line: "#E7DFCE",
//         },

//         ink: {
//           DEFAULT: "#26241F",
//           soft: "#6B6558",
//           faint: "#948C7B",
//         },

//         moss: {
//           DEFAULT: "#3F6659",
//           dark: "#2E4D43",
//           light: "#E4ECE8",
//         },

//         clay: {
//           DEFAULT: "#C1543A",
//           dark: "#9E4230",
//           light: "#F7E7E2",
//         },

//         highlight: "#F2C94C",
//       },

//       fontFamily: {
//         display: ["Fraunces", "ui-serif", "Georgia", "serif"],
//         body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
//         mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
//       },

//       boxShadow: {
//         card: "0 1px 2px rgba(38, 36, 31, 0.06), 0 6px 16px rgba(38, 36, 31, 0.08)",

//         cardHover:
//           "0 4px 10px rgba(38, 36, 31, 0.10), 0 14px 28px rgba(38, 36, 31, 0.12)",
//       },

//       keyframes: {
//         "fade-in": {
//           "0%": {
//             opacity: "0",
//             transform: "translateY(4px)",
//           },
//           "100%": {
//             opacity: "1",
//             transform: "translateY(0)",
//           },
//         },

//         "pop-in": {
//           "0%": {
//             opacity: "0",
//             transform: "scale(0.96)",
//           },
//           "100%": {
//             opacity: "1",
//             transform: "scale(1)",
//           },
//         },
//       },

//       animation: {
//         "fade-in": "fade-in 0.25s ease-out",
//         "pop-in": "pop-in 0.18s ease-out",
//       },
//     },
//   },

//   plugins: [],
// };

// **
// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{ts,tsx}"],
//   theme: {
//     extend: {
//       colors: {
//         paper: {
//           DEFAULT: "#F6F1E7",
//           card: "#FFFDF8",
//           line: "#E7DFCE",
//         },
//         ink: {
//           DEFAULT: "#26241F",
//           soft: "#6B6558",
//           faint: "#948C7B",
//         },
//         moss: {
//           DEFAULT: "#3F6659",
//           dark: "#2E4D43",
//           light: "#E4ECE8",
//         },
//         clay: {
//           DEFAULT: "#C1543A",
//           dark: "#9E4230",
//           light: "#F7E7E2",
//         },
//         highlight: "#F2C94C",
//       },
//       fontFamily: {
//         display: ["Fraunces", "ui-serif", "Georgia", "serif"],
//         body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
//         mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
//       },
//       boxShadow: {
//         card: "0 1px 2px rgba(38, 36, 31, 0.06), 0 6px 16px rgba(38, 36, 31, 0.08)",
//         cardHover:
//           "0 4px 10px rgba(38, 36, 31, 0.10), 0 14px 28px rgba(38, 36, 31, 0.12)",
//       },
//       keyframes: {
//         "fade-in": {
//           "0%": { opacity: "0", transform: "translateY(4px)" },
//           "100%": { opacity: "1", transform: "translateY(0)" },
//         },
//         "pop-in": {
//           "0%": { opacity: "0", transform: "scale(0.96)" },
//           "100%": { opacity: "1", transform: "scale(1)" },
//         },
//       },
//       animation: {
//         "fade-in": "fade-in 0.25s ease-out",
//         "pop-in": "pop-in 0.18s ease-out",
//       },
//     },
//   },
//   plugins: [],
// };

// **

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: ["./index.html", "./src/**/*.{ts,tsx}"],

  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F6F1E7",
          card: "#FFFDF8",
          line: "#E7DFCE",
        },

        ink: {
          DEFAULT: "#26241F",
          soft: "#6B6558",
          faint: "#948C7B",
        },

        moss: {
          DEFAULT: "#3F6659",
          dark: "#2E4D43",
          light: "#E4ECE8",
        },

        clay: {
          DEFAULT: "#C1543A",
          dark: "#9E4230",
          light: "#F7E7E2",
        },

        highlight: "#F2C94C",
      },

      fontFamily: {
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },

      boxShadow: {
        card: "0 1px 2px rgba(38, 36, 31, 0.06), 0 6px 16px rgba(38, 36, 31, 0.08)",

        cardHover:
          "0 4px 10px rgba(38, 36, 31, 0.10), 0 14px 28px rgba(38, 36, 31, 0.12)",
      },

      keyframes: {
        "fade-in": {
          "0%": {
            opacity: "0",
            transform: "translateY(4px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        "pop-in": {
          "0%": {
            opacity: "0",
            transform: "scale(0.96)",
          },
          "100%": {
            opacity: "1",
            transform: "scale(1)",
          },
        },
      },

      animation: {
        "fade-in": "fade-in 0.25s ease-out",
        "pop-in": "pop-in 0.18s ease-out",
      },
    },
  },

  plugins: [],
};
