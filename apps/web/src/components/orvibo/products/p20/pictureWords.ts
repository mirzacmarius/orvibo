// The P20 lock's pictures without their words, and where each run of words sits (measured on orvibo.com's
// pictures from OCR boxes, see pages/p20/words.py): x, sizes in % of the picture's width, y (a run's middle) in %
// of its height. The words are the pic.* keys of p20.ro.json and p20.en.json.
import type {
  TextImageLabel,
  TextImagePicture,
} from "@/components/orvibo/product/TextImage";

const W = "/orvibo/products/p20/words";

/** A MixPad card's name at its bottom left. */
const cardName = (k: string, color: string): TextImageLabel => ({
  k,
  x: 5.26,
  y: 91.1,
  align: "left",
  size: 3.4,
  weight: 500,
  color,
  phone: { size: 4.6 },
});

/** An unlocking card's name, centred on its dark band. */
const unlockName = (k: string): TextImageLabel => ({
  k,
  x: 50,
  y: 84.5,
  size: 5.3,
  weight: 600,
  color: "#ffffff",
  leading: 1.2,
  phone: { size: 7 },
});

const card = (n: number, labels: TextImageLabel[]): TextImagePicture => ({
  src: `${W}/sec10_${n}.webp`,
  width: 396,
  height: 430,
  labels: [unlockName(`pic.unlock${n}`), ...labels],
});

/** The words on the lock's screens: tiny, as on orvibo.com. */
const screen = (
  k: string,
  x: number,
  y: number,
  size: number,
  extra: Partial<TextImageLabel> = {},
): TextImageLabel => ({ k, x, y, size, color: "#ffffff", ...extra });

export const P20_WORDS = {
  /** The bedroom banner: a speech bubble by the pillow (the courier at the door, heard in bed). */
  banner: {
    src: `${W}/banner.webp`,
    width: 1920,
    height: 950,
    labels: [
      {
        k: "pic.bubble",
        x: 18.1,
        y: 65.5,
        size: 0.78,
        color: "rgba(255,255,255,0.92)",
        pill: {
          height: 2.03,
          padX: 0.9,
          radius: 1.02,
          fill: "rgba(32,32,32,0.96)",
        },
        // Too small to read on a phone's crop of the banner: hidden there.
        phone: { opacity: 0 },
      },
    ],
  },
  sec2: [
    {
      src: `${W}/sec2_1.webp`,
      width: 761,
      height: 454,
      labels: [cardName("pic.mixpad_x", "#000000")],
    },
    {
      src: `${W}/sec2_2.webp`,
      width: 761,
      height: 454,
      labels: [cardName("pic.mixpad_elf", "#ffffff")],
    },
    {
      src: `${W}/sec2_3.webp`,
      width: 761,
      height: 454,
      labels: [cardName("pic.mixpad_s", "#000000")],
    },
    {
      src: `${W}/sec2_4.webp`,
      width: 761,
      height: 454,
      labels: [cardName("pic.mixpad_mini", "#ffffff")],
    },
  ] satisfies TextImagePicture[],
  unlock: [
    card(1, [
      screen("pic.c1_title", 36.6, 18.4, 2.8, { weight: 500 }),
      screen("pic.c1_wait", 36.4, 21.2, 1.7, { opacity: 0.6 }),
      screen("pic.c1_hangup", 27.8, 47.7, 1.8, { opacity: 0.85 }),
      screen("pic.c1_answer", 36.5, 47.7, 1.8, { opacity: 0.85 }),
      screen("pic.c1_unlock", 45.2, 47.7, 1.8, { opacity: 0.85 }),
    ]),
    card(2, []),
    card(3, []),
    card(4, []),
    card(5, [
      screen("pic.c5_name", 50.1, 25.9, 3.3),
      screen("pic.c5_code", 50.3, 37.9, 4.2),
      screen("pic.c5_valid", 50.3, 56.9, 1.85, { opacity: 0.8 }),
    ]),
    card(6, [
      screen("pic.c6_photo", 33.8, 1.9, 1.6, { opacity: 0.6 }),
      screen("pic.c6_record", 50, 1.9, 1.6, { opacity: 0.6 }),
      screen("pic.c6_sound", 66.7, 1.9, 1.6, { opacity: 0.6 }),
      screen("pic.c6_title", 50.3, 15.6, 3.0),
      screen("pic.c6_hint", 50.3, 18.6, 1.6, { opacity: 0.6 }),
      screen("pic.c6_hangup", 38.9, 44.9, 2.0, { opacity: 0.85 }),
      screen("pic.c6_authorize", 61.4, 44.9, 2.0, { opacity: 0.85 }),
    ]),
    card(7, []),
  ] satisfies TextImagePicture[],
};
