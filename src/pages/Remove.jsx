import {useState} from "react";
import {sculptureList} from "./data.js";


export default function Remove() {
    const [sculpture, setSculpture] = useState(sculptureList);
    
    function handleDeleted (sculptureToDelete){
    setSculpture (sculpture.filter(
    scul => scul.name !== sculptureToDelete.name
    ))
    }

    return(
    <>
        <h1>Remove Sculpture</h1>
        <ul>   
         {sculpture.map(sculpt => ( 
            <li key={sculpt.name}> 
            {sculpt.name}{' by '}{sculpt.artist}{' ('}{sculpt.year}{')'} {' '}

            <button onClick={() => handleDeleted(sculpt)}> Remove </button>
            </li>        
        ))}
        </ul>
    </>

    );
}

