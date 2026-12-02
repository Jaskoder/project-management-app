import { create } from "zustand"

type GlobalStore = {
    title: string
    description : string
    updateTitle: (title: string) => void
}

export const useGlobalMemberStore = create<GlobalStore>((set) => {
    return {
        title: "Members Dashboard",
        description : "Get an overall viw on your members",
        updateTitle(title) {
            set(prev => Object.assign(prev, { title }))
        },
    }
})