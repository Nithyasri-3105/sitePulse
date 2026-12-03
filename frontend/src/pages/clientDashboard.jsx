import { useState } from "react";
import {useNavigate, Outlet } from "react-router-dom";
import API from "../components/api";
import { useEffect } from "react";

function ClientDashboard() {
  const navigate = useNavigate();


  const [clientdata, setClientdata] = useState({});

  useEffect(() => {
    const getdata = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/api/users/getclientbyid", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
//console.log(response.data.data);
        if (response.data.success === true) {
          setClientdata(response.data.data);
        }
      }
      catch (error) {
        console.log(error.response.data);
      }
    };

    getdata();
  }, []);


  return (
    <div className="min-h-screen bg-800 p-6 flex flex-col items-center">

       <h2 className="text-3xl font-bold  text-center mb-4">
        Client Dashboard
      </h2>

      <p className=" text-lg mb-8">
        Welcome, {clientdata.name}
      </p>

     
      <div className="bg-white p-6 rounded-lg w-full max-w-5xl mb-8">
        <h3 className="text-xl font-bold mb-4">
          My Details
        </h3>

        <p><b>Name:</b> {clientdata.name}</p>
        <p><b>Email:</b> {clientdata.email}</p>
    
        <p><b>Role:</b> {clientdata.role}</p>
      </div>

      <div className="flex justify-center items-center flex-wrap gap-4 w-full mb-8">

        <button onClick={() => navigate("/client/dashboard/progress")}
          className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
          Progress Monitoring
        </button>

        <button onClick={() => navigate("/client/dashboard/gallery")}
          className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
          Progress Gallery
        </button>

        <button onClick={() => navigate("/client/dashboard/budget")}
          className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
          Budget Overview
        </button>

        <button onClick={() => navigate("/client/dashboard/complaints")}
          className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
          Complaints & Feedback
        </button>

        <button onClick={() => navigate("/client/dashboard/milestones-documents")}
          className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
          Milestones & Documents
        </button>

        <button onClick={() => navigate("/")}
          className="bg-red-500 text-white font-semibold p-3 rounded-lg">
          Logout
        </button>

      </div>

      <div className="bg-white p-6 rounded-lg w-full max-w-5xl">
        <Outlet/>
      </div>

    </div>
  );
}

export default ClientDashboard;