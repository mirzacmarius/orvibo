// The MixPad S pictures without their words, and where each run of words sits (measured on orvibo.com's
// pictures by pages/mixpad_s/picwords.py, which writes this file): x, sizes in % of the picture's width, y (a
// run's middle) in % of its height. The words are the pic.* keys of mixpad_s.ro.json and mixpad_s.en.json.
import type { TextImagePicture } from "@/components/orvibo/product/TextImage";

/** The MixPad S pictures with words. */
export const MIXPAD_S_WORDS = {
  /** The banner: the panel on a dark wall, its four features beside their icons. */
  sec1: {
    src: "/orvibo/products/mixpad_s/words/sec1.webp",
    width: 1920,
    height: 867,
    labels: [
      {
        k: "pic.feature1",
        x: 16.562,
        y: 45.905,
        align: "left",
        size: 1.0417,
        color: "#e8e8e8",
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.feature2",
        x: 16.562,
        y: 51.557,
        align: "left",
        size: 1.0417,
        color: "#e8e8e8",
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.feature3",
        x: 16.562,
        y: 57.209,
        align: "left",
        size: 1.0417,
        color: "#e8e8e8",
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.feature4",
        x: 16.562,
        y: 62.745,
        align: "left",
        size: 1.0417,
        color: "#e8e8e8",
        phone: {
          opacity: 0,
        },
      },
    ],
  },
  /** Three ways to control it (buttons, voice, app), with a spoken request and the reply on the curtain. */
  sec3: {
    src: "/orvibo/products/mixpad_s/words/sec3.webp",
    width: 1919,
    height: 1169,
    labels: [
      {
        k: "pic.reply",
        x: 55.341,
        y: 43.37,
        align: "right",
        size: 0.8338,
        weight: 500,
        color: "#ffffff",
        pill: {
          height: 1.6675,
          padX: 1.4316,
          radius: 0.8338,
          fill: "rgba(229,217,200,0.96)",
        },
        ro: {
          pill: {
            height: 1.6675,
            padX: 2.2809,
            radius: 0.8338,
            fill: "rgba(229,217,200,0.96)",
          },
        },
        phone: {
          size: 1.1673,
        },
      },
      {
        k: "pic.ask",
        x: 40.229,
        y: 49.658,
        align: "left",
        size: 0.8338,
        weight: 500,
        color: "#ffffff",
        pill: {
          height: 1.8239,
          padX: 0.766,
          radius: 0.9119,
          fill: "rgba(201,204,205,0.96)",
        },
        phone: {
          size: 1.1673,
        },
      },
    ],
  },
  /** Four tiles: light, AC, music and curtain control. */
  sec4: {
    src: "/orvibo/products/mixpad_s/words/sec4.webp",
    width: 1919,
    height: 1478,
    labels: [
      {
        k: "pic.lighting",
        x: 10.109,
        y: 51.421,
        align: "left",
        size: 1.3028,
        weight: 600,
        color: "#ffffff",
        phone: {
          size: 2.6055,
        },
      },
      {
        k: "pic.climate",
        x: 52.84,
        y: 51.421,
        align: "left",
        size: 1.3028,
        weight: 600,
        color: "#ffffff",
        phone: {
          size: 2.6055,
        },
      },
      {
        k: "pic.music",
        x: 10.109,
        y: 83.627,
        align: "left",
        size: 1.3028,
        weight: 600,
        color: "#ffffff",
        phone: {
          size: 2.6055,
        },
      },
      {
        k: "pic.curtains",
        x: 52.84,
        y: 83.627,
        align: "left",
        size: 1.3028,
        weight: 600,
        color: "#141414",
        phone: {
          size: 2.6055,
        },
      },
    ],
  },
  /** Voice commands by the window, the panel's notice, and a bedtime chat with the Butler. */
  sec6: {
    src: "/orvibo/products/mixpad_s/words/sec6.webp",
    width: 1919,
    height: 976,
    labels: [
      {
        k: "pic.lights_on",
        x: 14.018,
        y: 46.158,
        align: "left",
        size: 1.1464,
        color: "#292929",
        pill: {
          height: 2.0323,
          padX: 0.8536,
          radius: 1.0162,
          fill: "rgba(209,209,208,0.97)",
        },
        phone: {
          size: 1.4904,
        },
      },
      {
        k: "pic.curtains_open",
        x: 13.861,
        y: 51.998,
        align: "left",
        size: 1.1464,
        color: "#292929",
        pill: {
          height: 2.0323,
          padX: 0.8536,
          radius: 1.0162,
          fill: "rgba(209,209,208,0.97)",
        },
        phone: {
          size: 1.4904,
        },
      },
      {
        k: "pic.notice",
        x: 43.512,
        y: 61.527,
        align: "left",
        size: 0.6774,
        color: "#f5f5f5",
        leading: 1.75,
        phone: {
          size: 1.0162,
        },
      },
      {
        k: "pic.hot",
        x: 76.186,
        y: 45.697,
        align: "left",
        size: 0.8859,
        color: "#1b1b1b",
        pill: {
          height: 1.876,
          padX: 0.8852,
          radius: 0.938,
          fill: "rgba(247,246,244,0.97)",
        },
        ro: {
          pill: {
            height: 1.876,
            padX: 0.7879,
            radius: 0.938,
            fill: "rgba(247,246,244,0.97)",
          },
        },
        phone: {
          size: 1.1516,
        },
      },
      {
        k: "pic.ac_on",
        x: 91.402,
        y: 51.537,
        align: "right",
        size: 0.8859,
        color: "#ffffff",
        pill: {
          height: 1.6675,
          padX: 0.7004,
          radius: 0.8338,
          fill: "rgba(150,184,216,0.95)",
        },
        phone: {
          size: 1.1516,
        },
      },
      {
        k: "pic.nap",
        x: 76.186,
        y: 60.297,
        align: "left",
        size: 0.8859,
        color: "#1b1b1b",
        pill: {
          height: 1.8239,
          padX: 0.766,
          radius: 0.9119,
          fill: "rgba(247,246,244,0.97)",
        },
        phone: {
          size: 1.1516,
        },
      },
      {
        k: "pic.piano",
        x: 91.402,
        y: 66.393,
        align: "right",
        size: 0.8859,
        color: "#ffffff",
        pill: {
          height: 1.876,
          padX: 0.7879,
          radius: 0.938,
          fill: "rgba(155,186,214,0.95)",
        },
        ro: {
          pill: {
            height: 1.876,
            padX: 1.5206,
            radius: 0.938,
            fill: "rgba(155,186,214,0.95)",
          },
        },
        phone: {
          size: 1.1516,
        },
      },
    ],
  },
  /** The panel among the appliances it works with, their names in pills above it. */
  sec8: {
    src: "/orvibo/products/mixpad_s/words/sec8.webp",
    width: 1919,
    height: 1344,
    labels: [
      {
        k: "pic.tv",
        x: 29.677,
        y: 28.237,
        size: 1.2767,
        color: "#0e0e0e",
        pill: {
          height: 2.6576,
          padX: 3.0297,
          radius: 1.3288,
          border: 0.1042,
          borderColor: "#0f0f0f",
        },
        ro: {
          pill: {
            height: 2.6576,
            padX: 1.3288,
            radius: 1.3288,
            border: 0.1042,
            borderColor: "#0f0f0f",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.robot",
        x: 56.253,
        y: 29.353,
        size: 1.4278,
        color: "#0e0e0e",
        pill: {
          height: 2.9703,
          padX: 1.4851,
          radius: 1.4851,
          border: 0.1042,
          borderColor: "#1b1b1b",
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.rack",
        x: 41.167,
        y: 30.097,
        size: 1.3236,
        color: "#aeaeae",
        pill: {
          height: 2.7619,
          padX: 2.0136,
          radius: 1.3809,
          border: 0.1042,
          borderColor: "#b3b3b3",
        },
        ro: {
          size: 1.2976,
          pill: {
            height: 2.7619,
            padX: 0.9943,
            radius: 1.3809,
            border: 0.1042,
            borderColor: "#b3b3b3",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.rice",
        x: 20.401,
        y: 31.436,
        size: 1.0735,
        color: "#7f7f7f",
        pill: {
          height: 2.2408,
          padX: 0.8077,
          radius: 1.1204,
          border: 0.1042,
          borderColor: "#9c9c9c",
        },
        ro: {
          size: 1.0214,
          pill: {
            height: 2.2408,
            padX: 0.8067,
            radius: 1.1204,
            border: 0.1042,
            borderColor: "#9c9c9c",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.dispenser",
        x: 30.146,
        y: 33.371,
        size: 1.0735,
        color: "#b6b6b6",
        pill: {
          height: 2.4492,
          padX: 0.8817,
          radius: 1.2246,
          border: 0.1042,
          borderColor: "#d5d5d5",
        },
        ro: {
          size: 1.0995,
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.heater",
        x: 56.227,
        y: 34.487,
        size: 1.1777,
        color: "#9c9c9c",
        pill: {
          height: 2.4492,
          padX: 1.0162,
          radius: 1.2246,
          border: 0.1042,
          borderColor: "#9d9d9d",
        },
        ro: {
          pill: {
            height: 2.4492,
            padX: 1.6945,
            radius: 1.2246,
            border: 0.1042,
            borderColor: "#9d9d9d",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.bread",
        x: 12.637,
        y: 35.231,
        size: 1.1777,
        color: "#797979",
        pill: {
          height: 2.4492,
          padX: 1.2246,
          radius: 1.2246,
          border: 0.1042,
          borderColor: "#b6b6b6",
        },
        ro: {
          size: 1.1256,
          pill: {
            height: 2.4492,
            padX: 0.8817,
            radius: 1.2246,
            border: 0.1042,
            borderColor: "#b6b6b6",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.dishwasher",
        x: 72.121,
        y: 35.826,
        size: 1.0266,
        color: "#c8c8c8",
        pill: {
          height: 2.1365,
          padX: 1.3245,
          radius: 1.0683,
          border: 0.1042,
          borderColor: "#cdcdcd",
        },
        ro: {
          pill: {
            height: 2.1365,
            padX: 1.0683,
            radius: 1.0683,
            border: 0.1042,
            borderColor: "#cdcdcd",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.washer",
        x: 46.665,
        y: 36.868,
        size: 1.3757,
        color: "#4d4d4d",
        pill: {
          height: 2.8661,
          padX: 2.0488,
          radius: 1.433,
          border: 0.1042,
          borderColor: "#565656",
        },
        ro: {
          size: 1.1933,
          pill: {
            height: 2.8661,
            padX: 1.0318,
            radius: 1.433,
            border: 0.1042,
            borderColor: "#565656",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.fan",
        x: 83.429,
        y: 36.719,
        size: 1.3236,
        color: "#505050",
        pill: {
          height: 2.7619,
          padX: 1.3809,
          radius: 1.3809,
          border: 0.1042,
          borderColor: "#525252",
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.dryer",
        x: 23.606,
        y: 37.76,
        size: 1.1777,
        color: "#b6b6b6",
        pill: {
          height: 2.4492,
          padX: 1.2246,
          radius: 1.2246,
          border: 0.1042,
          borderColor: "#d9d9d9",
        },
        ro: {
          size: 1.1256,
          pill: {
            height: 2.4492,
            padX: 0.8817,
            radius: 1.2246,
            border: 0.1042,
            borderColor: "#d9d9d9",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.fridge",
        x: 35.331,
        y: 37.909,
        size: 1.3236,
        color: "#0d0d0d",
        pill: {
          height: 2.7619,
          padX: 1.6597,
          radius: 1.3809,
          border: 0.1042,
          borderColor: "#1a1a1a",
        },
        ro: {
          pill: {
            height: 2.7619,
            padX: 1.3809,
            radius: 1.3809,
            border: 0.1042,
            borderColor: "#1a1a1a",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.ac",
        x: 60.865,
        y: 38.765,
        size: 1.0005,
        color: "#cdcdcd",
        pill: {
          height: 2.0844,
          padX: 3.0585,
          radius: 1.0422,
          border: 0.1042,
          borderColor: "#d7d7d7",
        },
        ro: {
          pill: {
            height: 2.0844,
            padX: 2.4332,
            radius: 1.0422,
            border: 0.1042,
            borderColor: "#d7d7d7",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.cooler",
        x: 69.541,
        y: 42.15,
        size: 1.3236,
        color: "#777777",
        pill: {
          height: 2.7619,
          padX: 1.3809,
          radius: 1.3809,
          border: 0.1042,
          borderColor: "#787878",
        },
        ro: {
          size: 1.2715,
          pill: {
            height: 2.7619,
            padX: 0.9943,
            radius: 1.3809,
            border: 0.1042,
            borderColor: "#787878",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.oven",
        x: 27.384,
        y: 43.043,
        size: 1.3236,
        color: "#727272",
        pill: {
          height: 2.7619,
          padX: 2.7614,
          radius: 1.3809,
          border: 0.1042,
          borderColor: "#7a7a7a",
        },
        ro: {
          pill: {
            height: 2.7619,
            padX: 2.2673,
            radius: 1.3809,
            border: 0.1042,
            borderColor: "#7a7a7a",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.fanheater",
        x: 78.53,
        y: 42.188,
        size: 1.0005,
        color: "#e5e5e5",
        pill: {
          height: 2.0844,
          padX: 1.0422,
          radius: 1.0422,
          border: 0.1042,
          borderColor: "#e6e6e6",
        },
        ro: {
          pill: {
            height: 2.0844,
            padX: 0.7504,
            radius: 1.0422,
            border: 0.1042,
            borderColor: "#e6e6e6",
          },
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.light",
        x: 16.962,
        y: 42.001,
        size: 1.0266,
        color: "#dadada",
        pill: {
          height: 2.1365,
          padX: 1.0683,
          radius: 1.0683,
          border: 0.1042,
          borderColor: "#e1e1e1",
        },
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.purifier",
        x: 71.808,
        y: 30.841,
        size: 1.2767,
        color: "#0d0d0d",
        pill: {
          height: 2.6576,
          padX: 3.6838,
          radius: 1.3288,
          border: 0.1042,
          borderColor: "#515151",
        },
        ro: {
          pill: {
            height: 2.6576,
            padX: 1.6495,
            radius: 1.3288,
            border: 0.1042,
            borderColor: "#515151",
          },
        },
        phone: {
          opacity: 0,
        },
      },
    ],
  },
  /** The panel's speaker, frame, light sensor and screen, noted beside it. */
  sec10: {
    src: "/orvibo/products/mixpad_s/words/sec10.webp",
    width: 1600,
    height: 895,
    labels: [
      {
        k: "pic.speaker_t",
        x: 6.062,
        y: 37.207,
        align: "left",
        size: 1.5,
        weight: 600,
        color: "#f2f2f2",
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.speaker_d",
        x: 6.125,
        y: 44.86,
        align: "left",
        size: 1.1875,
        color: "#cccccc",
        leading: 1.68,
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.frame_t",
        x: 6.062,
        y: 68.603,
        align: "left",
        size: 1.5,
        weight: 600,
        color: "#f2f2f2",
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.frame_d",
        x: 6.125,
        y: 77.989,
        align: "left",
        size: 1.1875,
        color: "#cccccc",
        leading: 1.68,
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.light_t",
        x: 93.938,
        y: 35.754,
        align: "right",
        size: 1.5,
        weight: 600,
        color: "#f2f2f2",
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.light_d",
        x: 93.938,
        y: 43.352,
        align: "right",
        size: 1.1875,
        color: "#cccccc",
        leading: 1.68,
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.screen_t",
        x: 93.938,
        y: 65.922,
        align: "right",
        size: 1.5,
        weight: 600,
        color: "#f2f2f2",
        phone: {
          opacity: 0,
        },
      },
      {
        k: "pic.screen_d",
        x: 93.938,
        y: 75.307,
        align: "right",
        size: 1.1875,
        color: "#cccccc",
        leading: 1.68,
        phone: {
          opacity: 0,
        },
      },
    ],
  },
  /** Installing it in two steps. */
  sec11: {
    src: "/orvibo/products/mixpad_s/words/sec11.webp",
    width: 1920,
    height: 1227,
    labels: [
      {
        k: "pic.step1",
        x: 42.917,
        y: 93.236,
        align: "left",
        size: 1.1979,
        color: "#afafaf",
        phone: {
          size: 1.7969,
        },
      },
      {
        k: "pic.step2",
        x: 52.604,
        y: 93.236,
        align: "left",
        size: 1.1979,
        color: "#afafaf",
        phone: {
          size: 1.7969,
        },
      },
    ],
  },
} satisfies Record<string, TextImagePicture>;
