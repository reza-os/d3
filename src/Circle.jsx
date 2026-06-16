import React, { useEffect, useRef, useState } from "react";
import getdata from "./utils";
import { color, scaleLinear, select } from "d3";
 const Circle = ({ width, height }) => {
  const svgref = useRef();

  let color = ['#2176ae' , '#21ae28','#ae21a9','#ae3d21','#f9f918','#b050ff','#95c4e7'];

  const [data, setdata] = useState(getdata);

  const hndlclick = ()=>{
    setdata(getdata());
  }

  useEffect(() => {
    const maxradius = 40;
    const xscale = scaleLinear().domain([0, 1]).range([0, width]);
    const yscale = scaleLinear().domain([0, 1]).range([0, height]);
    const rscale = scaleLinear().domain([0, 1]).range([0, maxradius]);

    select(svgref.current)
      .selectAll("circle")
      .data(data)
      .transition()
      .duration(500)
      .attr("cx", (d) => xscale(d.x))
      .attr("cy", (d) =>height - yscale(d.y))
      .attr("r", (d) => rscale(d.r))
      .attr("fill", (d) => color[d.color])
  }, [data,width,height]);

  return (
    <>
      <svg ref={svgref} viewBox={`0 0 ${width} ${height}`}>
        {data.map((d) => ( <circle></circle> ))}
      </svg>
      <button onClick={()=>hndlclick()}>refresh</button>
    </>
  );
};


export default Circle