import { Outlet } from "react-router-dom"
import Sidebar from "./sidebar"
import { useToastContext } from "@/hooks/toast"
import ToastContainer from "@/components/toast"

export default function AppLayout() {
    const {isVisible, toast} = useToastContext();
    console.log(isVisible)
    return (
        <div className="flex relative">
            {isVisible && (
                <ToastContainer toast={toast}></ToastContainer>
            )}
            <Sidebar/>
            <div className="content flex-1 px-4">
                <Outlet/>
            </div>
        </div>
    )
}