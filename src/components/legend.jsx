import React from "react";
import "../legend.css"


const Legend = ({labels,colorScale,selectedContinent,setcontinent})=>{



    return(
        <div className="label-container">
            {labels.map((l,i)=> <div key={i} className="legend-row"  style={{fontWeight:`${selectedContinent === l ? 700 : 400 }`}}> 
                <div className="legend-marker" onClick={()=>setcontinent(l)} style={{backgroundColor:`${colorScale(l)}`}}></div>
                <p className="legend-label" style={{color:`${colorScale(l)}`}}>{l}</p>
            </div>)}
        </div>
    )
}

export default Legend