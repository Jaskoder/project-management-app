import { Outlet } from "react-router-dom"
import Sidebar from "./sidebar"

export default function AppLayout() {
    return (
        <div className="flex">
            <Sidebar/>
            <div className="content flex-1">
                <Outlet/>
            </div>
        </div>
    )
}