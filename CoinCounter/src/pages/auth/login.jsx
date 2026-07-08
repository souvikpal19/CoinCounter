import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { FaCoins } from "react-icons/fa";
import {
  IoEyeOffOutline,
  IoEyeOutline,
  IoLockClosedOutline,
  IoMailOutline,
  IoStatsChartOutline,
  IoWalletOutline,
  IoDownloadOutline,
} from "react-icons/io5";
import toast from "react-hot-toast";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    // Mock login
    setTimeout(() => {
      const userData = {
        fullName: "Demo User",
        email: formData.email,
        profileImage: null,
      };
      login(userData, "mock-jwt-token-" + Date.now());
      toast.success("Welcome back!");
      navigate("/dashboard");
      setIsLoading(false);
    }, 800);
  };

  const featureItems = [
    { icon: <IoStatsChartOutline size={18} />, text: "Beautiful charts and analytics" },
    { icon: <IoWalletOutline size={18} />, text: "Track income and expenses" },
    { icon: <IoDownloadOutline size={18} />, text: "Export reports to Excel" },
    { icon: <IoLockClosedOutline size={18} />, text: "Secure and private" },
  ];

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md animate-slide-up">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/20">
              <FaCoins className="text-white" size={22} />
            </div>
            <span className="text-2xl font-bold gradient-text">CoinCounter</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-text mb-2">Welcome Back</h2>
            <p className="text-text-secondary">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Email Address</label>
              <div className="relative">
                <IoMailOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full bg-surface border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-text placeholder-text-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                  id="login-email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Password</label>
              <div className="relative">
                <IoLockClosedOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full bg-surface border border-border rounded-xl pl-11 pr-12 py-3.5 text-sm text-text placeholder-text-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                  id="login-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text transition-colors"
                >
                  {showPassword ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-primary-light text-white font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              id="login-submit"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing In...
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-text-secondary">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="text-primary hover:text-primary-light font-semibold transition-colors">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-bl from-primary/20 via-bg to-income/10" />

        {/* Animated background */}
        <div className="absolute top-32 right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-32 left-20 w-64 h-64 bg-income/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/3 right-1/3 w-40 h-40 bg-expense/5 rounded-full blur-2xl animate-float" />

        <div className="relative z-10 text-center px-12">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary/30 animate-float">
            <FaCoins className="text-white" size={48} />
          </div>
          <h2 className="text-4xl font-bold text-text mb-4">
            Take Control of <span className="gradient-text">Your Money</span>
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed max-w-md mx-auto">
            Get insights into your spending habits and grow your savings with powerful financial tools.
          </p>

          {/* Features */}
          <div className="mt-12 space-y-4 text-left max-w-sm mx-auto">
            {featureItems.map((feature, i) => (
              <div
                key={feature.text}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface/50 border border-border/50 backdrop-blur-sm"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <span className="text-primary">{feature.icon}</span>
                <span className="text-sm text-text-secondary">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
