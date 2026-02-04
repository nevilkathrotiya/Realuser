import { useState } from "react";
import "./App.css";
import Nav from "./component/Nav/Nav";
import Hero from "./component/HeroSection/Hero";
import Search from "./component/Search/Search"
import Cards from "./component/Cards/Cards"
import Footer from './component/footer/Footer'

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <Nav />
      
        <Hero />
        <Search/>

        <Cards />

        <Footer/>
      </div>
    </>
  );
}

export default App;
