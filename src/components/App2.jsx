import React, { useState } from "react";
import Circles from "./Circles";
import data from "../../public/gapminder-data.json";
import { scaleOrdinal, schemeTableau10 } from "d3";
import '../app2.css'
import Legend from "./legend";

const App2 = () => {

  const [year,setyear] = useState({x:1957})

  const [selectedContinent,setselectedContinent] = useState('');




  const width = 900;
  const height = 500;
  const margin = 60;

  const continent = [...new Set(data.map((d) => d.continent))];
  const colorScale = scaleOrdinal().domain(continent).range(schemeTableau10);

  function hndlcontinentselect(continent){

    setselectedContinent((prev)=> prev === continent? 'all' : continent)

    console.log(continent)
  }



  return (


    <>

  
        <div className="APP">
        <h1>gapminder chart</h1>
        <div className="Slider">

             <span>{year.x}</span>
        <input type="range" className="year-slider"  min={1952} max={2007} value={year.x} step={5} onChange={(e)=>setyear({x:+e.target.value})}/>

        
        </div>
      <Legend labels={continent} colorScale={colorScale} selectedContinent={selectedContinent} setcontinent={hndlcontinentselect}  />
 
 </div>
    

 

    


   


   

      <div className="chart">
        {" "}
        <Circles
          data={data}
          year={year.x}
          margin={margin}
          width={width}
          height={height}
          colorScale={colorScale}
          selectedContinent={selectedContinent}
        />
      </div>
    </>
  );
};

export default App2;
