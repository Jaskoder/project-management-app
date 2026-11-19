import { AuthHeader } from "../../components";
import AuthLayout from "../authpage";


const pagesData = {
    title : "Sign In",
    description : "To access your data and access the app, please sign in"
}

export default function SignInPage() {

    const {title, description} = pagesData;
    return (
        <AuthLayout>
            <div className="absolute z-10 mx-auto w-full">
                <AuthHeader title={title} descripion={description}/>
            </div>
        </AuthLayout>
    )
}