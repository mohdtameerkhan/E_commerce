import { Outlet } from "react-router-dom"
import { Footer } from "../component/footer/Footer"
import { HeaderLayout } from "./HeaderLayout"


export const MainLayout = ()=>
{

    return(
        <>
        <HeaderLayout/>
          <Outlet/>
         <Footer/>
        </>
    )
}