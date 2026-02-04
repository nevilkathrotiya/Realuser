import React from "react";
import style from "./Cards.module.css";
import img1 from "./home.jpg";
import img2 from "./house.jpg";
import img3 from "./img3.jpg";

function Cards() {
  return (
    <div className={style.cards}>
      <div className={style.crd1}>
        <img src={img1} alt="" />
        <div className={style.details}>
          <p>Luxury Mention</p>
          <p className={style.location}>Location : Ahmedabad</p>
          <p>Price : ₹42 cr</p>
          <p>Status : Ready to Move</p>
        </div>
      </div>
      <div  className={style.crd1}>
        <img src={img2} alt="" />
        <div className={style.details}>
          <p>Premium Mention</p>
          <p className={style.location}>Location : Ahmedabad</p>
          <p>Price : ₹59 cr</p>
          <p>Status : Under construction</p>
        </div>
      </div>
      <div  className={style.crd1}>
        <img src={img3} alt="" />
        <div className={style.details}>
          <p>Ultra Luxury Mention</p>
          <p className={style.location}>Location : Ahmedabad</p>
          <p>Price : ₹100 cr</p>
          <p>Status : Ready possession </p>
        </div>
      </div>
    </div>
  );
}

export default Cards;
