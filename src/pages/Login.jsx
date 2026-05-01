import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [isRegister, setIsRegister] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // VALIDATION
  const validate = () => {
    let newErrors = {};

    if (isRegister && !form.name.trim())
      newErrors.name = "Name is required";

    if (!form.email.trim()) newErrors.email = "Email is required";

    if (isRegister && !form.phone.trim())
      newErrors.phone = "Phone is required";

    if (!form.password)
      newErrors.password = "Password is required";
    else if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (isRegister && form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    return newErrors;
  };

  // REGISTER
  const handleRegister = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    localStorage.setItem("userData", JSON.stringify(form));

    alert("Registered Successfully!");

    // reset form
    setForm({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });

    setIsRegister(false);
  };

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const stored = JSON.parse(localStorage.getItem("userData"));

    if (!stored) {
      alert("Please register first!");
      return;
    }

    if (
      form.email === stored.email &&
      form.password === stored.password
    ) {
      localStorage.setItem("user", stored.name);
      navigate("/home");
    } else {
      setErrors({ password: "Invalid email or password" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <form
        onSubmit={isRegister ? handleRegister : handleLogin}
        className="bg-gray-800 p-8 rounded-xl w-full max-w-md"
      >
        <h2 className="text-white text-2xl mb-6 text-center">
          {isRegister ? "Register" : "Login"}
        </h2>

        {/* NAME */}
        {isRegister && (
          <>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full p-3 mb-1 rounded bg-gray-700 text-white"
            />
            <p className="text-red-400 text-sm">{errors.name}</p>
          </>
        )}

        {/* EMAIL */}
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-3 mb-1 rounded bg-gray-700 text-white mt-3"
        />
        <p className="text-red-400 text-sm">{errors.email}</p>

        {/* PHONE */}
        {isRegister && (
          <>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full p-3 mb-1 rounded bg-gray-700 text-white mt-3"
            />
            <p className="text-red-400 text-sm">{errors.phone}</p>
          </>
        )}

        {/* PASSWORD */}
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full p-3 mb-1 rounded bg-gray-700 text-white mt-3"
        />
        <p className="text-red-400 text-sm">{errors.password}</p>

        {/* CONFIRM PASSWORD */}
        {isRegister && (
          <>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full p-3 mb-1 rounded bg-gray-700 text-white mt-3"
            />
            <p className="text-red-400 text-sm">
              {errors.confirmPassword}
            </p>
          </>
        )}

        {/* BUTTON */}
        <button className="w-full bg-blue-600 mt-5 text-white py-3 rounded">
          {isRegister ? "Register" : "Login"}
        </button>

        {/* TOGGLE */}
        <p className="text-gray-300 text-center mt-4">
          {isRegister ? "Already registered?" : "New user?"}
          <span
            onClick={() => {
              setIsRegister(!isRegister);
              setErrors({});
            }}
            className="text-blue-400 cursor-pointer ml-2"
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;