import { createSlice } from "@reduxjs/toolkit";
import { CartItems, CartState } from "./carttype";
import { PayloadAction } from "@reduxjs/toolkit";

 const initialState : CartState = { items : []}

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    
   
    reducers : {
        addToCart : (state,action :PayloadAction<CartItems>)=>

            {
            const existing = state.items.find((item)=> item.id === action.payload.id)
            if(existing)
            {
            existing.quantity += 1;
            }
            else
            {
              state.items.push({...action.payload, quantity: 1})
            }
        }
    }
})


export default cartSlice.reducer;
export const { addToCart } = cartSlice.actions;