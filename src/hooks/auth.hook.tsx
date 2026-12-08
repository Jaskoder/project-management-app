import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { supabase } from "@supabasedir/supabase";
import type { User } from "@supabase/supabase-js";


export type UserProfile = {
    id: string
    email: string,
    user_name: string
    first_name: string
    last_name: string
    photo_url: string | null
}

type AuthContextType = {
    user: User | null
    profile: UserProfile | null
    isAuthenticated: boolean
    loading: boolean,
    userId: string,
    reloadProfile: () => void
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth doit être utilisé dans <AuthProvider>");
    return ctx;
}

export default function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
            setLoading(false);
        });


        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            setLoading(false);
        });


        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async () => {
        if (!user) {
            setProfile(null);
            return;
        }

        const { data } = await supabase
            .from("profiles")
            .select("*")
            .eq("user_id", user.id)
            .single();

        setProfile(data);
    };

    useEffect(() => {
        fetchProfile();
    }, [user]);

    const reloadProfile = useCallback(fetchProfile, [user])

    const isAuthenticated = useMemo(() => !!user, [user]);
    const userId = useMemo(() => user ? user["id"] : "", [user]);

    return (
        <AuthContext.Provider value={{ user, profile, isAuthenticated, loading, userId, reloadProfile }}>
            {children}
        </AuthContext.Provider>
    );
}