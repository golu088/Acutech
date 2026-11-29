import { Variants } from "framer-motion";


export const AV_flipUpMap = {
  enter: () => ({
    y: 10,
    opacity: 0,
    transition: { duration: 0.5 },
  }),
  center: {
    zIndex: 1,
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 },
  },
  exit: () => ({
    zIndex: 0,
    y: -5,
    opacity: 0,
    transition: { duration: 0.5 },
  }),
};





export const AV_FadeInOut: Variants = {
  enter: () => {
    return {

      opacity: 0,
      transition: { duration: .5 }
    };
  },
  center: {


    opacity: 1,
    transition: { duration: .5 }
  },
  exit: () => {
    return {


      opacity: 0,
      transition: { duration: .5 }
    };
  }
};