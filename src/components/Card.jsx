import { GiChickenOven } from "react-icons/gi";
import { LuLeafyGreen } from "react-icons/lu";
import {useDispatch, useSelector}  from "react-redux"
import { AddItem } from "../redux/Cardslice";
import { toast } from "react-toastify";

function Card({name,id,image,type,price}){
     
     let dispatch =useDispatch()
    
    return(
        <div className=" w-[280px] h-[365px] bg-white p-3 rounded-lg flex flex-col gap-2 shadow-lg hover:border-2 border-green-400 ">
            <div className=" w-full h-60 overflow-hidden rounded-lg"  >
                 <img src={image} alt="image" className=" object-cover" />
            </div>
            <div className=" text-2xl font-semibold">
              {name }
            </div>
            <div className="w-full flex justify-between items-center">
                <div className="text-lg font-bold text-green-500">Rs {price}/-</div>
                <div className="  text-green-500 flex justify-center items-center
                 gap-2 text-lg font-semibold">{type!="veg"?<GiChickenOven/> : <LuLeafyGreen /> } <span> {type} </span></div>              
            </div>
            <button className="w-full p-3 rounded-lg bg-green-500 text-white hover:bg-green-400 transition-all  "
                onClick={()=>{dispatch(AddItem({id:id, name:name, price:price, image:image, qty:1})); toast.success("item added")}}
              >Add to dish</button>
        </div>
 
    )
}

export default Card;
  
