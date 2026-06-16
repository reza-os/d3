import React, { useEffect,useRef} from 'react'
import Drawchart from './drawchart'
import { svg } from 'd3';
import Select from 'react-select/base';
import { select } from 'd3';

const Circles = ({data,year,width,height,margin,colorScale,selectedContinent}) => {

  const chartdata = data.filter(d=>d.year === year);
  const svgRef = useRef();
  



  useEffect(()=>{
    const SVG = select(svgRef.current);
    Drawchart(data,chartdata,SVG,width,height,margin,colorScale,selectedContinent)
  },[data,chartdata,width,height,colorScale])



  return (
   <svg ref={svgRef} viewBox={`0 0 ${width} ${height}`}>
    <line className='gdp' stroke='lightgray' strokeDasharray={2,2}/>
    <line className='lifex' stroke='lightgray' strokeDasharray="2,2"/>

    <text x={width-2*margin} y={height-2*margin} fill='black' fontSize={30} fontWeight={'bold'}>{year}</text>
    <text transform={`translate(20,${margin+100})  rotate(-90)`} fill='gray' fontSize={22} fontWeight={'bold'}>life Expectancy</text>
     <text transform={`translate(${width-4*margin} , ${height})`} fill='gray' fontSize={22} fontWeight={'bold'}>  GDP per Captia
</text>
   </svg>
  )
}

export default Circles