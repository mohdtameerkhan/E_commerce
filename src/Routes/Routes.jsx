import { createBrowserRouter } from "react-router-dom"

//import { EmptyCart } from "../component/cart/EmptyCart"
//import { EmptyWishlist } from "../component/wishlist/EmptyWishList"
import { Cart } from "../pages/cart/Cart"
import { WishList } from "../pages/wishlist/WishList"
import { Login } from "../pages/auth/Login"
import { CategoryPage } from "../pages/CategoryPage/CategoryPage"
import { ProductList } from "../pages/productpage/ProductList"
import { ProductDetailsPage } from "../pages/productpage/ProductDetailsPage"


import { UserProfile } from "../pages/auth/UserProfile"
import { Home } from "../pages/Home"
import { MainLayout } from "../layout/MainLayout"
import { ProtectedLayout } from "../layout/ProtectedLayout"




export const Routes = createBrowserRouter([
    {
     path:'/',
     element:<MainLayout/>,
     children : [
    {
            index:true,
            element:<Home/>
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
    },
    {
        path:'/product/:id',
        element:<ProductDetailsPage/>
    },
    {
        path:'/cartPage',
        element:<Cart/>
    },
    {
        element: <ProtectedLayout/>,
        children:[
            {
            path:'/wishlistPage',
            element:<WishList/>
            },
            {
                path:'/userProfile',
                element:<UserProfile/>
            }
        
                ]
    },
    
    ]},

])