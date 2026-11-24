import Avatar from "./avatar";
type CardProps = {
    firstName: string,
    lastName: string,
    photoUrl: string,
    userName: string
}

export default function ProfileCard({ firstName, lastName, userName, photoUrl }: CardProps) {
    return (
        <div className="py-2 px-4 flex items-center justify-start gap-2 border-b border-line w-full">
            <div className="h-20 w-20 flex items-center justify-center">
                <Avatar photoUrl={photoUrl} firstName={firstName} lastName={lastName} />
            </div>
            <div className="flex flex-col">
                <span className="text-xl font-semibold">{firstName} {lastName}</span>
                <span className="text-sm text-muted">{userName}</span>
            </div>
        </div>
    )
}