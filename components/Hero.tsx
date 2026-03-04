"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const car = document.getElementById("car") as HTMLElement;
    const trail = document.getElementById("trail") as HTMLElement;
    const letters = gsap.utils.toArray<HTMLElement>(".value-letter");
    const valueAdd = document.querySelector(".value-add") as HTMLElement;

    const roadWidth = window.innerWidth;
    const carWidth = 150;
    const endX = roadWidth - carWidth;

    gsap.to(car, {
      scrollTrigger: {
        trigger: ".section",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: ".track",
      },
      x: endX,
      ease: "none",
      onUpdate: function () {
        const carX = (gsap.getProperty(car, "x") as number) + carWidth / 2;
        const valueAddOffset = valueAdd.offsetLeft;

        letters.forEach((letter) => {
          const letterX = valueAddOffset + letter.offsetLeft;

          if (carX >= letterX) {
            letter.style.opacity = "1";
          } else {
            letter.style.opacity = "0";
          }
        });

        gsap.set(trail, { width: carX });
      },
    });

    gsap.to("#box1", {
      scrollTrigger: {
        trigger: ".section",
        start: "top+=400 top",
        end: "top+=600 top",
        scrub: true,
      },
      opacity: 1,
    });

    gsap.to("#box2", {
      scrollTrigger: {
        trigger: ".section",
        start: "top+=600 top",
        end: "top+=800 top",
        scrub: true,
      },
      opacity: 1,
    });

    gsap.to("#box3", {
      scrollTrigger: {
        trigger: ".section",
        start: "top+=800 top",
        end: "top+=1000 top",
        scrub: true,
      },
      opacity: 1,
    });

    gsap.to("#box4", {
      scrollTrigger: {
        trigger: ".section",
        start: "top+=1000 top",
        end: "top+=1200 top",
        scrub: true,
      },
      opacity: 1,
    });
  }, []);

  return (
    <div className="section">
      <div className="track">
        <div className="road" id="road">
          <img src="/car.png" alt="car" className="car" id="car" />

          <div className="trail" id="trail"></div>

          <div className="value-add" id="valueText" style={{ top: "50%", transform: "translateY(-50%)" }}>
            <span className="value-letter">W</span>
            <span className="value-letter">E</span>
            <span className="value-letter">L</span>
            <span className="value-letter">C</span>
            <span className="value-letter">O</span>
            <span className="value-letter">M</span>
            <span className="value-letter">E</span>
            <span className="value-letter">&nbsp;</span>
            <span className="value-letter">I</span>
            <span className="value-letter">T</span>
            <span className="value-letter">Z</span>
            <span className="value-letter">F</span>
            <span className="value-letter">I</span>
            <span className="value-letter">Z</span>
            <span className="value-letter">Z</span>
          </div>
        </div>

        <div className="text-box" id="box1" style={{ top: "5%", right: "30%" }}>
          <span className="num-box">58%</span>
          Increase in pick up point use
        </div>

        <div
          className="text-box"
          id="box2"
          style={{ bottom: "5%", right: "35%" }}
        >
          <span className="num-box">23%</span>
          Decreased in customer phone calls
        </div>

        <div className="text-box" id="box3" style={{ top: "5%", right: "10%" }}>
          <span className="num-box">27%</span>
          Increase in pick up point use
        </div>

        <div
          className="text-box"
          id="box4"
          style={{ bottom: "5%", right: "12.5%" }}
        >
          <span className="num-box">40%</span>
          Decreased in customer phone calls
        </div>
      </div>
    </div>
  );
}