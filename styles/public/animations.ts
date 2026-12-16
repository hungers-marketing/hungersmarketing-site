import type { Variants, Transition } from "framer-motion";

export const platformChipTransition: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
};

export const platformChipWrapperVariants: Variants = {
  initial: {
    width: "3.5rem", // h-14 min-w-14 is used. Circular container when not hovered has h-14 min-w-14.
  },
  hovered: (color: string) => ({
    width: "auto",
    borderColor: `${color}30`,
    backgroundColor: `${color}10`,
  }),
};

export const platformChipIconVariants: Variants = {
  initial: {
    color: "rgba(255, 255, 255, 0.4)",
  },
  hovered: (color: string) => ({
    color: color,
  }),
};

export const platformChipTextVariants: Variants = {
  initial: {
    width: 0,
    opacity: 0,
  },
  hovered: {
    width: "auto",
    opacity: 1,
  },
};
