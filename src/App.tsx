import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SignInPage, SignUpPage } from "@pages/auth";
import HomePage from "@pages/homepage/page";
import ProtectedRoute from "@components/protected";
import AuthProvider from "@hooks/auth";
import NotFoundPage from "@pages/notfound/notfound";


const registerApp = () => {
    const className = `app bg-background text-on-background min-h-screen`
    return {
        className
    }
}

function App() {
    return (
        <div {...registerApp()}>
            <AuthProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<HomePage />}></Route>
                        <Route path="/app" element={<ProtectedRoute />}>
                        
                        </Route>
                        <Route path="/auth">
                            <Route path="signin" element={<SignInPage />} />
                            <Route path="signup" element={<SignUpPage />} />
                        </Route>
                        <Route path="*" element={<NotFoundPage/>}/>
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
        </div>
    )
}

export default App