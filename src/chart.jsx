import { scaleBand, max, scaleLinear, line } from "d3";
import React from "react";

const Chart = ({ data, width, height, margin }) => {
  const linesarray = [10, 20, 30, 40, 50];

  const xscale = scaleLinear()
    .domain([0, max(data, (d) => d.sunshine)])
    .range([0, width - margin]);

  const yscale = scaleBand()
    .domain(data.map((d) => d.city))
    .range([0, height - margin]);

  const rectange = data.map((d) => {
    return (
      <rect
        key={d.city}
        y={yscale(d.city)}
        x={margin}
        width={xscale(d.sunshine)}
        height={yscale.bandwidth()}
        fill="darkorange"
        stroke="#fff"
      ></rect>
    );
  });

  const labels = data.map((d) => {
    return (
      <text
        key={d.city}
        y={yscale(d.city) + 18}
        x={xscale(d.sunshine)}
        fontSize={12}
        fontFamily="italic"
        fontWeight={"bold"}
        textAnchor="end"
      >
        {d.city}
      </text>
    );
  });
  const lines = linesarray.map((l,i) => {
    return (
      <g key={i}>
        <line
          x1={xscale(l)}
          x2={xscale(l)}
          y1={0}
          y2={height - margin}
          strokeDasharray="2,3"
          stroke="#fff"
        ></line>
        <text
          fontSize={20}
          fontFamily="italic"
          fontWeight={"bold"}
          x={xscale(l)}
          color="black"
          y={height}
          textAnchor="middle"
        >
          {l}
        </text>
      </g>
    );
  });

  return (
    <svg viewBox={`0 0 ${width} ${height}`}>
      {rectange}
      {labels}
      {lines}
    </svg>
  );
};

export default Chart;
