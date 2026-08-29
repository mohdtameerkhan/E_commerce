import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../Schema/LoginSchema";
import { loginUser } from "../../services/authService";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
//import { useNavigate } from "react-router-dom";


export const LoginForm = () => {
const {login} = useContext(AuthContext)
const[error] = useState('')

const location = useLocation();
const navigate = useNavigate();


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });


///////////// send credential to the login api////////////////
  const onSubmit = async (data) => {
 try{
   const res =  await loginUser(data)
   login(res.data.data)
  //  navigate('/user')
  // const redirectTo = location.state?.from || "/userProfile";
  const redirectTo = location.state?.from || "/";
  navigate(redirectTo, { replace: true });
 }
catch(error){
  console.log("STATUS:", error.response?.status);
  console.log("DATA:", error.response?.data);
}
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg space-y-6"
    >
      <h2 className="text-2xl font-bold text-center">Login</h2>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium mb-2"
        >
          Email
        </label>

        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          className={`w-full px-4 py-2 border rounded-lg outline-none transition ${
            errors.email
              ? "border-red-500 focus:ring-2 focus:ring-red-300"
              : "border-gray-300 focus:ring-2 focus:ring-blue-500"
          }`}
        />

        {errors.email && (
          <p className="text-red-500 text-sm mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium mb-2"
        >
          Password
        </label>

        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          {...register("password")}
          className={`w-full px-4 py-2 border rounded-lg outline-none transition ${
            errors.password
              ? "border-red-500 focus:ring-2 focus:ring-red-300"
              : "border-gray-300 focus:ring-2 focus:ring-blue-500"
          }`}
        />

        {errors.password && (
          <p className="text-red-500 text-sm mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      {error}
      <button
        type="submit"
      
        className="w-full bg-blue-600 cursor-pointer text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
      >
        Login
      </button>
    </form>
  );
};