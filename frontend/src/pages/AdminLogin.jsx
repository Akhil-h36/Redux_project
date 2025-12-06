import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { adminLogin, clearError } from "../store/slices/authSlice";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  // Get state from Redux
  const { adminUser, adminLoading, adminError } = useAppSelector((state) => state.auth);

  // Redirect if already logged in
  useEffect(() => {
    if (adminUser) {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [adminUser, navigate]);

  // Clear errors on component mount
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    setLoading(true);

    // Basic validation
    if (!email.trim() || !password.trim()) {
      setLocalError("Please enter both email and password");
      setLoading(false);
      return;
    }

    try {
      // Use Redux action for login
      const result = await dispatch(adminLogin({ email, password }));
      
      if (adminLogin.fulfilled.match(result)) {
        // Login successful - navigate immediately
        setTimeout(() => {
          navigate("/admin/dashboard", { replace: true });
        }, 100); // Small delay to ensure state is updated
      } else if (adminLogin.rejected.match(result)) {
        // Show error from Redux
        setLocalError(result.payload || "Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Admin login error:", err);
      setLocalError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Determine if we should show loading
  const isLoading = loading || adminLoading;
  
  // Determine which error to show
  const displayError = localError || adminError;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md"
        autoComplete="on"
      >
        <div className="text-center mb-6">
          <div className="inline-block p-3 bg-indigo-100 rounded-full mb-4">
            <svg
              className="w-12 h-12 text-indigo-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Admin Portal</h2>
          <p className="text-gray-600 mt-2">Sign in to manage users</p>
        </div>

        {displayError && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4 animate-fadeIn">
            {displayError}
          </div>
        )}

        <div className="mb-4">
          <label htmlFor="admin-email" className="block text-sm font-medium text-gray-700 mb-1">
            Admin Email
          </label>
          <input
            id="admin-email"
            type="email"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            required
            disabled={isLoading}
            autoComplete="email"
            name="email"
            aria-label="Admin email address"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="admin-password" className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            required
            disabled={isLoading}
            autoComplete="current-password"
            name="password"
            aria-label="Admin password"
            minLength="8"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Signing in...
            </>
          ) : (
            "Sign In as Admin"
          )}
        </button>

        <p className="text-center mt-6 text-sm text-gray-600">
          Not an admin?{" "}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-indigo-600 hover:text-indigo-800 hover:underline font-medium transition"
            disabled={isLoading}
          >
            User Login
          </button>
        </p>
      </form>
    </div>
  );
}