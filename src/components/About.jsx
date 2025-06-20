import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import StarsCanvas from './stars';

gsap.registerPlugin(ScrollTrigger);

export default function PuzzlePage() {
  const Goals = [
    { img: './images/stars.gif', text: 'Watch the Stars Together' },
    { img: './images/travel.gif', text: 'Travel the World Together' },
    { img: './images/pet.webp', text: 'Adopt a Cute Pet' },
    { img: './images/house.gif', text: 'Build Our Dream Home' },
    { img: './images/wedding.gif', text: 'Have the Wedding We Always Imagined' },
    { img: './images/moment.gif', text: "Be Each Other's Support" },
    { img: './images/sunset.gif', text: 'Watch Every Sunset Together' }
  ];

  const goalRefs = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || goalRefs.current.length === 0) return;

    // Set initial state for all goal items before the ScrollTrigger activates
    gsap.set(goalRefs.current, { autoAlpha: 0, y: 50, scale: 0.9 });

    // Create a timeline for the staggered animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%', // Start animation when the top of the container is 75% down the viewport
        end: 'bottom 25%', // End when the bottom of the container is 25% down the viewport
        scrub: 0.5, // Smoothly scrub the animation as you scroll
      },
    });

    // Animate each goal item with a stagger
    tl.to(goalRefs.current, {
      autoAlpha: 1, // Fades in and makes visible
      y: 0,         // Moves up to original position
      scale: 1,     // Scales up to original size
      stagger: 0.2, // Each item animates 0.2 seconds after the previous one
      ease: 'power3.out', // Smoother ease
      duration: 0.8, // Duration of each item's individual animation
    });

    return () => {
      tl.kill(); // Kill the timeline and its associated ScrollTrigger
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="bg-black w-full min-h-screen overflow-hidden">
      <StarsCanvas className="z-[-1]" />

      <div
        ref={containerRef}
        className="relative mt-17 w-screen flex flex-col justify-center items-center z-10 mb-26"
      >
        <h2 className="text-pink-400 text-4xl font-bold mb-8 font-pixel text-center">Together We Dream</h2>

        <div className="w-full flex flex-col items-center">
          {Goals.map((goal, index) => (
            <div
              key={index}
              ref={el => (goalRefs.current[index] = el)}
              // Reverted classes to be closer to original, but with responsive widths
              className="goal-item bg-pink-300 w-[90%] sm:w-[75%] md:w-[60%] lg:w-[40%] flex flex-col justify-center items-center m-4 rounded-sm p-4 mx-2 transition-transform duration-300"
            >
              <div className="mb-2"> {/* Original margin-bottom for image div */}
                <img src={goal.img} alt={goal.text} /> {/* Original image sizing */}
              </div>
              {/* Original text styles */}
              <h1 className="text-amber-980 text-2xl font-pixel font-bold text-center">{goal.text}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}