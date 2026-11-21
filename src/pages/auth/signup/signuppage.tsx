import { joiResolver } from "@hookform/resolvers/joi";
import { Lock, Mail, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import GenericForm, { getDefaultValues,type FormFields} from "../../../components/form";
import AuthLayout from "../authpage";
import { AuthHeader } from "../../components";
import Button from "../../../components/uis/button";
import { signupSchema, type SignupForm } from "./signup.schema";
import { useSignUp } from "./hook";

// Group labels are used as React keys: they must be unique.
const fields: FormFields = [
    {
        label: "names",
        columns: 2,
        fields: [
            {
                type: "text",
                name: "firstName",
                label: "First name",
                placeholder: "eg. John",
                autoComplete: "given-name",
            },
            {
                type: "text",
                name: "lastName",
                label: "Last name",
                placeholder: "eg. Doe",
                autoComplete: "family-name",
            },
        ],
    },
    {
        type: "email",
        name: "email",
        label: "Email",
        placeholder: "eg. example@gmail.com",
        icon: Mail,
        autoComplete: "email",
    },
    {
        type: "text",
        name: "userName",
        label: "Username",
        placeholder: "eg. user1234",
        icon: User,
        autoComplete: "username",
    },
    {
        label: "passwords",
        columns: 2,
        fields: [
            {
                type: "password",
                name: "password",
                label: "Password",
                placeholder: "At least 8 characters",
                icon: Lock,
                autoComplete: "new-password",
            },
            {
                type: "password", 
                name: "confirmPassword",
                label: "Confirm password",
                placeholder: "Same as password",
                icon: Lock,
                autoComplete: "new-password",
            },
        ],
    },
];

export default function SignUpPage() {
    const navigate = useNavigate();

    const form = useForm<SignupForm>({
        resolver: joiResolver(signupSchema),
        defaultValues: getDefaultValues(fields),
    });
    
    const { onSubmit, confirmationSent } = useSignUp(form);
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
                        fields={fields}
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
                                onClick={() => navigate("/signin")}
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