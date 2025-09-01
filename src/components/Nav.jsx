
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { useContext, useEffect } from "react";
import { dataContext } from "../context/Usercontext";
import { food_items } from "../food";
import { useSelector } from "react-redux";


function Nav(){
  let {input , setInput ,cate ,setCate ,showcard ,setShowcard }= useContext(dataContext);
  useEffect(()=>{
    let newlist=food_items.filter((item)=>item.food_name.toLowerCase().includes(input.toLowerCase()));
    setCate(newlist);
  },[input])

     let items= useSelector(state=>state.cart);

    return(
      <div className=" w-full h-[100px] flex justify-between items-center px-5 md:px-8">
        <div className="w-14 h-14  bg-slate-200 flex  justify-center items-center rounded-md shadow-md cursor-pointer">
            <MdFastfood className="w-8 h-8 text-green-500 " />
        </div>
        <form className="w-[45%] h-[45px] flex  items-center bg-white rounded-2xl px-5 gap-5 shadow-md md:w-[65%] " onSubmit={(e)=>e.preventDefault()}>
            <IoSearch className="w-5 h-5 text-green-500 " />
            <input type="text" placeholder=" Search something..." className="outline-none w-[100%] text-sm md:text-lg" onChange={(e)=>setInput(e.target.value)} value={input}/>
        </form>
        <div className="w-14 h-14  bg-slate-200 flex  justify-center items-center rounded-md
         shadow-md relative cursor-pointer"onClick={()=> setShowcard(true)}>
          <span className="absolute top-0 right-2 text-green-500 font-bold text-[16px]">{items.length}</span>
           <LuShoppingBag className="w-8 h-8  text-green-400 " />
        </div>
      </div>    
    )
}
export default Nav;