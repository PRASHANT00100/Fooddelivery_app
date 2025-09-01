import { createSlice } from "@reduxjs/toolkit";


const Cartslice=createSlice({
    name:"cart",
    initialState:[],
    reducers : {
        AddItem:(state,action)=>{
            let ExistItem = state.find((item)=>item.id===action.payload.id);
            if(ExistItem){
                return  state.map((item)=>item.id===action.payload.id?{...item,qty:item.qty+1}:item)
            }else{
            state.push(action.payload)
            }
        },
        RemoveItem:(state,action)=>{
          return  state.filter((item)=> item.id!== action.payload)
        },
        IncrementQty:(state , action)=>{
           return state.map((item)=>item.id===action.payload?{...item,qty:item.qty+1}:item)
        },
        DecrementQty:(state , action)=>{
           return state.map((item)=>item.id===action.payload?{...item,qty:item.qty-1}:item)
        }
    }
})

 export const {AddItem , RemoveItem , IncrementQty, DecrementQty } = Cartslice.actions;
 export default Cartslice.reducer