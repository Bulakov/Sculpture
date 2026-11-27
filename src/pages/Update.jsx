import {useState} from "react";
import {sculptureList} from "./data.js";


export default function Update() {
    const [sculpture, setSculpture] = useState(sculptureList);
    const [currentView, setCurrentView] = useState("A");
    const [index, setIndex] = useState();
    /*const [ind, setInd] = useState(0); 
    
    setSculpture(
    sculpture.map(sc =>
                    ({...sc,
    ind: {ind},
    setInd(ind) => {ind+1})})))*/
    return(
    <>
        <h1>Update Sculpture</h1>
        {currentView ==="A"?(
            <Viewlist
                data = {sculpture}
                setDataIndex= {setIndex}
                setCurrentView= {setCurrentView}
            />):
        (
             <ViewUpdating
                dataIndex = {index}
                data = {sculpture}
                setData= {setSculpture}
                setCurrentView= {setCurrentView}
            />
        )    
        }
    </>
    );
}

function Viewlist ({data, setDataIndex, setCurrentView}){
    
    

    function handleUpdated (id){
        setDataIndex(id)
        setCurrentView("B");
    }
return(
        <ul>   
         {data.map((sculpt, id) => ( 
            <li key={id}> 
            {sculpt.name}{' by '}{sculpt.artist}{' ('}{sculpt.year}{')'} {' '}

            <button onClick={() => handleUpdated(id)}> Update </button>
            </li>        
        ))}
        </ul>
        
    )
}

function ViewUpdating ({dataIndex, data, setData, setCurrentView}){
    
    const selectedSculpture = data.find(
        (s, id) => id === dataIndex
    );

    const [sculpt, setSculpt] = useState(() =>({
        ...selectedSculpture}));
    
    function handleSubmit(e) {
        e.preventDefault();

            setData(current => 
                data.map((s,id) => 
                    id === dataIndex ? sculpt : s
        )
    );
        setCurrentView("A");
     }
    function handleNew(e){
        setSculpt({
            ...sculpt,
            [e.target.name] : e.target.value,            
        });
    }
    return (
       <form onSubmit={handleSubmit}>
        <label>
            Name:  
        <input 
            name= "name"
            value={sculpt.name}
            onChange= {handleNew}
        />
        </label>
        <label>
            Artist:  
        <input
            name= "artist"
            value={sculpt.artist}
            onChange= {handleNew}
        />
        </label>
        <label>
            Description:  

        <input
            name= "description"
            value={sculpt.description}
            onChange= {handleNew}
        />
        </label>
        <p><label>
            Year:  

        <input
            name= "year"
            value={sculpt.year}
            onChange= {handleNew}
        />
        </label>
        <label>
            URL:  

        <input
            name= "url"
            value={sculpt.url}
            onChange= {handleNew}
        />
        </label>
        <label>
            Alt:  

        <input
            name= "alt"
            value={sculpt.alt}
            onChange= {handleNew}
        />
        </label></p>
        <p><button type="submit"> Update sculpture </button></p>
        </form>
    );
}
