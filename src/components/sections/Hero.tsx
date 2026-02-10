import { motion } from "framer-motion";
import { profile } from "../../assets";

import { styles } from "../../constants/styles";
import { ComputersCanvas } from "../canvas";
import { config } from "../../constants/config";

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden">

      {/* CONTENT */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-6 flex flex-row items-center justify-between z-10">

        {/* LEFT TEXT */}
        <div className="flex items-start gap-5">
          <div className="mt-5 flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
            <div className="w-1 sm:h-80 h-40 violet-gradient" />
          </div>

          <div>
            <h1 className={`${styles.heroHeadText} text-white`}>
              Hi, I'm{" "}
              <span className="text-[#915EFF]">
                {config.hero.name}
              </span>
            </h1>

            <p className={`${styles.heroSubText} text-white mt-2`}>
              {config.hero.p[0]} <br />
              {config.hero.p[1]}
            </p>
          </div>
        </div>

        {/* RIGHT PROFILE PHOTO */}
        <div className="hidden md:flex justify-end">
          <img
            src={profile}
            alt="profile"
            className="w-64 h-64 object-cover rounded-full border-4 border-[#915EFF] shadow-xl"
          />
        </div>
      </div>

      {/* 3D BACKGROUND CANVAS */}
      <div className="absolute inset-0 z-0">
        <ComputersCanvas />
      </div>

      {/* SCROLL ICON */}
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center z-10">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>

    </section>
  );
};

export default Hero;
