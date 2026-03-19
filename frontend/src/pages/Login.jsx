import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export const Login = () => {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8000/user/login",
        loginData
      );

      if (res.data.success) {
        localStorage.setItem("accessToken", res.data.accessToken);
        // localStorage.setItem("refreshToken", res.data.refressToken);

        alert(res.data.message);

        navigate("/home"); 
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-md bg-white px-6 pt-10 pb-8 shadow-xl sm:rounded-xl sm:px-10">
      <div className="w-full">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-gray-900">
            Sign in
          </h1>
          <p className="mt-2 text-gray-500">
            Sign in below to access your account
          </p>
        </div>

        <div className="mt-5">
          <form onSubmit={handleSubmit}>
            
            <div className="relative mt-6">
              <input
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="peer mt-1 w-full border-b-2 border-gray-300 px-0 py-1 placeholder:text-transparent focus:border-gray-500 focus:outline-none"
              />
              <label className="absolute top-0 left-0 -translate-y-1/2 text-sm text-gray-800">
                Email Address
              </label>
            </div>

            <div className="relative mt-6">
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleChange}
                placeholder="Password"
                className="peer mt-1 w-full border-b-2 border-gray-300 px-0 py-1 placeholder:text-transparent focus:border-gray-500 focus:outline-none"
              />
              <label className="absolute top-0 left-0 -translate-y-1/2 text-sm text-gray-800">
                Password
              </label>
            </div>

            <div className="my-6">
              <button
                type="submit"
                className="w-full rounded-md bg-black px-3 py-4 text-white hover:bg-gray-800"
              >
                Sign in
              </button>
            </div>

            <p className="text-center text-sm text-gray-500">
              Don't have an account?
              <Link
                to="/"
                className="ml-1 font-semibold text-gray-600 hover:underline"
              >
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};