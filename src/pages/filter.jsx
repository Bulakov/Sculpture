import {useState} from "react";
import {sculptureList} from "./data.js";


export default function Filter (){
    const [sculpture, setSculpture] = useState(sculptureList);
    const [sculptureFilt, setSculptureFilt] = useState(sculptureList);
    const [year, setYear] = useState("");

    
    function Handlefilter (e){ 
        const selectedYear = e.target.value;
        setYear(selectedYear);
        if (selectedYear===""){
        setSculptureFilt(s2=>sculptureList);
        }else{
        setSculptureFilt(sculpture.filter (
            m => m.year == selectedYear  
        ))
        }
    }
    
    return(
    <>
        <h1>Filter Sculptures By Year</h1>
        <p> Year: 
            <input
            placeholder="Enter Year" 
            value={year}
            onChange = {e => Handlefilter(e)}
            />
        </p>  
        <h2>Filtered Sculptures list:</h2>
          <ul>   
         {sculptureFilt.map(sculpt => ( 
            <li key={sculpt.name}> 
            {sculpt.name}
            {' by '}
            {sculpt.artist}
            {' ('}
            {sculpt.year}
            {') '} 
            </li>        
        ))}
        </ul>
        </>
    );
}
