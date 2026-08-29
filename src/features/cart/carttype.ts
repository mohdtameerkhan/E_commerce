export interface CartItems {
    id:number,
    name:string,
    image:string,
    quantity:number,
    price:number
}


export interface CartState {
    items : CartItems[]
}