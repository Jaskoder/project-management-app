import { Outlet } from "react-router-dom"
import MembersDashboard from "./features/dahboard.feature"

export default function MembersScreen() {
    return (
        <div>
           <Outlet/>
        </div>
    )
}