
// import { LoginForm } from "../component/auth/LoginForm"
//import { EmptyCart } from "../component/cart/EmptyCart"


//import { EmptyWishlist } from "../component/wishlist/EmptyWishList"
import { Suggestion } from "../component/Suggested/Suggestion"
import { HeroLayout } from "../layout/HeroLayout"
import { ProductsLayout } from "../layout/ProductsLayout"



export const Home = ()=>
{
    return(
           <>
           
           <HeroLayout/>
           <ProductsLayout/>
           <Suggestion/>
           </>
    )
}