import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import blueWave from "../assets/blue_wave.png";
import yellowWave from "../assets/yellow_wave.png";
import slider from "../assets/CGTtimelineSlderImg.png";
import slider2 from "../assets/CGTtimelineslider2.png";
import year1 from "../assets/PageYear1.png";
import year2 from "../assets/PageYear2.png";
import lineGreen from "../assets/LineGreen.png";
import lineBlue from "../assets/LineBlue.png";
import arrowLeft from "../assets/arrowLeft.png";
import arrowRight from "../assets/arrowRight.png";
import phoneArrowLeft from "../assets/phoneArrowLeft.png";
import phoneArrowRight from "../assets/phoneArrowRight.png";
import GreenBig from "../assets/GreenBig.png";
import GreenSmall from "../assets/GreenSmall.png";
import BlueBig from "../assets/BlueBig.png";
import BlueSmall from "../assets/BlueSmall.png";

const slides = [
  {
    year: "1878",
    title: "Our Beginning in England",
    desc: "Founded as REB Crompton & Co., setting the foundation for a pioneering legacy in electrical engineering.",
    img: slider,
    bgImg: year1,
    line: lineBlue,
  },
  {
    year: "1900",
    title: "Establishing Presence in India",
    desc: "Marked entry into the Indian market with innovations in power solutions.",
    bgImg: year2,
    line: lineGreen,
    img: slider2,
  },
  {
    year: "1937",
    title: "Diversification & Global Collaborations",
    desc: "Expanded product portfolio and global collaborations.",
    bgImg: year1,
    line: lineBlue,
    img: slider,
  },
  {
    year: "1962",
    title: "Railway Solutions Debut",
    desc: "Pioneered solutions for Indian Railways with reliable products.",
    bgImg: year2,
    line: lineGreen,
    img: slider2,
  },
  {
    year: "1900",
    title: "Establishing Presence in India",
    desc: "Marked entry into the Indian market with innovations in power solutions.",
    bgImg: year2,
    line: lineGreen,
    img: slider2,
  },
  {
    year: "1937",
    title: "Diversification & Global Collaborations",
    desc: "Expanded product portfolio and global collaborations.",
    bgImg: year1,
    line: lineBlue,
    img: slider,
  },
  {
    year: "1962",
    title: "Railway Solutions Debut",
    desc: "Pioneered solutions for Indian Railways with reliable products.",
    bgImg: year2,
    line: lineGreen,
    img: slider2,
  },
  {
    year: "1993",
    title: "Two Strong Pillars",
    desc: "Established B2B & Consumer divisions as strategic pillars.",
    bgImg: year1,
    line: lineBlue,
    img: slider,
  },
  {
    year: "2005",
    title: "Global Footprint Expansion",
    desc: "Expanded to global markets with strong product lines.",
    bgImg: year2,
    line: lineGreen,
    img: slider2,
  },
];

