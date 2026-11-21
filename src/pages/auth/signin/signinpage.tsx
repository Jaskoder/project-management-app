import Joi from "joi";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { Mail, Lock } from "lucide-react";
import { supabase } from "../../../supabase/supabase"; // adjust to your Supabase client path

import GenericForm, { getDefaultValues, type FormFields } from "../../../components/form";
import GradientContainer from "../../../components/uis/gradientbg";
import Button from "../../../components/uis/button";
import { AuthHeader } from "../../components";

type SignInForm = {
    email: string;
    password: string;
};

// No min length on password here: that rule belongs to the sign-up form.
const schema = Joi.object<SignInForm>({
    email: Joi.string()
        .trim()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
            "string.empty": "Enter your email address",
            "string.email": "Enter a valid email address",
        }),
    password: Joi.string().required().messages({
        "string.empty": "Enter your password",
    }),
});

const fields: FormFields = [
    {
        name: "email",
        type: "email",
        label: "Email",
        placeholder: "you@example.com",
        icon: Mail,
        autoComplete: "email",
    },
    {
        name: "password",
        type: "password",
        label: "Password",
        placeholder: "Your password",
        icon: Lock,
        autoComplete: "current-password",
    },
];

export default function SignIn() {
    const form = useForm<SignInForm>({
        resolver: joiResolver(schema),
        defaultValues: getDefaultValues(fields),
    });

    const { isSubmitting, errors } = form.formState;

    // Only called when Joi validation passes
    const onSubmit = async ({ email, password }: SignInForm) => {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        // Server-side failure: shown above the buttons, cleared on next submit
        if (error) form.setError("root", { message: error.message });
    };

    return (
        <div className="mx-auto min-h-screen w-full max-w-7xl border-x border-line">
            <GradientContainer className="w-full">
                <div className="relative z-10">
                    <AuthHeader title="Sign In" descripion="Sign in to access full features" />
                </div>
                <div className="max-w-sm bg-surface-lowest p-4 rounded-2xl mx-auto relative z-10 mt-10">
                    <GenericForm form={form} fields={fields} onSubmit={onSubmit}>
                        {errors.root && (
                            <p role="alert" className="text-sm text-error">
                                {errors.root.message}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="h-11 w-full rounded-xl bg-primary text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                        >
                            {isSubmitting ? "Signing in..." : "Sign in"}
                        </button>

                        <p className="text-center text-xs text-muted">
                            Don't have an account yet?
                        </p>

                        {/* type="button" so it never submits the form */}
                        <button
                            type="button"
                            onClick={() => {
                                // TODO: go to the sign-up page
                            }}
                            className="h-11 w-full rounded-xl border border-line bg-surface text-sm font-medium text-on-background transition-colors hover:bg-surface-lowest"
                        >
                            Create an account
                        </button>
                    </GenericForm>
                </div>
            </GradientContainer>
        </div>
    );
}