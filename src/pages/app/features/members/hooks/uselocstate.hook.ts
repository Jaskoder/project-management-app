import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export const useLocationState = () => {
    const [isAddBoxActive, setIsAddBoxActive] = useState(false);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (searchParams.has("create")) {
            setIsAddBoxActive(true)
        } else {
            setIsAddBoxActive(false);
        }
    }, [searchParams]);

    const activate = () => {
        if (!searchParams.has("create")) {
            navigate("?create", {
                replace : true
            })
        }
    }

    const hide = () => {
        if(searchParams.has("create")) {
            navigate("", {
                replace : true,
            })
        }
    }


    return {
        isAddBoxActive,
        setIsAddBoxActive,
        activate,
        hide
    }
}