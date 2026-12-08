import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SignInPage, SignUpPage } from "@pages/auth";
import HomePage from "@pages/homepage/page";
import ProtectedRoute from "@components/protected";
import AuthProvider from "@/hooks/auth.hook";
import NotFoundPage from "@pages/notfound/notfound";
import DashboardScreen from "@features/dashboard/main";
import ProfileScreen from "@features/profile/main";
import SettingsScreen from "@features/settings/main";
import TeamsScreen from "@features/teams/main";
import MembersScreen from "@features/members/main";
import MembersDashboard from "@features/members/features/dahboard.feature";
import ProjectsScreen from "@features/projects/main";
import ToastProvider from "@/hooks/toast.hook";
import ConfirmableProvider from "@/hooks/confirmable";

const registerApp = () => {
    const className = `app bg-background text-on-background min-h-screen`;
    return {
        className,
    };
};

function App() {
    return (
        <div {...registerApp()}>
            <AuthProvider>
                <ToastProvider>
                    <ConfirmableProvider>
                        <BrowserRouter>
                            <Routes>
                                <Route path="/" element={<HomePage />}></Route>
                                <Route path="/app" element={<ProtectedRoute />}>
                                    <Route index element={<DashboardScreen />} />
                                    <Route path="dashboard" element={<DashboardScreen />} />
                                    <Route path="projects" element={<ProjectsScreen />} />
                                    <Route path="teams" element={<TeamsScreen />} />
                                    <Route path="members" element={<MembersScreen />}>
                                        <Route index element={<MembersDashboard />} />
                                    </Route>
                                    <Route path="profile" element={<ProfileScreen />} />
                                    <Route path="settings" element={<SettingsScreen />} />
                                </Route>
                                <Route path="/auth">
                                    <Route path="signin" element={<SignInPage />} />
                                    <Route path="signup" element={<SignUpPage />} />
                                </Route>
                                <Route path="*" element={<NotFoundPage />} />
                            </Routes>
                        </BrowserRouter>
                    </ConfirmableProvider>
                </ToastProvider>
            </AuthProvider>
        </div>
    );
}

export default App;
