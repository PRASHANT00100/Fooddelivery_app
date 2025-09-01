import React, { useState } from "react";
import { createContext } from "react";
import { food_items } from "../food";
export const  dataContext =createContext();


const Usercontext = ({children})=>{
     let [input , setInput]= useState("");
      let [cate, setCate] = useState(food_items);
      let[showcard , setShowcard]=useState(false);

let data={
 input,
 setInput,
 cate,
 setCate,
 showcard,
 setShowcard
}
    return(
        <div>
            <dataContext.Provider value={data}>
         {children}
         </dataContext.Provider>
        </div>
    )
}

export default Usercontext;