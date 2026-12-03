
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";
import {jwtDecode} from "jwt-decode";

function Login() {

  const [logindata, setLogindata] = useState({
    email: "",
    password: "",
    role:""
  });

  const navigate = useNavigate();
  const location = useLocation();

  function handlechange(e) {
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }
   const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/api/auth/login", logindata);

            if (response.data.success === true) {
           localStorage.setItem("token", response.data.token)
           const decode=jwtDecode(response.data.token)

              //  alert("Login successful");
           if (decode.role === "Engineer") {
                    navigate("/engineer/dashboard", {
                        state: response.data.user
                 });
                }
                else if (decode.role === "Client") {
                    navigate("/client/dashboard", {
                        state: response.data.user
                    });
                }
            }
        }
        catch (error) {
            console.log(error.response.data);
        }
    };
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <form onSubmit={handleSubmit}
        className="p-8 w-96 shadow-lg bg-white rounded-lg">

        <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">
          SitePulse Login
        </h2>

        <label htmlFor="email" className="text-lg font-semibold">
          Email :
        </label>

        <input type="email" name="email"
          placeholder="Enter your email"
          id="email"
          className="w-full border p-2 rounded mb-2"
          onChange={handlechange}
          required
        />
        <br />
        <label htmlFor="password" className="text-lg font-semibold">
          Password :
        </label>
        <input type="password" name="password"
          placeholder="Enter your password"
          id="password"
          className="w-full border p-2 rounded mb-2"
          onChange={handlechange}
          required
        />

        <br />

        <label htmlFor="role" className="text-lg font-semibold">
          Role :
        </label>

        <select name="role"
          id="role"
          className="w-full border p-2 rounded mb-4"
          onChange={handlechange}
          required
        >
          <option value="">Select Role</option>
          <option value="Engineer">Engineer</option>
          <option value="Client">Client</option>
        </select>

        <button type="submit"
          className="w-full bg-pink-600 text-white text-lg font-semibold p-2 rounded">
          Login
        </button>

        <p className="text-lg font-semibold text-center mt-4 mb-4">
          Don't have an account?
        </p>

        <button type="button"
          onClick={() => navigate("/register")}
          className="w-full bg-blue-400 text-white text-lg font-semibold p-2 rounded">
          Register
        </button>

      </form>
    </div>
  );
}

export default Login;
