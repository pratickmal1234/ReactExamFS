import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

     if (!formData.name.trim()) {
      alert("Name is required!");
    } else if (formData.name.length < 3) {
      alert("Name should be more than 3 characters");
    }

    if (!formData.email.trim()) {
     alert("Email is required!");
    }

     if (!formData.password.trim()) {
   alert("Password is required!");
    } else if (formData.name.password < 8) {
      alert("Password should be more than 8 characters");
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/user/register",
        formData
      );
// console.log(res);

      if (res.data.success) {
        alert(res.data.message);
        navigate("/login");
      }
    } catch (error) {
      // console.log(error);
      
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="bg-gray-100 flex h-screen items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="bg-white shadow-md rounded-md p-6">
          <img
            className="mx-auto h-12 w-auto"
            src="https://www.svgrepo.com/show/499664/user-happy.svg"
            alt=""
          />

          <h2 className="my-3 text-center text-3xl font-bold text-gray-900">
            Sign up for an account
          </h2>

          <form className="space-y-6" onSubmit={handleSubmit}>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Username
              </label>
              <input
                name="name"   
                value={formData.name}
                onChange={handleChange}
                type="text"
                required
                className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"   // ✅ FIXED (was email-address ❌)
                required
                className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                name="password"
                value={formData.password}
                onChange={handleChange}
                type="password"
                required
                className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-sky-400 text-white py-2 rounded-md hover:bg-sky-500"
            >
              Register Account
            </button>

            <p className="text-center text-sm text-gray-500">
              You have an account?
              <Link
                to="/login"
                className="font-semibold text-gray-600 ml-1 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};