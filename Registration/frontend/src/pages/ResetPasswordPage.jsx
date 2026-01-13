import React, {useState} from "react";
import {Link} from "react-router-dom";
import {useAuthStore} from "../store/authStore.js";
import {useNavigate} from "react-router-dom";
import {useParams} from "react-router-dom";


const ResetPassword = () => {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const {resetPassword, message,isLoading, error} = useAuthStore();

    const {token} = useParams();

    const handleSubmit = async e => {
        e.preventDefault();
        if(password !== confirmPassword) {
            alert("Passwords don't match");
            return;
        }

        await resetPassword(token, password);
    }




    return (
        <div className="bg-[#212529] w-full min-h-screen">
            <div className="w-full h-screen flex items-center justify-center tracking-wider">
                <div className = "w-11/12 sm:w-5/12 md:w-3/12 text-sm glass">
                    <div className="w-full text-center my-3">
                        <h2 className="text-2xl text-[#F8F9FA] font-medium">Reset Password</h2>
                        <p className="text-sm text-[#b9bbbd] font-light">Enter new password</p>
                    </div>

                    <form className = "my-2" onSubmit={handleSubmit}>
                        <div className=" email flex border-b-black border-b-2 mx-5 my-7 py-1">
                            <input type="password" className="user w-11/12 bg-transparent outline-none placeholder-black" placeholder="Enter new password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                            <div  className="w-2/12 flex items-center justify-center">
                                <i className="fa-solid fa-lock text-xl"></i>
                            </div>
                        </div>

                        <div className=" email flex border-b-black border-b-2 mx-5 my-7 py-1">
                            <input type="password" className="user w-11/12 bg-transparent outline-none placeholder-black" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                            <div  className="w-2/12 flex items-center justify-center">
                                <i className="fa-solid fa-lock text-xl"></i>
                            </div>
                        </div>

                        <div className="mx-5 my-7 py-2">
                            {message && <p className="text-sm text-green-400 mb-4">{message}</p>}
                            <button className="bg-black w-full h-[35px] rounded-sm text-white ">
                                Reset Password
                            </button>

                        </div>

                    </form>
                </div>
            </div>

        </div>
    )
}

export default ResetPassword;