import { create } from "zustand";

type SidebarStore = {
    open: boolean
    toogle: Function
}

export const sidebarStore = create((set): SidebarStore => {
    return {
        open: true,
        toogle: () => {
            set(prev => ({ ...prev, ["open"]: !prev.open }))
        }
    }
})