import { FormFields } from "@/components/form";

export const fields: FormFields = [
    {
        label: "Names",
        fields: [
            { type: "text", label: "Member's name", placeholder: "Eg. Eric", name: "firstName" },
            { type: "text", label: "Member's last name", placeholder: "Eg. Moore", name: "lastName" }
        ]
    },
    {
        label: "Email",
        type: "text",
        placeholder: "eg. eric@gmail.com",
        name: "email"
    }
]