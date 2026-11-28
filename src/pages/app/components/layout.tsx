import { Outlet } from "react-router-dom"
import Sidebar from "./sidebar"

export default function AppLayout() {

    return (
        <div className="flex relative">
    
            <Sidebar/>
            <div className="content flex-1 px-4">
                <Outlet/>
            </div>
        </div>
    )
}