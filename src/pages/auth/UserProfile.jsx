
import { useAuth } from "../../hooks/useAuth";

//import {   useNavigate } from "react-router-dom";


export const UserProfile = () => {
  const { user, logout, loading} = useAuth();
 //const navigate = useNavigate();

  const handleLogout =  () => {
  
    logout();
  
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
       {loading}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">

        {/* Avatar */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-black text-white flex items-center justify-center text-2xl font-bold">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <h1 className="mt-4 text-xl font-semibold text-gray-800">
            {user.name}
          </h1>

          <p className="text-gray-500 text-sm">
            {user.email || "No email provided"}
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="mt-6 w-full cursor-pointer bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
};