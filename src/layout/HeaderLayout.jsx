import { MainNav } from "../component/Header/MainNav"
import { Nav } from "../component/Header/Nav"
import { NavList } from "../component/Header/NavList"

export const HeaderLayout = ()=>
{
    return(
        <>
        <MainNav/>
        <Nav/>
        <NavList/>
        </>
    )
}