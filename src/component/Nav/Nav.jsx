import React from "react";
import style from "./Nav.module.css";
import img1 from "./logo1.png";

function Nav() {
  return (
    <div className={style.navbar}>
      <div className={style.logo}>
        <h2>Realuser</h2>
        {/* <img src={img1} alt="logo" className={style.img1} /> */}
      </div>

      <div className={style.menu}>
        <ul>
          <li>Buy</li>
          <li>Sell</li>
          <li>Rent</li>
          <li>leasing</li>
        </ul>
      </div>
      <div className={style.btn}>
        <button className={style.btn1}>Login</button>
        <button className={style.btn2}>Register</button>
      </div>
    </div>
  );
}

export default Nav;
