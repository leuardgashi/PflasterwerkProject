import residentialSmall from "../../assets/images/projects/modern-residential-640.jpg";
import residentialLarge from "../../assets/images/projects/modern-residential-1280.jpg";
import gardenSmall from "../../assets/images/projects/timeless-garden-640.jpg";
import gardenLarge from "../../assets/images/projects/timeless-garden-1280.jpg";
import urbanSmall from "../../assets/images/projects/urban-outdoor-640.jpg";
import urbanLarge from "../../assets/images/projects/urban-outdoor-1280.jpg";
import livingSmall from "../../assets/images/projects/outdoor-living-640.jpg";
import livingLarge from "../../assets/images/projects/outdoor-living-1280.jpg";

export const projectInspirations = Object.freeze([
  Object.freeze({
    id: "modern-residential",
    translationKey: "modernResidential",
    image: {
      small: residentialSmall,
      large: residentialLarge,
      width: 1280,
      height: 720,
    },
  }),
  Object.freeze({
    id: "timeless-garden",
    translationKey: "timelessGarden",
    image: { small: gardenSmall, large: gardenLarge, width: 1280, height: 960 },
  }),
  Object.freeze({
    id: "urban-outdoor",
    translationKey: "urbanOutdoor",
    image: { small: urbanSmall, large: urbanLarge, width: 1280, height: 960 },
  }),
  Object.freeze({
    id: "outdoor-living",
    translationKey: "outdoorLiving",
    image: { small: livingSmall, large: livingLarge, width: 1280, height: 720 },
  }),
]);
