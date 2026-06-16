import { useRef, useState } from "react";
import "./index.css";
import Chart from "./chart";
import sunshine from "../public/sunshine.json";
import Select from "react-select";
import Circles from "./Circle";
import getdata from "./utils";

function App() {

  const width = 960;
  const height = 500;

  const margin = 20;

  const option = [
    { value: "JUN", label: "jun" },
    { value: "FEB", label: "feb" },
    { value: "OCT", label: "oct" },
  ];

  const [month, setmonth] = useState(option[0]);

  const data = sunshine
    .map((sun) => {
      return { city: sun.CITY, sunshine: sun[month.value] };
    })
    .sort((a, b) => b.sunshine - a.sunshine)
    .slice(0, 20);

  console.log(data);
  return (
    <>
      <div className="app">
        <div className="container">
          <div className="con"  style={{display:'flex' , marginBottom:'20px', flexDirection:'row', alignItems:'center', justifyContent:"space-between"} }>
            {" "}
            <header style={{fontSize:'23px',fontWeight:'bold' , fontStyle:'italic' ,marginLeft:'40px' }}>sunshine data</header>{" "}
            <Select
              defaultValue={month.label}
              onChange={(value) => setmonth(value)}
              options={option}
            />
          </div>
          <Chart
            margin={margin}
            data={data}
            width={width}
            height={height}
          />{" "}
        </div>
      </div>
    </>
  );

  // return(
  //   <div className="App">
  //     <div className="container"><Circles width={width} height={height} /></div>

  //   </div>
  // )
}

export default App;
