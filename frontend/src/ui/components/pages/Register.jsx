import { useState } from "react";
import useAuth from "../../../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const { handleRegister } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    
    
    const res = await handleRegister(username, email, password);
    if (res) {
      navigate('/dashboard'); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-[#41431B]">
      <div className="w-full max-w-md bg-[#b1a889] rounded-2xl shadow-[0_35px_90px_-25px_rgba(0,0,0,0.5)] p-10">
        
        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold text-[#41431B] tracking-tight">
            Create Account
          </h2>
          <p className="text-sm mt-2 text-[#41431B]/70">Join us today</p>
        </div>

      
        <form onSubmit={handleSubmit}>
         
          <div className="mb-5">
            <label className="block text-sm font-medium text-[#41431B] mb-2">
              Username
            </label>
            <input
              type="text"
              required
              value={username} // Two-way binding
              placeholder="Enter username"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#AEB784] focus:border-[#41431B] focus:ring-1 focus:ring-[#41431B] outline-none transition shadow-inner"
              onInput={(e) => setUserName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-[#41431B] mb-2">
              Email
            </label>
            <input
              type="email"
              required
              value={email} // Two-way binding
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#AEB784] focus:border-[#41431B] focus:ring-1 focus:ring-[#41431B] outline-none transition shadow-inner"
              onInput={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="mb-6 relative">
            <label className="block text-sm font-medium text-[#41431B] mb-2">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password} // Two-way binding
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#AEB784] focus:border-[#41431B] focus:ring-1 focus:ring-[#41431B] outline-none transition shadow-inner"
              onInput={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-10.5 cursor-pointer text-sm font-medium text-[#41431B]/70 hover:text-[#41431B] transition"
            >
              {showPassword ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
            </button>
          </div>

          {/* Button - Changed to type="submit" */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl cursor-pointer bg-[#41431B] text-white font-medium hover:bg-[#2f3112] transition duration-300"
          >
            Register
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-white"></div>
          <span className="px-3 text-xs text-[#41431B]/60 uppercase tracking-wider">Or</span>
          <div className="flex-1 h-px bg-white"></div>
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-[#41431B]/80">
          Already have an account?{" "}
          <Link to="/" className="font-semibold text-[#41431B] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;