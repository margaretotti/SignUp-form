import { useState, type ChangeEvent, type FormEvent } from "react";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const SignUp = () => {
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!form.email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    console.log("Account created:", form);
  };

  const inputStyle =
    "w-full rounded-xl border border-sky-400 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-300";
  const labelStyle = "mb-2 block font-medium text-gray-900";
  const star = <span className="text-red-500">* </span>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-md">
        <h1 className="text-center text-3xl font-extrabold">
          Create an Account
        </h1>
        <p className="mb-8 mt-3 text-center text-gray-400">
          Sign up and start managing multi-service counter operations
        </p>

        <div className="mb-4 grid grid-cols-2 gap-4">
          <div>
            <label className={labelStyle}>{star}First Name:</label>
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="Margaret"
              className={inputStyle}
              required
            />
          </div>
          <div>
            <label className={labelStyle}>{star}Last Name:</label>
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="otti"
              className={inputStyle}
              required
            />
          </div>
        </div>

        <div className="mb-4">
          <label className={labelStyle}>{star}Email Address:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={inputStyle}
            required
          />
        </div>

        <div className="mb-4">
          <label className={labelStyle}>{star}Password:</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="********"
            className={inputStyle}
            required
          />
        </div>

        <div className="mb-2">
          <label className={labelStyle}>{star}Confirm Password:</label>
          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="********"
            className={inputStyle}
            required
          />
        </div>

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="mb-6 text-blue-900 hover:underline">
          {showPassword ? "Hide Password" : "Show Password"}
        </button>

        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-xl bg-blue-900 py-3 font-medium text-white hover:bg-blue-800">
          Create Account
        </button>
      </form>
    </div>
  );
};

export default SignUp;
