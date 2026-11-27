import {useState} from "react";
import {sculptureList} from "./data.js";

export default function Add() {
    const [sculptures, setSculptures] = useState(sculptureList);
    const [sculpt, setSculpt] = useState({
        name: "",
        artist: "",
        year: "",
        url: "",
        alt: "",
        description: "",
    });
    function handleNew(e){
        setSculpt({
            ...sculpt,
            [e.target.name] : e.target.value,            
        });
    }
    function handleSubmit(e) {
        e.preventDefault();

        setSculptures([
            ...sculptures,
            sculpt,
        ]);
        setSculpt({
            name: "",
            artist: "",
            description: "",
            year: "",
            url: "",
            alt: ""
        });
      }
    return(
        <>
    <h1>Add New Sculpture</h1><br/>
    <h2>Create new sculpture:</h2>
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
        <p><button type="submit"> Add sculpture </button></p>
        <p><b>{sculpt.name}</b> by <b>{sculpt.artist}</b> in (<b>{sculpt.year}</b>) img_url: <b>{sculpt.url}</b> and alt <b>{sculpt.alt}</b>, description <b>{sculpt.description}</b></p>
        </form>
         <ul>
            {sculptures.map((scul, index) => (
          <li key={index}>
              {scul.name} by {scul.artist} ({scul.year}){" "}
            </li>
            ))}
          </ul>                 
        </>
    );
}