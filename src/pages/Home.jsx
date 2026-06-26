
// import { LoginForm } from "../component/auth/LoginForm"
//import { EmptyCart } from "../component/cart/EmptyCart"
import { Footer } from "../component/footer/Footer"
import { Suggestion } from "../component/Suggested/Suggestion"
//import { EmptyWishlist } from "../component/wishlist/EmptyWishList"
import { HeaderLayout } from "../layout/HeaderLayout"
import { HeroLayout } from "../layout/HeroLayout"
import { ProductsLayout } from "../layout/ProductsLayout"

export const Home = ()=>
{
    return(
           <>
           <HeaderLayout/>
           <HeroLayout/>
           <ProductsLayout/>
           <Suggestion/>
           <Footer/>
           </>
    )
}