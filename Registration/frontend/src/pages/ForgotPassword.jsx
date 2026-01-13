import React, {useState} from "react";
import {Link} from "react-router-dom";
import {useAuthStore} from "../store/authStore.js";
import {useNavigate} from "react-router-dom";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const {forgotPassword, message,isLoading, error} = useAuthStore();

    const navigate = useNavigate();

    const handleSubmit = async e => {
        e.preventDefault();

        await forgotPassword(email);

    }




    return (
        <div className="bg-[#212529] w-full min-h-screen">
            <div className="w-full h-screen flex items-center justify-center tracking-wider">
                <div className = "w-11/12 sm:w-5/12 md:w-3/12 text-sm glass">
                    <div className="w-full text-center my-3">
                        <h2 className="text-2xl text-[#F8F9FA] font-medium">Forgot Password</h2>
                        <p className="text-sm text-[#b9bbbd] font-light">Enter your email to reset your password</p>
                    </div>

                    <form className = "my-2" onSubmit={handleSubmit}>
                        <div className=" email flex border-b-black border-b-2 mx-5 my-7 py-1">
                            <input type="email" className="user w-11/12 bg-transparent outline-none placeholder-black" placeholder="Enter your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            <div  className="w-2/12 flex items-center justify-center">
                                <i className="fa-regular fa-message text-xl"></i>
                            </div>
                        </div>

                        <div className="mx-5 my-7 py-2">
                            <button className="bg-black w-full h-[35px] rounded-sm text-white ">
                                Reset Password
                            </button>

                        </div>
                        {message && <p className="text-sm text-green-400">{message}</p>}
                        <Link to = '/login' className="mx-5 my-5 py-2 flex items-center justify-center cursor-pointer">
                            <p className="text-sm">Back to Login!</p>
                        </Link>
                    </form>
                </div>
            </div>

        </div>
    )
}

export default ForgotPassword;