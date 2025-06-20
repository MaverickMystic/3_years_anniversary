import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import StarsCanvas from "./stars";
import { TextPlugin } from "gsap/TextPlugin";
import { CiAlarmOn } from "react-icons/ci";
import { useMusicColor } from "./ColorContext";
gsap.registerPlugin(useGSAP, ScrollTrigger, TextPlugin);

const Hero = () => {
  const {textColor}=useMusicColor();
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const clockRef=useRef(null);
  const textrRef=useRef();
  const timeperchar=0.2;

 const [visible,setVisible]=useState(false);


  const yearsRef = useRef();
  const monthsRef = useRef();
  const daysRef = useRef();
  const hoursRef = useRef();
  const minutesRef = useRef();
  const secondsRef = useRef();

  const [anniTime, setTime] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
 const clockclick=()=>{
  setVisible(prev=>!prev);
 

 }
    useEffect(()=>{
        const startDate = new Date("2022-06-22T00:00:00");

    const calculateTime = () => {
      const now = new Date();

      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let days = now.getDate() - startDate.getDate();
      let hours = now.getHours() - startDate.getHours();
      let minutes = now.getMinutes() - startDate.getMinutes();
      let seconds = now.getSeconds() - startDate.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes--;
      }
      if (minutes < 0) {
        minutes += 60;
        hours--;
      }
      if (hours < 0) {
        hours += 24;
        days--;
      }
      if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
      }
      if (months < 0) {
        months += 12;
        years--;
      }

      return { years, months, days, hours, minutes, seconds };
    };

    const initialTime = calculateTime();
    function animateNumber(a, newValue) {
        gsap.fromTo(
          a.current,
          { textContent: 0 },
          {
            textContent: newValue,
            duration: 2,
            ease: "power3.out",
            snap: { textContent: 1 },
          }
        );
      }
     
    animateNumber(yearsRef, initialTime.years);
    animateNumber(monthsRef, initialTime.months);
    animateNumber(daysRef, initialTime.days);
    animateNumber(hoursRef, initialTime.hours);
    animateNumber(minutesRef, initialTime.minutes);
    animateNumber(secondsRef, initialTime.seconds);

    setTimeout(() => {
      setTime(initialTime);
      const interval = setInterval(() => {
        setTime(calculateTime());
      }, 1000);

      return () => clearInterval(interval);
    }, 1100);
  },[visible])
  useEffect(() => {
 
const head1 = textrRef.current.querySelector(".head1");
    const head2 = textrRef.current.querySelector(".head2");
    const head3 = textrRef.current.querySelector(".head3");
    const head4 = textrRef.current.querySelector(".head4");
    if (!videoRef.current || !sectionRef.current) return;

    const tl = gsap.timeline({
  scrollTrigger: {
    trigger: sectionRef.current,
    start: "center center", 
    endTrigger:sectionRef.current,
    end:"+=80%",
    scrub:true,
    snap:true,
    toggleActions: "play pause replay revert",
  },
});

tl.from(head1,{
  text:"",
  duration:head1.textContent.length * timeperchar,
  ease:"none",
}).from(head2,{
  text:"",
  duration:head2.textContent.length * timeperchar,
  ease:"none",
}).from(head3,{
  text:"",
  duration:head3.textContent.length * timeperchar,
  ease:"none",
}).from(head4,{
  text:"",
  duration:head4.textContent.length * timeperchar,
  ease:"none",
})
 

    gsap.to(clockRef.current,
      {
        scrollTrigger:{
          trigger:sectionRef.current,
          start:"center center",
          end:"+=100%",
            scrub:true,
         snap:true,
        },
        y:"300",
        duration:3,
      
        ease:"power1.inOut",
      }
    )
    gsap.to(videoRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "center center",
        end: "+=100%",
        scrub: true,
        snap: true,
        anticipatePin: 1,
        pin: true,
      },
      width: "100%",
      height: "100%",
      duration: 2,
      ease: "power1.inOut",
    });

    gsap.fromTo(
      videoRef.current,
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        borderRadius: "0% 0% 0% 0%",
      },
      {
        width: "256px",
        height: "256px",
        borderRadius: "16px",
        ease: "power1.inOut",
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=100%",
          scrub: true,
        },
      }
    );
    
    
  }, []);

  
  return (
    <div className="w-screen overflow-x-hidden ">

      <section
        ref={sectionRef}
        className=" relative h-screen w-screen flex justify-center items-center"
      >
           <div ref={textrRef} className=" text-white fixed flex top-[30%] right-[3%] gap-2 z-20 flex-wrap md:right-[8%] lg:right-[4%]">
            <h1 className={`head1 mx-4 text-4xl my-3 anni-text font-pixel ${textColor}`}>Happy</h1>
            <h1 className={`head2  text-7xl anni-text font-pixel ${textColor}` } >3</h1>
            <h1 className={`head3  text-2xl my-4 font-pixel ${textColor}`}>Years</h1>
            
            <h1 className={`head4 mx-2 text-4xl font-pixel md:text-5xl lg:text-8xl ${textColor}`}>Anniversary</h1>
           </div>
    <div  className=" top-0 right-0 mx-4 text-white z-20 fixed ">
 <CiAlarmOn ref={clockRef} className="text-2xl absolute right-0 my-3 " onClick={clockclick} />
    </div>
        {
          visible && (
            <div className="absolute bg-white/2 backdrop-blur-sm border border-white/10 rounded-xl shadow-lg p-3 right-[1.5%] bottom-[5%] z-50 text-white  text-sm transition-all duration-500 opacity-100" >
             
          <div className="flex my-3  space-x-2 items-start">
            {" "}
            <h1 className="anni_time " ref={yearsRef}>
              {anniTime.years}
            </h1>
          
            <h1>{anniTime.years > 1 ? " years" : " year"}</h1>
          </div>

          <div className="flex my-3 items-center space-x-2 ">
            {" "}
            <h1 className="anni_time " ref={monthsRef}>
              {anniTime.months}
            </h1>
            <h1>{anniTime.months > 1 ? " months" : " month"}</h1>
          </div>
          <div className="flex my-3 items-center space-x-2">
            {" "}
            <h1 className="anni_time" ref={daysRef}>
              {anniTime.days}
            </h1>
            <h1>{anniTime.days > 1 ? " days" : " day"}</h1>
          </div>
          <div className="flex my-3 items-center space-x-2">
            {" "}
            <h1 className="anni_time" ref={hoursRef}>
              {anniTime.hours}
            </h1>
            <h1>{anniTime.hours > 1 ? " hours" : " hour"}</h1>
          </div>
          <div className="flex my-3 items-center space-x-2">
            {" "}
            <h1 className="anni_time " ref={minutesRef}>
              {anniTime.minutes}
            </h1>
            <h1>{anniTime.minutes > 1 ? " minutes" : " minute"}</h1>
          </div>
          <div className="flex my-3 items-center space-x-2">
            {" "}
            <h1 className="anni_time " ref={secondsRef}>
              {anniTime.seconds}
            </h1>
            <h1>{anniTime.seconds > 1 ? " seconds" : " second"}</h1>
          </div>
        </div>
          )
        }
        

        <StarsCanvas />
        <video
          ref={videoRef}
          src="/videos/hero.mp4"
          className="object-cover object-center w-64 h-64 rounded-lg bg-black z-10 "
          autoPlay
          muted
          loop
        />
      </section>
    </div>
  );
};

export default Hero;
//
