"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
export default function Login() {
  const router = useRouter();
const [email, setEmail] = useState<string>("");
const [password, setPassword] = useState<string>("");
   const [loggedin,setloggedin] = useState<Boolean|null>(null)
   const [error,seterror] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("JWT");
    setloggedin(!!token);
  }, []);

  useEffect(() => {
    if (loggedin) {
      router.push("/dashboard");
    }
  }, [loggedin]);

   

   const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  seterror(""); // clear previous error

  try {
    const res = await axios.post("https://studious-palm-tree-r44qq6rg9qrghpv75-5000.app.github.dev/user/login", {
      email,
      password
    });

    const token = res.data.accessToken;
    localStorage.setItem("JWT", "Bearer " + token);
    localStorage.setItem("role", "student");
    router.push("/dashboard");

  } catch (err) {
    // Axios error structure
    if (axios.isAxiosError(err)) {
      const message = err.response?.data?.message || "Login failed. Please try again.";
      seterror(message);
    } else {
      seterror("Something went wrong. Please try again.");
    }
  }
};


  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="font-semibold text-2xl text-center">Login</h1>
        
        <form onSubmit={handleLogin} className="mt-4">
          {/* Email Input */}
          <div className="mb-4">
            <label className="block font-medium">Email</label>
            <input
              type="email"
              className="w-full p-2 border border-gray-300 rounded-md mt-1"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4 mt-4">
                <label className="">Password</label>
                <input
                type="password"
                name="password"
                className="w-full p-2 border border-gray-300 rounded-md mt-1"
                placeholder="Set a Password "
                title="Password must be 8-16 characters long and include at least one letter, one number, and one special character."
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                required
                />
                  
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* Submit Button */}
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded mt-4 hover:bg-blue-600 transition">
            Login
          </button>

          {/* Sign-up Link */}
          <p className="mt-4 text-center text-sm">
            Don't have an account? <a href="/signup" className="text-blue-500">Sign up</a>
          </p>
        </form>
      </div>
    </div>
  );
}