import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { CameraIcon, Loader2Icon } from "lucide-react";
import { useAvatarUpload, validateAvatar } from "../hooks/useAvatar";
import Avatar from "./avatar";
import { useToast } from "@/hooks/toast.hook";
import { useAuth } from "@/hooks/auth.hook";

type CardProps = {
    userId: string;
    firstName: string;
    lastName: string;
    userName: string;
    photoUrl: string | null;
    onPhotoChange?: (url: string) => void; // lets the parent refresh its profile
};

export default function ProfileCard({
    userId,
    firstName,
    lastName,
    userName,
    photoUrl,
    onPhotoChange,
}: CardProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const { upload, isUploading } = useAvatarUpload(userId);
    const { showToast } = useToast();
    const { reloadProfile } = useAuth()

    // Local preview shown right after picking a file, before the upload ends
    const [preview, setPreview] = useState<string | null>(null);

    // Release the temporary object URL when it changes or on unmount
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        // Reset so picking the same file again still triggers onChange
        event.target.value = "";
        if (!file) return;

        const problem = validateAvatar(file);
        if (problem) {
            showToast("error", "Invalid image", problem);
            return;
        }

        setPreview(URL.createObjectURL(file));

        try {
            const url = await upload(file);
            onPhotoChange?.(url);
            showToast("success", "Photo updated", "Your profile picture was changed.");
            reloadProfile()
        } catch (error) {
            setPreview(null); // back to the previous photo
            showToast(
                "error",
                "Upload failed",
                error instanceof Error ? error.message : "Something went wrong."
            );
        }
    };

    return (
        <div className="flex w-full items-center gap-4 border-b border-line px-4 py-4">
            <div className="relative h-20 w-20 shrink-0">
                <Avatar
                    photoUrl={preview ?? photoUrl}
                    firstName={firstName}
                    lastName={lastName}
                />

                {isUploading && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40">
                        <Loader2Icon className="h-5 w-5 animate-spin text-white" />
                    </div>
                )}

                <button
                    type="button"
                    aria-label="Change profile picture"
                    disabled={isUploading}
                    onClick={() => inputRef.current?.click()}
                    className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-muted shadow transition-colors hover:bg-surface-high hover:text-on-background disabled:opacity-50"
                >
                    <CameraIcon className="h-4 w-4" />
                </button>

                <input
                    ref={inputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleChange}
                />
            </div>

            <div className="min-w-0">
                <p className="truncate text-xl font-semibold text-on-background">
                    {firstName} {lastName}
                </p>
                <p className="truncate text-sm text-muted">@{userName}</p>
            </div>
        </div>
    );
}