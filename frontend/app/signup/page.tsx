"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function SignUp() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [token, setToken] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [role, setRole] = useState("");
  const [enrollment, setEnrollment] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");

  const [error, setError] = useState("");
  const [loggedin, setLoggedin] = useState<boolean | null>(null);

  const regex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;

  // check login
  useEffect(() => {
    const is = localStorage.getItem("JWT");
    setLoggedin(!!is);
  }, []);

  useEffect(() => {
    if (loggedin) router.push("/dashboard");
  }, [loggedin, router]);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);

    if (!regex.test(value)) {
      setPasswordError(
        "Password must be 8-16 characters with letter, number, and special character."
      );
    } else {
      setPasswordError("");
    }
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.includes("@")) {
      setError("Enter a valid email address");
      return;
    }

    try {
      await axios.post(
        "https://studious-palm-tree-r44qq6rg9qrghpv75-5000.app.github.dev/user/initiate/register",
        { value: email }
      );
      setOtpSent(true);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to send OTP");
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!regex.test(password)) {
      setError("Password does not meet requirements");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!role) {
      setError("Please select a role");
      return;
    }

    if (role === "Student" && !/^\d{12}$/.test(enrollment)) {
      setError("Enter a valid 12-digit enrollment number");
      return;
    }

    if (!token || token.length !== 6) {
      setError("Enter valid 6-digit OTP");
      return;
    }

    try {
      const res = await axios.post(
        "https://studious-palm-tree-r44qq6rg9qrghpv75-5000.app.github.dev/user/",
        {
          email,
          password,
          token,
          role: role.toLowerCase(),
          enrollment: role === "Student" ? enrollment : "",
          first_name: firstname,
          last_name: lastname,
        }
      );

      localStorage.setItem("JWT", "Bearer " + res.data.accessToken);
      localStorage.setItem("role", role.toLowerCase());

      router.push("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm text-black">
        <h1 className="text-xl font-semibold mb-4 text-center">Create Account</h1>

        {!otpSent ? (
          <form onSubmit={handleSendOTP}>
            <label>Email</label>
            <input
              type="email"
              className="w-full p-2 border rounded-md mt-1 mb-4"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignUp}>
            <label>OTP</label>
            <input
              type="text"
              className="w-full p-2 border rounded-md mt-1 mb-3"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="6-digit OTP"
            />

            <label>First Name</label>
            <input
              className="w-full p-2 border rounded-md mt-1 mb-3"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />

            <label>Last Name</label>
            <input
              className="w-full p-2 border rounded-md mt-1 mb-3"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              className="w-full p-2 border rounded-md mt-1 mb-1"
              value={password}
              onChange={handlePasswordChange}
            />
            {passwordError && (
              <p className="text-red-500 text-xs mb-2">{passwordError}</p>
            )}

            <label>Confirm Password</label>
            <input
              type="password"
              className="w-full p-2 border rounded-md mt-1 mb-3"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <label>Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-2 border rounded-md mt-1 mb-3"
            >
              <option value="">Select Role</option>
              <option value="Student">Student</option>
              <option value="Teacher">Teacher</option>
            </select>

            {role === "Student" && (
              <>
                <label>Enrollment Number</label>
                <input
                  className="w-full p-2 border rounded-md mt-1 mb-3"
                  value={enrollment}
                  onChange={(e) => setEnrollment(e.target.value)}
                />
              </>
            )}

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-2 rounded mt-2 hover:bg-blue-600"
            >
              Complete Sign Up
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
