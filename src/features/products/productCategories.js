import pavingStonesSmall from "../../assets/images/products/paving-stones-640.jpg";
import pavingStonesLarge from "../../assets/images/products/paving-stones-1280.jpg";
import patioSlabsSmall from "../../assets/images/products/patio-slabs-640.jpg";
import patioSlabsLarge from "../../assets/images/products/patio-slabs-1280.jpg";
import interlockingPaversSmall from "../../assets/images/products/interlocking-pavers-640.jpg";
import interlockingPaversLarge from "../../assets/images/products/interlocking-pavers-1280.jpg";
import permeablePavingSmall from "../../assets/images/products/permeable-paving-640.jpg";
import permeablePavingLarge from "../../assets/images/products/permeable-paving-1280.jpg";
import kerbstonesSmall from "../../assets/images/products/kerbstones-640.jpg";
import kerbstonesLarge from "../../assets/images/products/kerbstones-1280.jpg";

/** Illustrative categories only; verified catalogue data will replace these records. */
export const productCategories = [
  {
    id: "paving-stones",
    translationKey: "pavingStones",
    featured: true,
    image: {
      small: pavingStonesSmall,
      large: pavingStonesLarge,
      width: 1280,
      height: 720,
    },
  },
  {
    id: "patio-slabs",
    translationKey: "patioSlabs",
    image: {
      small: patioSlabsSmall,
      large: patioSlabsLarge,
      width: 1280,
      height: 720,
    },
  },
  {
    id: "interlocking-pavers",
    translationKey: "interlockingPavers",
    image: {
      small: interlockingPaversSmall,
      large: interlockingPaversLarge,
      width: 1280,
      height: 853,
    },
  },
  {
    id: "permeable-paving",
    translationKey: "permeablePaving",
    image: {
      small: permeablePavingSmall,
      large: permeablePavingLarge,
      width: 1280,
      height: 853,
    },
  },
  {
    id: "kerbstones",
    translationKey: "kerbstones",
    image: {
      small: kerbstonesSmall,
      large: kerbstonesLarge,
      width: 1280,
      height: 853,
    },
  },
];
