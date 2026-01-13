
import {Navigate, Route, Routes} from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import VerifyEmailPage from "./pages/VerifyEmailPage.jsx";
import {useAuthStore} from "./store/authStore.js";
import {useEffect} from "react";
import {Button} from "@/components/ui/button.jsx";
import DashboardPage from "@/pages/DashboardPage.jsx";
import ForgotPassword from "@/pages/ForgotPassword.jsx";
import ResetPasswordPage from "@/pages/ResetPasswordPage.jsx";

const ProtectedRoute = ({children}) => {
    const {isAuthenticated, user} = useAuthStore();
    if(!isAuthenticated || !user){
        return <Navigate to='/login' replace />
    }

    return children;
}

const AuthenticatedUserRoute = ({children}) => {
    const {isAuthenticated, user} = useAuthStore();
    if(isAuthenticated || user){
        return <Navigate to='/dashboard' replace />
    }

    return children;
}


function App() {
    const {isCheckingAuth, checkAuth, isAuthenticated, user, logout} = useAuthStore();

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);
    console.log(user)
    console.log(isAuthenticated)
    if(isCheckingAuth){
        return <div>Loading...</div>
    }

    const handleLogout = async () => {
        await logout();
    }

  return (
      <div>
          {user && <Button onClick ={handleLogout}>Logout</Button>}
              <Routes>
                  <Route path="/" element={<ProtectedRoute>
                      <div>Home 1</div>
                  </ProtectedRoute>} />
                  <Route path="/signup" element={<AuthenticatedUserRoute><SignupPage /></AuthenticatedUserRoute>} />
                  <Route path="/login" element={<AuthenticatedUserRoute><LoginPage /></AuthenticatedUserRoute>} />
                  <Route path="/verify-email" element={<VerifyEmailPage />} />
                  <Route path="/forgot-password" element={<AuthenticatedUserRoute><ForgotPassword/></AuthenticatedUserRoute>}/>
                  <Route path="/reset-password/:token" element={<ResetPasswordPage/>}/>
                  <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
              </Routes>
      </div>
  )
}

export default App
