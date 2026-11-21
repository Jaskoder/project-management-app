import { FormFields } from "@/components/form";
import { Mail, Lock } from "lucide-react";

const signinFields: FormFields = [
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

export {signinFields}