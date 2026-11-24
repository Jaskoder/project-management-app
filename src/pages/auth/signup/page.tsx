import { joiResolver } from "@hookform/resolvers/joi";
import { useForm } from "react-hook-form";

import GenericForm, { getDefaultValues} from "@components/form";
import AuthHeader from "@pages/auth/components/authheader";
import Button from "@uis/button";
import AuthLayout from "../layout/layout";

import { signupSchema, type SignupForm } from "../schema/signup.schema";
import { useSignUp } from "../hooks/hook";
import { signUpFields } from "../config/signup.config";

export default function SignUpPage() {

    const form = useForm<SignupForm>({
        resolver: joiResolver(signupSchema),
        defaultValues: getDefaultValues(signUpFields),
    });
    
    const { onSubmit, confirmationSent, navigate } = useSignUp(form);
    const { errors, isSubmitting } = form.formState;

    return (
        <AuthLayout>
            <div className="relative z-10">
                <AuthHeader
                    title="Sign Up"
                    descripion="Sign up to access full features"
                />
            </div>

            <div className="relative z-10 mx-auto mt-10 max-w-md rounded-2xl bg-surface-lowest p-6">
                {confirmationSent ? (
                    <p role="status" className="text-center text-sm">
                        Account created. Check your email to confirm your
                        address, then sign in.
                    </p>
                ) : (
                    <GenericForm
                        form={form}
                        fields={signUpFields}
                        onSubmit={onSubmit}
                    >
                        {errors.root && (
                            <p role="alert" className="text-sm text-error">
                                {errors.root.message}
                            </p>
                        )}

                        <div className="flex flex-col items-center justify-center gap-1">
                            <Button
                                type="submit"
                                styleType="primary"
                                disabled={isSubmitting}
                                className="w-1/2"
                            >
                                {isSubmitting ? "Submitting..." : "Sign up"}
                            </Button>
                            <span className="text-xs">
                                Already have an account?
                            </span>
                            {/* type="button": inside the form it would submit otherwise */}
                            <Button
                                type="button"
                                styleType="secondary"
                                className="w-1/2"
                                onClick={() => navigate("/auth/signin")}
                            >
                                Sign in
                            </Button>
                        </div>
                    </GenericForm>
                )}
            </div>
        </AuthLayout>
    );
}