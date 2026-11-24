import { create } from "zustand";
import { View } from "../config/profile.config";



type ProfileStore = {
    view: View;
    goto: (view: View) => void;
};

export const useProfileStore = create<ProfileStore>((set) => {
    return {
        view: null,
        goto(view: View) {
            set((prev) => ({ ...prev, ["view"]: view }));
        },
    };
});
