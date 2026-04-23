import { Outlet } from "react-router-dom/dist"
import ScrollToTop from "../components/ScrollToTop"
import { Navbar } from "../components/Navbar"
import { useEffect } from "react"
import useGlobalReducer from "../hooks/useGlobalReducer"
import { loadData } from "../api/rickAndMorty.api"


// Base component that maintains the navbar and footer throughout the page and the scroll to top functionality.
export const Layout = () => {
    const {dispatch} = useGlobalReducer();
    useEffect (() =>{
        loadData(dispatch)
    },[]);
    return (
        <ScrollToTop>
            <Navbar />
            <main className="container mx-auto px-4 py-6">
                <Outlet />
            </main>
        </ScrollToTop>
    )
}