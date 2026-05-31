"use client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { CornerRightDown } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

function FadeOutBtn() {
  return (
    <button
      className="hidden relative bg-black dark:text-white
     items-center
      sm:flex space-x-1 text-white dark:hover:text-white/10SS
       hover:text-white px-3 py-2 rounded-full
        transition-all duration-300 ease-in-out
         hover:bg-black/55
          transform hover:scale-105 active:scale-95"
    >
      <span
        className="text-lg relative uppercase 
      font-semibold px-4 py-[2px] bg-black/30 rounded-full"
      >
        Hello Views
      </span>
    </button>
  );
}

function MobileFirstButton() {
  return (
    <div
      className="
          relative m-5 
          after:absolute after:-bottom-[15px] after:-left-[4px] after:-z-10 
          after:h-full after:w-full after:box-content after:rounded-[5px] 
          after:bg-[#2B1800] after:p-[4px]
        "
    >
      <button
        className="
            relative block rounded-[5px] bg-[#FFA12B] px-[20px] py-[10px]
            text-center font-sans text-[36px] font-bold text-white no-underline
            shadow-[inset_0_1px_0_#FFE5C4,0_10px_0_#915100]
            [text-shadow:0_1px_0_#000] [-webkit-tap-highlight-color:transparent]
            active:top-[10px] active:bg-[#F78900]
            active:shadow-[inset_0_1px_0_#FFE5C4,inset_0_-3px_0_#915100]
          "
      >
        Hello Views
      </button>
    </div>
  );
}

function ArrowBtn({}) {
  return (
    <button
      className={`group relative flex items-center
        justify-center rounded-full gap-3
        px-6 py-4 text-black
        transition-all duration-500 ease-in-out my-3
        overflow-hidden bg-transparent border border-black border-4
        after:absolute after:inset-0
        after:bg-black
        
        after:rounded-full
        after:translate-x-[-100%]
        after:transition-transform after:duration-500 
        hover:after:translate-x-0 text-lg`}
    >
      <span className="relative z-[2] transition-colors duration-500 group-hover:text-white font-semibold capitalize">
        Hello Views
      </span>
      <ArrowRight
        className={`h-11 w-11 relative z-[2] text-white
        transform transition-all duration-500 ease-out p-2 bg-black rounded-full
        group-hover:translate-x-2 group-hover:text-black group-hover:bg-white `}
      />
    </button>
  );
}

const ButtonKo = ({ text, text2 }: any) => {
  const transition = {
    type: "spring",
    stiffness: 400, // Slightly higher stiffness for a snappier responsive feel
    damping: 25,
  } as const;

  const backgroundVariants = {
    initial: { y: "100%" },
    hover: { y: "0%" },
  };

  const text1Variants = {
    initial: { y: 0, opacity: 1 },
    hover: { y: "100%", opacity: 0 },
  };

  const text2Variants = {
    initial: { y: "-100%", opacity: 0 },
    hover: { y: 0, opacity: 1 },
  };

  return (
    <button className="block sm:inline-block w-full sm:w-fit">
      <motion.div
        initial="initial"
        whileHover="hover"
        className="relative border-[3px] border-[#533226] rounded-full 
                   inline-flex items-center justify-center gap-2 sm:gap-2
                   px-6 py-2.5 sm:px-8 sm:py-3 
                   overflow-hidden cursor-pointer uppercase hover:bg-[#533226] hover:text-[#d9ce8c]
                   transition-colors duration-300
                   /* Responsive Text Sizes */
                   text-lg sm:text-base md:text-lg font-semibold
                   leading-none w-full sm:w-auto 
                   tracking-wide"
      >
        {/* Background Fill */}
        <motion.div
          className="absolute inset-0 bg-[#533226] -z-10"
          variants={backgroundVariants}
          transition={transition}
        />

        {/* Rolling Text Area */}
        <div className="relative h-[1.2em] overflow-hidden flex items-center justify-center">
          {/* Invisible spacer to maintain button width across text states */}
          <span
            className="opacity-0 invisible h-[2.2em] flex items-center gap-2"
            aria-hidden="true"
          >
            <span>{text}</span>
            <span>{text2}</span>
          </span>

          <motion.span
            className="text-[#d9ce8c] 
            absolute w-full h-full flex 
            items-center justify-center"
            variants={text2Variants}
            transition={transition}
          >
            {text2}
          </motion.span>

          <motion.span
            className="text-[#533226] tracking-wider absolute w-full h-full flex items-center justify-center"
            variants={text1Variants}
            transition={transition}
          >
            {text}
          </motion.span>
        </div>

        {/* Responsive Icon */}
        <div className="relative flex items-center justify-center w-4 h-4 sm:w-[18px] sm:h-[18px]">
          <motion.div
            variants={{ initial: { opacity: 1 }, hover: { opacity: 0 } }}
            transition={transition}
            className="text-[#533226] absolute"
          >
            <motion.div
              variants={{ initial: { rotate: 0 }, hover: { rotate: 15 } }}
            >
              <CornerRightDown
                className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
                strokeWidth={3}
              />
            </motion.div>
          </motion.div>

          <motion.div
            variants={{ initial: { opacity: 0 }, hover: { opacity: 1 } }}
            transition={transition}
            className="text-[#d9ce8c] absolute"
          >
            <motion.div
              variants={{ initial: { rotate: 0 }, hover: { rotate: 15 } }}
            >
              <CornerRightDown
                className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
                strokeWidth={3}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </button>
  );
};

export default function Home() {
  return (
    <div
      className=" px-10 flex flex-col items-center my-24 
    gap-24"
    >
      <ArrowBtn />
      <FadeOutBtn />
      <MobileFirstButton />
      <ButtonKo text="Get Started" href="#" text2={"시작해봅시다"} />
    </div>
  );
}
