import React from "react";
import style from "./Footer.module.css";

function Footer() {
  return (
    <div className={style.main}>
      <div className={style.sub_div}>
        <h2>Ready to find your perfect property</h2>
        <p>Connect with our experts today.</p>
        <button>Get Started</button>
      </div>
      <div className={style.copymsg}>
        <p>© 2026 RealUser. All rights reserved.</p>
      </div>
    </div>
  );
}

export default Footer;
