import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import TextPlugin from "gsap/TextPlugin";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useMusicColor } from "./ColorContext";

gsap.registerPlugin(TextPlugin, ScrollTrigger);

const LoveLetter = () => {
  const {textColor}=useMusicColor();
  const textRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .typewriter::after {
        content: '|';
        animation: blink 1s steps(1) infinite;
      }

      @keyframes blink {
        0%, 50% { opacity: 0; }
        50.01%, 100% { opacity: 1; }
      }
    `;
    document.head.appendChild(style);

    gsap.to(textRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
        markers: false,
      },
      text: {
        value:
         " I hope you enjoy my present for our anniversary. After these 3 years, we’ve been through so many things, and I really want to thank you for staying by my side through both my lowest and highest moments. You make me feel something no other woman ever would. Even when everything felt like it was falling apart, you were the reason I held on. You are my everything, and I am wholly yours. I promise to keep holding your little hand no matter what we face. If I could choose again, I’d still choose you — in every lifetime, in every world, in every universe. You’re home to me, and I can’t wait to spend forever with you. Happy 3rd anniversary,my little Angel.",
      },
      duration: 40,
      ease: "none",
    });
  }, []);

  return (
    <div
      className="h-screen w-screen z-0 flex items-start justify-start p-10 relative"
      ref={containerRef}
    >
      <div className={`${textColor} text-sm font-mono w-full leading-relaxed font-bold  md:w-[70%] md:text-lg lg:text-xl`}>
        <span ref={textRef} className="typewriter whitespace-pre-wrap"></span>
      </div>
    </div>
  );
};

export default LoveLetter;
