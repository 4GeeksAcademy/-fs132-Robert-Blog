import { Outlet } from "react-router-dom/dist"
import ScrollToTop from "../components/ScrollToTop"
import { Navbar } from "../components/Navbar"
import { useEffect } from "react"
import useGlobalReducer from "../hooks/useGlobalReducer"
import { loadData } from "../api/dragonball.api"


// Base component that maintains the navbar and footer throughout the page and the scroll to top functionality.
export const Layout = () => {
    const { store, dispatch } = useGlobalReducer();

    useEffect(() => {
        if (store.characters.length === 0) {
            loadData(dispatch);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("store", JSON.stringify(store));
    }, [store]);

    return (
        <ScrollToTop>
            <Navbar />
            <main className="container mx-auto px-4 py-6">
                <Outlet />
            </main>
        </ScrollToTop>
    )
}