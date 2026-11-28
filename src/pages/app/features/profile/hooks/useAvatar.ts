import { useState } from "react";
import { supabase } from "@supabasedir/supabase";

const BUCKET = "images";
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024; // 2 MB

/** Returns an error message, or null when the file is acceptable. */
export const validateAvatar = (file: File): string | null => {
    if (!ALLOWED_TYPES.includes(file.type)) {
        return "Use a PNG, JPEG or WebP image.";
    }
    if (file.size > MAX_SIZE) {
        return "The image must be smaller than 2 MB.";
    }
    return null;
};

export function useAvatarUpload(userId: string) {
    const [isUploading, setIsUploading] = useState(false);

    /** Uploads the file, saves its URL in profiles.photo_url and returns it. */
    const upload = async (file: File): Promise<string> => {
        setIsUploading(true);
        try {
            // One fixed path per user, overwritten on each change: no extension
            // to track and no orphan files when switching from png to jpg.
            const path = `${userId}/avatar`;

            const { error: uploadError } = await supabase.storage
                .from(BUCKET)
                .upload(path, file, { upsert: true, contentType: file.type });
            if (uploadError) throw uploadError;

            // Same path every time => browsers would keep showing the old
            // image, so the stored URL carries a version.
            const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
            const photoUrl = `${data.publicUrl}?v=${Date.now()}`;

            const { error: updateError } = await supabase
                .from("profiles")
                .update({ photo_url: photoUrl })
                .eq("user_id", userId);
            if (updateError) throw updateError;

            return photoUrl;
        } finally {
            setIsUploading(false);
        }
    };

    return { upload, isUploading };
}