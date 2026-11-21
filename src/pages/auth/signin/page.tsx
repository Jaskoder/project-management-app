import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";

import GenericForm, { getDefaultValues } from "@components/form";
import GradientContainer from "@uis/gradientbg";
import AuthHeader from "@pages/auth/components/authheader";
import { signinFields } from "../config/signin.config";
import { schema, SignInForm } from "../schema/signin.schema";
import { useSignIn } from "../hooks/hook";
import Button from "@/components/uis/button";

export default function SignIn() {
    const form = useForm<SignInForm>({
        resolver: joiResolver(schema),
        defaultValues: getDefaultValues(signinFields),
    });

    const { navigate, isSubmitting, onSubmit, errors } = useSignIn(form)

    return (
        <div className="mx-auto min-h-screen w-full max-w-7xl border-x border-line">
            <GradientContainer className="w-full">
                <div className="relative z-10">
                    <AuthHeader title="Sign In" descripion="Sign in to access full features" />
                </div>
                <div className="max-w-sm bg-surface-lowest p-4 rounded-2xl mx-auto relative z-10 mt-10">
                    <GenericForm form={form} fields={signinFields} onSubmit={onSubmit}>
                        {errors.root && (
                            <p role="alert" className="text-sm text-error">
                                {errors.root.message}
                            </p>
                        )}

                        <Button type="submit" styleType="primary">{isSubmitting ? "Signing in..." : "Sign in"}</Button>
                        <p className="text-center text-xs text-muted">
                            Don't have an account yet?
                        </p>

                        {/* type="button" so it never submits the form */}
                        <button
                            type="button"
                            onClick={() => {
                                navigate("/auth/signup")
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