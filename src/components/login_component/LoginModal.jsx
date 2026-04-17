import { useContext, useEffect, useState } from "react";
import { Loader, X } from "lucide-react";
import ReeloidLogo from "../../assets/Reeloid_main_logo.png"
import axios from "axios";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

const LoginModal = ({ isOpen, onClose }) => {

    const [emailForLogin, setEmailForLogin] = useState("")
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [showInputField, setShowInputField] = useState(false)
    const [showLoader, setShowLoader] = useState(false)

    if (!isOpen) return null;

    const { login } = useContext(AuthContext)

    // useEffect(() => {
    //     if (!window.google) return;

    //     if (window.googleInitialized) return; // ✅ prevent multiple init

    //     window.google.accounts.id.initialize({
    //         client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
    //         callback: handleCredentialResponse,
    //     });

    //     window.google.accounts.id.renderButton(
    //         document.getElementById("googleSignInDiv"),
    //         { theme: "outline", size: "large" }
    //     );

    //     // ✅ Optional: One Tap (fallback)
    //     // window.google.accounts.id.prompt();

    // }, []);

    const handleOtpChange = (value, index) => {
        if (!/^[0-9]?$/.test(value)) return; // allow only digits

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // move to next input
        if (value && index < 5) {
            document.getElementById(`otp-${index + 1}`).focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            document.getElementById(`otp-${index - 1}`).focus();
        }
    };

    const handlePaste = (e) => {
        const pasteData = e.clipboardData.getData("text").slice(0, 6);

        if (!/^\d+$/.test(pasteData)) return;

        const newOtp = pasteData.split("");
        while (newOtp.length < 6) newOtp.push("");

        setOtp(newOtp);

        // 👇 Move focus to last filled input
        const lastIndex = newOtp.findLastIndex((digit) => digit !== "");
        if (lastIndex !== -1) {
            setTimeout(() => {
                document.getElementById(`otp-${lastIndex}`)?.focus();
            }, 0);
        }
    };

    // const handleCredentialResponse = async (response) => {
    //     const id_token = response.credential;
    //     try {
    //         const res = await axios.post(`${import.meta.env.VITE_API_URL}/user/googleAuth`, {
    //             "authToken": id_token,
    //             "deviceType": "web",
    //             'nId': ""
    //         });
    //         console.log("object")
    //         // localStorage.setItem("token", res.data.token)
    //         login(res.data.token)
    //         toast.success("Login Successfully")
    //         onClose()

    //     } catch (error) {
    //         toast.error("Something Went Wrong")
    //     }

    // };

    // const handleLogin = async () => {
    // const googleBtn = document.getElementById('googleSignInDiv')?.querySelector('div[role="button"]');
    // if (googleBtn) {
    //     googleBtn.click(); // 👈 trigger real Google button
    // } else {
    //     console.log("Google button not ready");
    // }
    // };

    const handleLogin = () => { window.location.href = `${import.meta.env.VITE_API_URL}/user/googleAuthWebUrl`; };

    const onEmailLogin = async (e, email) => {
        setShowLoader(true)
        if (!email) {
            toast.error("Email is required")
            setShowLoader(false)

            return
        }
        if (e.target.innerText == "Verify Otp") {
            try {
                const body = {
                    "otp": otp.join(""),
                    "email": email,
                    "nId": "1234",
                    "deviceType": "web"
                }
                const response = await axios.post(`${import.meta.env.VITE_API_URL}/user/verifyEmail`, body)
                // localStorage.setItem("token", response.data.token)
                login(response.data.token)

                toast.success("Login Successfully")
                onClose()
            } catch (error) {
                toast.error(error.response.data.msg)
            }
        }
        else {
            try {
                const response = await axios.post(`${import.meta.env.VITE_API_URL}/user/registerAndSignIn`, { "email": email })
                toast.success(response.data.msg)
                setShowInputField(true)
            } catch (error) {
                toast.error(`${error.response.data.msg}`)
            }
        }
        setShowLoader(false)
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">

            {/* Modal Box */}
            <div className="relative w-[90%] max-w-md bg-[#111] text-white rounded-2xl shadow-2xl p-6 animate-fadeIn">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer"
                >
                    <X size={20} />
                </button>

                {/* Logo */}
                <div className="flex flex-col items-center text-center">
                    <img
                        src={ReeloidLogo} // replace with your logo
                        alt="logo"
                        className="w-30 mb-3"
                    />

                    {/* App Name */}
                    {/* <h2 className="text-xl font-bold tracking-wide">
                        Vertyz
                    </h2> */}

                    {/* Welcome Text */}
                    <p className="text-gray-400 text-sm mt-1 mb-6">
                        Welcome to Reeloid — Your world of endless stories 🎬
                    </p>
                </div>

                {/* Buttons */}
                <div className="space-y-3">

                    {/* Google Login */}
                    <button
                        onClick={handleLogin}
                        className="w-full flex items-center justify-center gap-3 cursor-pointer
                    bg-white text-black py-2.5 rounded-lg font-medium
                    hover:bg-gray-200 transition"
                    >
                        <img
                            src="https://www.svgrepo.com/show/475656/google-color.svg"
                            alt="google"
                            className="w-5 h-5"
                        />
                        Continue with Google
                    </button>

                    <div id="googleSignInDiv" className="hidden"></div>

                    {/* Divider */}
                    <div className="flex items-center gap-2 text-gray-500 text-xs my-7">
                        <div className="flex-1 h-px bg-gray-700"></div>
                        OR
                        <div className="flex-1 h-px bg-gray-700"></div>
                    </div>

                    {/* Email OTP */}

                    <input
                        value={emailForLogin}
                        onChange={(e) => { setEmailForLogin(e.target.value) }}
                        disabled={showInputField}
                        placeholder="Enter Your Email "
                        type="email"
                        className={`w-full bg-[#1a1a1a] ${showInputField ? "text-white/60 " : "text-white "} px-4 py-3 rounded-lg mb-5 
          border focus:outline-none focus:ring-2 transition duration-300 `}
                    />

                    {showInputField && <div className="flex justify-between gap-2 mt-4" onPaste={handlePaste}>
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                id={`otp-${index}`}
                                type="text"
                                maxLength="1"
                                value={digit}
                                onChange={(e) => handleOtpChange(e.target.value, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                className="w-10 h-12 text-center text-lg rounded-lg bg-[#1a1a1a] border border-gray-700 focus:ring-2 focus:ring-red-500 outline-none"
                            />
                        ))}
                    </div>}

                    <button
                        onClick={(e) => { onEmailLogin(e, emailForLogin) }}
                        disabled={showLoader}
                        className="w-full bg-red-600 py-2.5 rounded-lg font-semibold flex justify-center
                       hover:bg-red-700 transition shadow-md hover:shadow-red-500/30 cursor-pointer"
                    >
                        {showLoader ? <Loader className="animate-spin" /> :
                            showInputField ? "Verify Otp" : "Continue with Email (OTP)"}

                        {/* <Loader className="animate-spin align-middle" /> */}

                    </button>
                </div>

                {/* Footer */}
                <p className="text-xs text-gray-500 text-center mt-6">
                    By continuing, you agree to our Terms & Privacy Policy
                </p>
            </div>
        </div >
    );
};

export default LoginModal;