import { UserProfile } from "@/hooks/auth.hook";

type AvatarProps = {
    firstName: string,
    lastName: string,
    photoUrl?: string
}

export  default function Avatar({ firstName, lastName, photoUrl }: AvatarProps) {
    const initials = [firstName, lastName].map(
        (name) => name[0].toUpperCase()
    ).join("");

    return (
        <div className="h-full w-full">
            {photoUrl ? (
                <img src={photoUrl} alt={firstName + lastName} className="w-full h-full object-cover rounded-full"/>
            ) : (
                <div className="h-full w-full flex items-center justify-center bg-primary-container text-on-primary-container rounded-full">
                    <span>{initials}</span>
                </div>
            )}
        </div>
    )
}