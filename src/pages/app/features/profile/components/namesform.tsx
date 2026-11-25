import GenericForm from "@/components/form";
import { useNames } from "../hooks/useNames";
import Button from "@/components/uis/button";

export default function NamesForm() {
    const {form, fields, onSubmit} = useNames();
    const {errors, isSubmitting} = form.formState;

    return (
        <div className="w-sm px-6 border border-line mx-auto py-4 rounded">
            {errors.root && (
                <span className="text-error">{errors.root.message}</span>
            )}
            <GenericForm fields={fields} form={form} onSubmit={onSubmit}>
                <div>
                    <Button styleType="primary" className="w-34" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit"}
                    </Button>
                </div>
            </GenericForm>
        </div>
    )
}