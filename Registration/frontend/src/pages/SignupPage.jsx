import React, {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {useAuthStore} from "../store/authStore.js";

const SignupPage = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const {signup, isLoading, error, user} = useAuthStore();
    console.log(user);

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(name, email, password);
        await signup(name, email, password);
        navigate("/verify-email");
    }

    return (
        <div className="bg-[#212529] w-full min-h-screen">
            <div className="w-full h-screen flex items-center justify-center tracking-wider">
                <div className = "w-11/12 sm:w-5/12 md:w-3/12 text-sm glass">
                    <div className="w-full text-center my-3">
                        <h2 className="text-2xl text-[#F8F9FA] font-medium">Register</h2>
                    </div>

                    <form className = "my-2" onSubmit={handleSubmit}>
                        <div className=" username flex border-b-black border-b-2 mx-5 my-7 py-1">
                            <input type="text" className="user w-11/12 bg-transparent outline-none placeholder-black" placeholder="Enter your username" value = {name}  onChange={(e) => setName(e.target.value)} required/>
                            <div  className="w-2/12 flex items-center justify-center">
                                <i className="fa-regular fa-user text-xl"></i>
                            </div>
                        </div>

                        <div className=" email flex border-b-black border-b-2 mx-5 my-7 py-1">
                            <input type="email" className="user w-11/12 bg-transparent outline-none placeholder-black" placeholder="Enter your Email" value = {email} onChange={(e) => setEmail(e.target.value)} required/>
                            <div  className="w-2/12 flex items-center justify-center">
                                <i className="fa-regular fa-message text-xl"></i>
                            </div>
                        </div>

                        <div className=" password flex border-b-black border-b-2 mx-5 my-7 py-1">
                            <input type="password" className="user w-11/12 bg-transparent outline-none placeholder-black" placeholder="Create a strong Password" value = {password} onChange={(e) => setPassword(e.target.value)} required />
                            <div  className="w-2/12 flex items-center justify-center">
                                <i className="fa-solid fa-lock text-xl"></i>
                            </div>
                        </div>

                        {error && <p className="text-red-500 text-sm">{error}</p>}
                        <div className="mx-5 my-7 py-2">
                            <button type="submit"  className="bg-black w-full h-[35px] rounded-sm text-white" disabled={isLoading}>
                                {isLoading ? "Loading..." : "Register"}
                            </button>
                        </div>
                        <Link to = '/login' className="mx-5 my-5 py-2 flex items-center justify-center cursor-pointer">
                            <p className="text-sm">Already have a account? / Login</p>
                        </Link>
                    </form>
                </div>
            </div>

        </div>
    )
}

export default SignupPage;