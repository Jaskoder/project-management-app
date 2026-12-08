import { useAuth } from "@/hooks/auth.hook";
import { memberSchema } from "../utils/schemas";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { getDefaultValues } from "@/components/form";
import { fields } from "../utils/fields";
import { FormType } from "../utils/schemas";

export const useForms = () => {
    const { userId } = useAuth();

    const form = useForm<FormType>({
        resolver: joiResolver(memberSchema),
        defaultValues: getDefaultValues(fields)
    });

    const { errors, isSubmitting } = form.formState;

    return {
        form,
        errors,
        isSubmitting,
        fields
    }
}