const CGTimeline = () => {
  const [index, setIndex] = useState(0);
  const imgRef = useRef(null);
  const textRef = useRef(null);
  const bgRef = useRef(null);
  const circleRefs = useRef([]);
  const wrapperRef = useRef(null);

  const circleSpacing = 220;

  useEffect(() => {
    if (!textRef.current || !imgRef.current) return;
    gsap.fromTo(
      [textRef.current, imgRef.current, bgRef.current],
      { opacity: 0, filter: "blur(10px)" },
      { opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.inOut" }
    );

    circleRefs.current.forEach((circle, i) => {
      if (!circle) return;
      gsap.killTweensOf(circle);
      gsap.to(circle, {
        y: (i + index) % 2 === 0 ? -50 : 50,
        duration: 0.7,
        ease: "power2.inOut",
      });

      if (i === index) {
        gsap.to(circle, {
          scale: 1.3,
          boxShadow: "0px 6px 16px rgba(0,0,0,0.3)",
          duration: 0.6,
          background: "transparent",
        });
      } else {
        gsap.to(circle, {
          scale: 1,
          boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
          duration: 0.6,
        });
      }
    });
  }, [index]);

  const handlePrev = () => {
    if (index > 0) setIndex(index - 1);
  };

  const handleNext = () => {
    if (index < slides.length - 1) setIndex(index + 1);
  };

  // ✅ Active circle center calculation
  const getTranslateX = () => {
    if (!wrapperRef.current) return 0;
    const containerWidth = wrapperRef.current.offsetWidth;
    const circleWidth = 140; // approx circle + margin
    return containerWidth / 2 - circleWidth / 2 - index * circleWidth;
  };

  return (
    <div className="bg-gray-50 min-h-screen py-[100px] relative">
      <div className="mb-8 px-4 md:px-30">
        <h2 className="text-[32px] md:text-[48px] font-bold text-[#4C4F54]">
          CG Through the Years
        </h2>
        <p className="text-[#4C4F54] mt-2 text-normal">
          From a pioneering start in 1878 to becoming a global name in
          electrical solutions, CG's journey is one of innovation, expansion,
          and transformation.
        </p>
      </div>

      {/* ====== Laptop layout ====== */}
      <div
        ref={bgRef}
        className="hidden md:flex items-center justify-center w-[100%] mx-auto gap-8 mb-16 relative py-12 overflow-hidden"
        style={{
          backgroundImage: `url(${slides[index].bgImg})`,
          backgroundSize: "contain",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="flex pl-[300px]">
          <img
            ref={imgRef}
            src={slides[index].img}
            alt={slides[index].title}
            className="object-cover"
          />
          <img
            src={slides[index].line}
            alt={slides[index].title}
            className="h-[260px]"
          />
          <div className="p-6 rounded-xl" ref={textRef}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {slides[index].title}
            </h2>
            <p className="text-gray-600 text-lg pb-6 leading-relaxed max-w-2xl">
              {slides[index].desc}
            </p>
          </div>
        </div>

        {/* Arrows */}
        <div className="flex justify-between items-center gap-6 absolute top-1/2 transform -translate-y-1/2 left-0 right-0 px-6">
          <button onClick={handlePrev} disabled={index === 0}>
            <img src={arrowLeft} alt="" />
          </button>
          <button onClick={handleNext} disabled={index === slides.length - 1}>
            <img src={arrowRight} alt="" />
          </button>
        </div>
      </div>

      {/* ====== Mobile layout ====== */}
      <div className="flex flex-col items-center gap-6 md:hidden">
        <div
          className="flex flex-col items-center gap-6 h-[100px] w-full"
          style={{
            backgroundImage: `url(${slides[index].bgImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="flex">
          <img src={slides[index].line} alt="" />
          <div className="bg-white/80 p-4 rounded-lg" ref={textRef}>
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {slides[index].title}
            </h2>
            <p className="text-gray-600 text-sm">{slides[index].desc}</p>
            <img
              ref={imgRef}
              src={slides[index].img}
              alt={slides[index].title}
              className="object-cover mt-3"
            />
          </div>
        </div>
      </div>

      {/* ====== Circles Timeline ====== */}
      <div className="relative mt-16">
        {/* Waves */}
        <img
          src={blueWave}
          alt="blue wave"
          className="absolute inset-0 w-full h-24 object-cover"
        />
        <img
          src={yellowWave}
          alt="yellow wave"
          className="absolute inset-0 w-full h-24 object-cover opacity-80"
        />

        {/* Circles Wrapper */}
        <div
          className="relative z-10 flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(calc(50% - ${index * circleSpacing}px))`,
          }}
        >
          {slides.map((slide, i) => {
            const isActive = i === index;
            const bgColor = i % 2 === 0 ? "bg-blue-400" : "bg-green-400";
            const borderColor =
              i % 2 === 0 ? "border-blue-400" : "border-green-400";

            return (
              <div key={i} className="flex flex-col items-center mx-8">
                <div
                  ref={(el) => (circleRefs.current[i] = el)}
                  className={`flex justify-center bg-transparent items-center mx-8 p-[5px] rounded-full border-2 border-dashed ${borderColor} shadow-lg`}
                >
                  <div
                    className={`${
                      isActive
                        ? "w-24 h-24"
                        : bgColor === "bg-blue-400"
                        ? "w-14 h-14 opacity-60"
                        : "w-18 h-18 opacity-60"
                    } flex items-center justify-center rounded-full shadow-md text-white font-semibold ${bgColor}`}
                  >
                    {slide.year}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Phone arrows */}
      <div className="flex items-center justify-center gap-2 lg:hidden mt-8">
        <button onClick={handlePrev} disabled={index === 0}>
          <img src={phoneArrowLeft} alt="" />
        </button>
        <button onClick={handleNext} disabled={index === slides.length - 1}>
          <img src={phoneArrowRight} alt="" />
        </button>
      </div>
    </div>
  );
};

export default CGTimeline;
