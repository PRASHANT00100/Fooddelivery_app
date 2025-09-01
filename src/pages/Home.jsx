import React, { useContext, useState } from "react";
import Nav from "../components/Nav";
import Categories from "../Category";
import Card from "../components/Card";
import { food_items } from "../food.js";
import { dataContext } from "../context/Usercontext.jsx";
import { RxCross1 } from "react-icons/rx";
import Card2 from "../components/Card2.jsx";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function Home() {
   let { cate, setCate, input, setShowcard, showcard } = useContext(dataContext)

   function Itemfilter(category) {
      if (category === "All") {
         setCate(food_items);
      } else {
         let newlist = food_items.filter(
            (item) => item.food_category.toLowerCase() === category.toLowerCase());
         setCate(newlist);
      }
   }
   let items=useSelector(state=>state.cart);

   let Subtotal=items.reduce((total,item)=>total+ (item.qty * item.price),0);
   let DeliveryFee =20;
   let Taxes=Subtotal*0.5/100
   let Total=Math.floor(Subtotal+Taxes+DeliveryFee);
   
   return (

      <div className="bg-slate-300 w-full min-h-screen">
         <Nav />
         {!input ?
            <div className="flex  flex-wrap justify-center items-center gap-5 w-full">
               {Categories.map((item) => {
                  return <div className="w-[115px] h-[110px] bg-white p-5 flex flex-col 
            items-start justify-start gap-5  rounded-3xl font-semibold 
            text-md shadow-lg hover:bg-green-100  cursor-pointer transition-all duration-200"
                     onClick={() => Itemfilter(item.name)}>
                     {item.icon}
                     {item.name}
                  </div>
               })}</div> : null
         }
         <div className=" w-full flex justify-evenly items-center px-5 pt-8 pd-8 gap-5 flex-wrap">
            {cate.length >= 1? cate.map((item) => (
               <Card name={item.food_name} id={item.id}
                  image={item.food_image} price={item.price}
                  type={item.food_type} />
            )):
              <div className="text-2xl font-semibold text-green-500">
               No Dish Found
               </div>}
         </div>
        <div className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl
             p-6 flex flex-col items-center overflow-auto
           transition-all duration-500 ${showcard?"translate-x-0":"translate-x-full"}`}>
            <header className="w-[100%] flex  justify-between items-center ">
               <span className="font-semibold text-green-400 text-lg " >
                  order items
               </span>
               <RxCross1 className="font-semibold text-green-400 text-lg 
               cursor-pointer hover:text-gray-600" onClick={()=>setShowcard(false)}/>
            </header>

            {items.length > 0 ?<><div className="w-full flex flex-col mt-5 gap-3">
               {items.map((item)=>(
                     <Card2 name={item.name} 
                     id={item.id} image={item.image} 
                     price={item.price} qty={item.qty} />
                  ))}
            </div>
            <div className="w-full border-t-2 border-b-2 border-gray-500 mt-7 flex flex-col gap-2 p-8">
              <div className="w-full flex justify-between items-center">
               <span className="text-lg font-semibold text-gray-600">Subtotal</span>
               <span className="text-green-500 font-semibold text-lg">Rs {Subtotal}/-</span>
              </div>
              <div className="w-full flex justify-between items-center">
               <span className="text-lg font-semibold text-gray-600">Delivery Fee</span>
               <span className="text-green-500 font-semibold text-lg">Rs {DeliveryFee}/-</span>
              </div>
              <div className="w-full flex justify-between items-center">
               <span className="text-lg font-semibold text-gray-600">Taxes</span>
               <span className="text-green-500 font-semibold text-lg">Rs {Taxes}/-</span>
              </div>
             </div>
              <div className="w-full flex justify-between items-center p-8 ">
               <span className="text-2xl font-semibold text-gray-600">Total</span>
               <span className="text-green-500 font-semibold text-2xl">Rs {Total}/-</span>
               </div>
               <button className="w-10/12 p-3 rounded-lg bg-green-500 text-white
                hover:bg-green-400 transition-all "
                onClick={()=>{toast.success("Order place")}}>Place Order</button>
            </>:
            <div className="font-semibold w-full text-gray-600 
            flex justify-center items-center text-2xl pt-6">
               Empty Card
            </div>
            }
                      
         </div>
      </div>

   )
}
export default Home;