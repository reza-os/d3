import {
  axisBottom,
  axisLeft,
  chord,
  color,
  extent,
  mean,
  scaleLinear,
  scaleLog,
  scaleOrdinal,
  scaleSqrt,
  schemeTableau10,
} from "d3";
import { select } from "d3";
import React from "react";
import Select from "react-select/base";

const Drawchart = (data, chartdata, SVG, width, height, margin, colorScale,selectedContinent) => {
  const maxradius = 40;

  const xscale = scaleLog()
    .domain(extent(data, (d) => d.gdp_cap))
    .range([margin, width - margin]);

  const yscale = scaleLinear()
    .domain(extent(data, (d) => d.life_exp))
    .range([height - margin, margin]);

  const rscale = scaleSqrt()
    .domain(extent(data, (d) => d.population))
    .range([1, maxradius]);


    function colorPoint(continent){

      return selectedContinent === continent || selectedContinent === 'all' 

    }

    console.log(colorPoint('Asia'))


    const tooltip = select("body")
  .selectAll(".tooltip")
  .data([null])
  .join("div")
  .attr("class", "tooltip")
  .style("position", "absolute")
  .style("background", "rgba(0, 0, 0, 0.75)")
  .style("color", "#fff")
  .style("padding", "6px 10px")
  .style("border-radius", "6px")
  .style("font-size", "13px")
  .style("pointer-events", "none")
  .style("opacity", 0);




  const circles = SVG.selectAll("circle")
    .data(chartdata, (d) => d.country)
    .join(
      (enter) =>
        enter
          .append("circle")
          .attr("cx", (d) => xscale(d.gdp_cap))
          .attr("cy", (d) => yscale(d.life_exp))
          .style("fill", (d) => colorScale(d.continent))
          .call((enter) =>
            enter
              .transition()
              .duration(500)
              .attr("r", (d) => rscale(d.population)),
          ),

      (update) =>
        update
          .transition()
          .duration(1000)
          .attr("cx", (d) => xscale(d.gdp_cap))
          .attr("cy", (d) => yscale(d.life_exp))
          .attr("r", (d) => rscale(d.population))
          .style("fill", (d)=>colorPoint(d.continent) ? colorScale(d.continent) : "lightgray")
          .attr('opacity' , (d)=> (colorPoint(d.continent) ? 1 : 0.3)),

      (exit) => exit.transition().duration(500).attr("r", 0).remove(),
    );


    circles
  .on("mouseenter", function (event, d) {
    select(this)
      .attr("stroke", "#000")
      .attr("stroke-width", 1.5);

    tooltip
      .style("opacity", 1)
      .html(d.country);
  })
  .on("mousemove", function (event) {
    tooltip
      .style("left", `${event.pageX + 12}px`)
      .style("top", `${event.pageY - 28}px`);
  })
  .on("mouseleave", function () {
    select(this)
      .attr("stroke", null)
      .attr("stroke-width", null);

    tooltip.style("opacity", 0);
  });

  SVG.append("g")
    .call(axisLeft(yscale).ticks(5))
    .attr("transform", `translate(${margin} , 0)`)
    .call((g) => g.select(".domain").remove());

  SVG.append("g")
    .call(axisBottom(xscale).ticks(20))
    .attr("transform", `translate(0,${height - margin})`);

  SVG.select(".gdp")
    .attr("y1", 0)
    .attr("y2", height - margin)
    .attr(
      "x1",
      mean(data, (d) => xscale(d.gdp_cap)),
    )
    .attr(
      "x2",
      mean(data, (d) => xscale(d.gdp_cap)),
    );


    SVG.select('.lifex').attr('x1' , margin).attr('x2' , width - margin).attr('y1' , mean(data,d=>yscale(d.life_exp))).attr('y2' , mean(data,d=>yscale(d.life_exp)))
};

export default Drawchart;
