import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { UseFormReturn } from "react-hook-form";
import { supabase } from "../../../supabase/supabase";
import type { SignupForm } from "../schema/signup.schema";
import type { SignInForm } from "../schema/signin.schema";
import { AuthError } from "@supabase/supabase-js";

export function useSignUp(form: UseFormReturn<SignupForm>) {
    const navigate = useNavigate();
    const [confirmationSent, setConfirmationSent] = useState(false);

    const onSubmit = async ({
        email,
        password,
        firstName,
        lastName,
        userName,
    }: SignupForm) => {
        // One request: the profile row is created by the database trigger
        // (handle_new_user.sql) from these metadata, so there is no second
        // call that could fail after the auth user already exists.
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    first_name: firstName,
                    last_name: lastName,
                    user_name: userName,
                },
            },
        });

        if (error) {
            form.setError("root", { message: error.message });
            return;
        }

        // With email confirmation enabled in Supabase there is no session yet
        if (!data.session) {
            setConfirmationSent(true);
            return;
        }

        navigate("/app");
    };

    return { onSubmit, confirmationSent, navigate };
}

export function useSignIn(form: UseFormReturn<SignInForm | SignInForm>) {
    const navigate = useNavigate();
    const { isSubmitting, errors } = form.formState;
    const onSubmit = async ({
        email,
        password
    }: SignInForm) => {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            form.setError("root", { message: error.message })
        };

        navigate("/app");
    }
    return { onSubmit, isSubmitting, errors, navigate }
}