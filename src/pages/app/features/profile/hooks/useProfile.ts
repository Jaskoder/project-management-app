import { useAuth } from "@/hooks/auth";
import { useProfileStore } from "../store/profile.store";
import { useEffect, useState } from "react";

export const useProfile = () => {
    const { view, goto } = useProfileStore();
    const { profile: { photo_url, first_name, last_name, user_name } } = useAuth();
    const [file, setFile] = useState(null);

    useEffect(() => { }, [photo_url])

    return {
        view,
        goto,
        photo_url,
        first_name,
        last_name,
        user_name
    };
};
