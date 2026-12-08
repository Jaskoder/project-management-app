import ProfileCard from "./components/card";
import Option from "./components/option";
import NamesForm from "./components/namesform";
import { useProfile } from "./hooks/useProfile";
import { profileOptions, View } from "./config/profile.config";
import { ReactNode } from "react";
import { useAuth } from "@/hooks/auth.hook";

const renderView = (view: View) => {
    let viewComponent: ReactNode;

    switch (view) {
        case "names":
            viewComponent = <NamesForm />;
            break;
        case "security":
            viewComponent = <h1>Securité</h1>;
            break;
        default:
            viewComponent = <h1>Click an option</h1>;
            break;
    }

    return viewComponent;
};

export default function ProfilePage() {

    const {loading} = useAuth();
    const {
        profile,
        navigation: { view, goto },
        authState: { userId },
    } = useProfile();

    console.log(loading)

    return (
        <div className="flex flex-col items-start justify-start h-screen">
            {!loading && (
                <ProfileCard
                    firstName={profile?.first_name}
                    lastName={profile?.last_name}
                    userName={profile?.user_name}
                    photoUrl={profile?.photo_url}
                    userId={userId}
                />
            )}
            <div className="flex w-full">
                <div className="mt-4 min-w-1/2">
                    {profileOptions.map(({ title, description, icon, view }) => {
                        const onClick = () => {
                            goto(view);
                        };
                        return (
                            <Option
                                title={title}
                                description={description}
                                icon={icon}
                                onClick={onClick}
                            />
                        );
                    })}
                </div>
                <div className="w-full flex items-center justify-center min-h-150">
                    {renderView(view)}
                </div>
            </div>
        </div>
    );
}
