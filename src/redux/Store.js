import {configureStore} from "@reduxjs/toolkit";
import Cartslice from "./Cardslice"
export const Store=configureStore({
    reducer:{
        cart:Cartslice,
    }
})