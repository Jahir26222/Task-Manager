import { useState , useEffect} from "react";
import useAuth from "../../../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate()
  const { handleLogin, user, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin(email, password)
      .then(res => {
        if (res) navigate('/dashboard'); //
      });
  };

  // Jab tak check ho raha hai, blank ya loader dikhao
  if (loading) return null;

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-[#41431B]">
      <div className="w-full max-w-md bg-[#b1a889] rounded-2xl shadow-[0_35px_90px_-25px_rgba(0,0,0,0.5)] p-10">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold text-[#41431B] tracking-tight">
            Welcome Back
          </h2>
          <p className="text-sm mt-2 text-[#41431B]/70">
            Log in to continue
          </p>
        </div>

        {/* Form Wrap */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-[#41431B] mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#AEB784] focus:border-[#41431B] focus:ring-1 focus:ring-[#41431B] outline-none transition"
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
              value={password}
              placeholder="••••••••"
              className="w-full px-4 py-3 pr-12 rounded-xl bg-white border border-[#AEB784] focus:border-[#41431B] focus:ring-1 focus:ring-[#41431B] outline-none transition"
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

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl cursor-pointer bg-[#41431B] text-white font-medium hover:bg-[#2f3112] transition duration-300"
          >
            Log In
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-[#AEB784]"></div>
          <span className="px-3 text-xs text-[#41431B]/60 uppercase tracking-wider">
            Or
          </span>
          <div className="flex-1 h-px bg-[#AEB784]"></div>
        </div>

        {/* Register Link */}
        <p className="text-center text-sm text-[#41431B]/80">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#41431B] hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;