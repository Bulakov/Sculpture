import {createContext,useContext,useState} from "react";
import {sculptureList} from "./pages/data.js";


 const MyContext = createContext();

export function SculptureProvider({ sculptures }) {
    const [sculpture, setSculpture] = useState('sculptureList');

    return (
        <MyContext.Provider value = {{sculpture,setSculpture}}>
        {children}
        </MyContext.Provider>
    );
}
export fuction useSculpture(){
    return useContext(MyContext);
}