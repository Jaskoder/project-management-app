import { useAuth } from "@/hooks/auth.hook";
import { useProfileStore } from "../store/profile.store";
import { useEffect, useState } from "react";

export const useProfile = () => {
    const { view, goto } = useProfileStore();
    const { profile, loading, userId } = useAuth();

    return {
        navigation: {
            view,
            goto
        },

        profile,
        authState: {
            loading,
            userId
        }
    };
};
