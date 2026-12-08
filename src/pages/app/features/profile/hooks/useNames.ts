import { FormFields, getDefaultValues } from "@/components/form";
import { useAuth } from "@/hooks/auth.hook";
import { joiResolver } from "@hookform/resolvers/joi";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { namesSchema } from "../schema/names.schema";
import { supabase } from "@supabasedir/supabase";
import { useToast } from "@/hooks/toast.hook";

type NamesForm = {
    firstName: string;
    lastName: string;
    username: string;
};

export const useNames = () => {
    const { profile, reloadProfile } = useAuth();
    const { showMessage } = useToast()

    const fields: FormFields = useMemo<FormFields>(
        () => [
            {
                name: "firstName",
                label: "Enter your firstName",
                type: "text",
                placeholder: "Eg. Your name",
                defaultValue: profile?.first_name,
            },
            {
                name: "lastName",
                label: "Enter your lastName",
                type: "text",
                placeholder: "Eg. Your last name",
                defaultValue: profile?.last_name,
            },
            {
                name: "userName",
                label: "Your username",
                type: "text",
                placeholder: "Eg. hello2345",
                defaultValue: profile?.user_name,
            },
        ],
        [profile]
    );

    const form = useForm<NamesForm>({
        resolver: joiResolver(namesSchema),
        defaultValues: getDefaultValues(fields),
    });

    const onSubmit = async (data: NamesForm) => {

        const { error } = await supabase.from("profiles").update({
            first_name: data.firstName,
            last_name: data.lastName,
            user_name: data.username
        }).eq("user_name", profile?.user_name);

        if (error) {
            form.setError("root", { message: error.message })
        }
        reloadProfile()
        showMessage("success", "Information updated", "Names have been updated")
    };

    return {
        form,
        fields,
        onSubmit
    }
};
