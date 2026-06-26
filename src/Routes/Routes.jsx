import { createBrowserRouter } from "react-router-dom"
import { Home } from "../pages/Home"
//import { EmptyCart } from "../component/cart/EmptyCart"
//import { EmptyWishlist } from "../component/wishlist/EmptyWishList"
import { Cart } from "../pages/cart/Cart"
import { WishList } from "../pages/wishlist/WishList"
import { Login } from "../pages/auth/Login"
import { CategoryPage } from "../pages/CategoryPage/CategoryPage"
import { ProductList } from "../pages/productpage/ProductList"

export const Routes = createBrowserRouter([
    {
     path:'/',
     element:<Home/>
    },
    {
        path:'/cartPage',
        element:<Cart/>
    },
    {
        path:'/wishlistPage',
        element:<WishList/>
    },
    {
        path:'/loginPage',
        element:<Login/>
    },
    {
        path:'/categories/:slug',
        element:<CategoryPage/>
    },
    {
        path:'/categories/:slug/:section',
        element:<ProductList/>
    }
])