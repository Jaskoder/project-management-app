import { useState } from "react";
import { UserPlusIcon } from "lucide-react";
import GenericForm from "@/components/form";
import Button from "@/components/uis/button";
import { useForms } from "../hooks/useforms.hook";
import PhotoPicker from "./picker";


type Props = {
    onCancel?: () => void;
    mode: "create" | "update"
};

type FormLabels = {
    title: string,
    description: string,
    actionText: string,
    pendingAction : string
}

const formLabels : {
    create : FormLabels,
    update : FormLabels
} = {
    create :  {
        title: "Add member",
        description: " Fill in the details to add a new member.",
        actionText : "Create",
        pendingAction : "Creating"
    },
    update: {
        title: "Edit member",
        description: "Fill in the details to edit the member's info.",
        actionText : "Update",
        pendingAction : "Updating"
    }
}

export function WriteForm({ onCancel, mode }: Props) {
    const { fields, form, isSubmitting, errors } = useForms();
    const [photo, setPhoto] = useState<File | null>(null);

    return (
        <div className="mx-auto w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-sm">
            {/* HEADER */}
            <div className="mb-6 flex flex-col items-center text-center">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-container text-primary">
                    <UserPlusIcon className="h-5 w-5" />
                </span>
                <h2 className="text-lg font-semibold text-on-background">
                    {formLabels[mode]?.title}
                </h2>
                <p className="mt-1 text-sm text-muted">
                    {formLabels[mode]?.description}
                </p>
            </div>

            {/* PHOTO: outside the form on purpose, the file is not a form value */}
            <div className="mb-6">
                <PhotoPicker file={photo} onChange={setPhoto} />
            </div>

            <GenericForm
                form={form}
                fields={fields}
                onSubmit={() => {
                    // TODO (business logic): create the member, send `photo` along
                }}
            >
                {errors.root && (
                    <p role="alert" className="text-sm text-error">
                        {errors.root.message}
                    </p>
                )}

                {/* Primary action last on desktop (right), first on mobile (top) */}
                <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                    {/* Cancel is not destructive: secondary style, not red */}
                    <Button
                        type="button"
                        styleType="secondary"
                        disabled={isSubmitting}
                        onClick={onCancel}
                        className="w-full sm:w-auto min-w-32"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        styleType="primary"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto min-w-32"
                    >
                        {isSubmitting ? formLabels[mode]?.pendingAction : formLabels[mode]?.actionText}
                    </Button>
                </div>
            </GenericForm>
        </div>
    );
}

export function AddMemberForm({onCancel}) {
    return <WriteForm mode="create" onCancel={onCancel}/>
}