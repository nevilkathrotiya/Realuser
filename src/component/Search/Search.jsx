import React from "react";
import style from "./Search.module.css";

function Search() {
  return (
    <div className={style.search}>
      <input type="text" placeholder="location . . . "/>
      <input type="text" placeholder="Type of Property . . ."/>
      <input type="text" placeholder="budget . . ."/>
      <button>search</button>
    </div>
  );
}

export default Search;
