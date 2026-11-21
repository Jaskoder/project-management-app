import { FormFields } from "@/components/form";
import { Mail, User, Lock } from "lucide-react";

const signUpFields: FormFields = [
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

export {
    signUpFields
}