// import * as d3 from "d3";

// d3.json("/data.json").then((json) => {

//   const data = json.line1;
//   const data2 = json.line2;

//   const width = 900;
//   const height = 500;
//   const margin = 50;

//   const svg = d3.select("svg");

//   const xScale = d3.scaleLinear()
//     .domain([0, d3.max(data, d => d.x)])
//     .range([margin, width - margin]);

//   const yScale = d3.scaleLinear()
//     .domain([
//       d3.min([...data, ...data2], d => d.y) - 10,
//       d3.max([...data, ...data2], d => d.y) + 10
//     ])
//     .range([height - margin, margin]);

//   svg.append("g")
//     .attr("transform", `translate(0, ${height - margin})`)
//     .call(d3.axisBottom(xScale));

//   svg.append("g")
//     .attr("transform", `translate(${margin},0)`)
//     .call(d3.axisLeft(yScale));

//   const line = d3.line()
//     .x(d => xScale(d.x))
//     .y(d => yScale(d.y));

//   const path1 = svg.append("path")
//     .datum(data)
//     .attr("class", "line1")
//     .attr("d", line);

//   const path2 = svg.append("path")
//     .datum(data2)
//     .attr("class", "line2")
//     .attr("d", line);

//   function animateLine(path) {
//     const length = path.node().getTotalLength();

//     path
//       .attr("stroke-dasharray", length)
//       .attr("stroke-dashoffset", length)
//       .transition()
//       .duration(3000)
//       .ease(d3.easeLinear)
//       .attr("stroke-dashoffset", 0);
//   }

//   animateLine(path1);
//   animateLine(path2);

// });