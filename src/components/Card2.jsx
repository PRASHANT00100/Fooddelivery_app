import React from "react";
import { RiDeleteBin5Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { DecrementQty, IncrementQty, RemoveItem } from "../redux/Cardslice";
import { toast } from "react-toastify";

function Card2({name,id,price,image,qty}){
    let dispatch= useDispatch();

    return(
        <div className="w-full h-32 p-2 shadow-lg rounded-lg flex justify-between">
        <div className="w-[60%] h-full flex gap-5 ">
            <div className="w-[60%] h-full overflow-hidden ">
              <img src={image} alt="image"  className="object-cover rounded-lg"/>
            </div>
            <div className="w-[40%] h-full flex gap-3 flex-col">
                <div className=" text-lg text-gray-600 font-semibold">
                   {name}
                </div>
                <div className=" w-[110px] h-[50px] bg-slate-600 flex
                    shadow-lg rounded-xl overflow-hidden font-semibold border-2
                      text-xl border-green-400 ">
                  <button className="w-[30%] h-full bg-white text-green-500 
                      flex justify-center items-center hover:bg-gray-200 " 
                      onClick={()=>qty>=2?dispatch(DecrementQty(id)):qty}>-</button>
                  <span className="w-[40%] h-full bg-slate-200  text-green-500
                      flex justify-center items-center hover:bg-gray-200">{qty}</span>
                  <button className="w-[30%] h-full bg-white text-green-500
                      flex justify-center items-center hover:bg-gray-200" 
                      onClick={()=>dispatch(IncrementQty(id))}>+</button>
                </div>
            </div>
        </div>
        <div className=" flex flex-col justify-start items-end gap-6">
            <span className="text-xl font-semibold text-green-400">Rs {price}/-</span>
           <RiDeleteBin5Line className="w-7 h-7 text-red-400 cursor-pointer"
                        onClick={() => {dispatch(RemoveItem(id)); toast.error("item delete") }}/>

        </div>
        </div>

    )
}

export default Card2;