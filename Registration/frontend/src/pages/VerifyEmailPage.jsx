import {useState} from "react";
import {
    InputOTP,
    InputOTPGroup, InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import {useAuthStore} from "@/store/authStore.js";

import { Button } from "@/components/ui/button"
import { Toaster, toast } from 'sonner'
import {Navigate, useNavigate} from "react-router-dom";

const VerifyEmailPage = () => {
    const [value, setValue] = useState("")
    const {verifyEmail, isLoading, error} = useAuthStore()
    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        toast("Email Verified!")

        e.preventDefault();
        await verifyEmail(value);
        if(!error && !isLoading) {
            toast("Email Verified!");
            navigate("/login");
        }
    }


    return (
        <div className="w-full min-h-screen bg-[#212529] ">
            <div className="space-y-2 flex flex-col items-center justify-center  h-screen w-full mx-auto " >
                <div className="w-11/12 sm:w-5/12 md:w-3/12 text-sm glass p-3 m-5 flex flex-col items-center justify-center space-y-10">

                <div className="mx-auto">

                    <InputOTP
                        maxLength={6}
                        value={value}
                        onChange={(value) => setValue(value)}
                    >
                        <InputOTPGroup >
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                        </InputOTPGroup>
                        <InputOTPSeparator />
                        <InputOTPGroup >
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                            <InputOTPSlot index={5} />
                        </InputOTPGroup>
                    </InputOTP>
                </div>
                <div className="text-center text-sm text-[#F8F9FA] ">
                    {value === "" ? (
                        <>Enter your verification email code</>
                    ) : (
                        <>You entered: {value}</>
                    )}
                </div>
                <Button onClick={handleSubmit}>Verify Email Now</Button>

                </div>
            </div>
        </div>

    )
}

export default VerifyEmailPage;
