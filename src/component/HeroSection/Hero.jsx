import React from "react";
import style from "../HeroSection/Hero.module.css";
import heroImg from "./hero.webp";

function Hero() {
  return (
    <div className={style.main}>
      <div className={style.details}>
        <p className={style.heropara}>
          Find your Dream <span className={style.span}>Home</span>
        </p>
        <p className={style.sub_details}>
          {" "}
          Buy, sell & rent premium properties with trusted agents . . .{" "}
        </p>
       <span> <button className={style.btn}>Explore property</button>
        <button className={style.btn}>Contact us </button></span>
      </div>
      <div className={style.img}>
        <img src={heroImg} alt="property" />
      </div>
    </div>
  );
}

export default Hero;
