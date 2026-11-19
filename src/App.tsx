import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/homepage";
import ProtectedRoute from "./components/protected";
import AuthProvider from "./hooks/auth";
import { SignInPage } from "./pages/auth";

const registerApp = () => {
  const className = `
  app bg-background text-on-background min-h-screen`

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
              <Route path="dashboard" />
            </Route>
            <Route path="/auth">
              <Route path="signin" element={<SignInPage/>} />
              <Route path="signup" element={<h1>Signup</h1>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  )
}

export default App