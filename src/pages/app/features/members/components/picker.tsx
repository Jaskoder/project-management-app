import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { CameraIcon, UserIcon } from "lucide-react";

const ACCEPT = "image/png,image/jpeg,image/webp";
const MAX_SIZE = 2 * 1024 * 1024; // 2 MB

type PhotoPickerProps = {
    file: File | null;
    onChange: (file: File | null) => void;
    label?: string;
};

// Presentational and controlled: it only picks, previews and clears a file.
// What happens to the file (upload, submit...) is up to the parent.
export default function PhotoPicker({
    file,
    onChange,
    label = "Photo (optional)",
}: PhotoPickerProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // One object URL per file, released when the file changes or on unmount
    // (creating it inside render leaks a new URL on every re-render).
    useEffect(() => {
        if (!file) {
            setPreviewUrl(null);
            return;
        }
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const picked = event.target.files?.[0];
        // Reset so picking the same file again still triggers onChange
        event.target.value = "";
        if (!picked) return;

        if (!ACCEPT.split(",").includes(picked.type)) {
            setError("Use a PNG, JPEG or WebP image.");
            return;
        }
        if (picked.size > MAX_SIZE) {
            setError("The image must be smaller than 2 MB.");
            return;
        }

        setError(null);
        onChange(picked);
    };

    const open = () => inputRef.current?.click();

    return (
        <div className="flex flex-col items-center gap-2">
            <button
                type="button"
                onClick={open}
                aria-label={file ? "Change photo" : "Add a photo"}
                className="group relative h-24 w-24 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
                {previewUrl ? (
                    <img
                        src={previewUrl}
                        alt=""
                        className="h-full w-full rounded-full object-cover"
                    />
                ) : (
                    <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-dashed border-line bg-surface-lowest text-muted transition-colors group-hover:border-primary/50 group-hover:text-primary">
                        <UserIcon className="h-8 w-8" />
                    </span>
                )}
                <span
                    aria-hidden
                    className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-muted shadow transition-colors group-hover:text-primary"
                >
                    <CameraIcon className="h-4 w-4" />
                </span>
            </button>

            <p className="max-w-48 truncate text-sm font-medium text-on-background">
                {file ? file.name : label}
            </p>

            {error ? (
                <p role="alert" className="text-xs text-error">
                    {error}
                </p>
            ) : (
                <p className="text-xs text-muted">PNG, JPEG or WebP, up to 2 MB</p>
            )}

            {file && (
                <button
                    type="button"
                    onClick={() => onChange(null)}
                    className="text-xs font-medium text-muted transition-colors hover:text-error"
                >
                    Remove photo
                </button>
            )}

            <input
                ref={inputRef}
                type="file"
                accept={ACCEPT}
                className="hidden"
                onChange={handleChange}
            />
        </div>
    );
}