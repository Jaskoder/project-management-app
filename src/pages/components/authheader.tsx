import { useSearchParams } from "react-router-dom";

type HeaderProps = {
    title: string
    descripion: string
    message?: string
}

export default function AuthHeader({ title, descripion, message: messageProp }: HeaderProps) {

    const [params] = useSearchParams();
    const messageFromUrl = params.get("message");
    const message = messageProp ?? messageFromUrl;

    return (
        <div className="flex items-center justify-center flex-col gap-2">
            <h3 className="text-6xl text-center text-primary">{title}</h3>
            <p className="text-center text-xl text-muted">{descripion}</p>
            {message && (
                <span className="bg-warning-container text-warning p-2 rounded">
                    {message}
                </span>
            )}
        </div>
    )
}