
import { Outlet, useNavigate } from "react-router-dom";
import API from "../components/api";
import { useEffect, useState } from "react";

function EngineerDashboard() {
const navigate = useNavigate();
    const [clientdata, setClientdata] = useState([]);

    useEffect(() => {
        const getdata = async () => {
            try {
              const token = localStorage.getItem("token");
             // console.log(token);
                const response = await API.get("/api/users/getclients",{
                  headers:{
              Authorization: `Bearer ${token}`  
            }
                });
                

                if (response.data.success === true) {
                    setClientdata(response.data.data);
                }
                else {
                    console.log(response.data.message);
                }
            }
            catch (error) {
                console.error(error.response.data);
            }
        };

        getdata();
    }, []);
  return (
    <div className="min-h-screen p-6 flex flex-col items-center">

      <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">
        Engineer Dashboard!!
      </h2>

      <div className="flex justify-center items-center  gap-4  mb-8">

        <button onClick={() => navigate("/engineer/dashboard/projects")}
          className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
          My Projects
        </button>

        <button onClick={() => navigate("/engineer/dashboard/create-project")}
          className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
          Create Project
        </button>

        <button onClick={() => navigate("/engineer/dashboard/complaints")}
          className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
          Complaint Management
        </button>

        <button onClick={() => navigate("/engineer/dashboard/purchases")}
          className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
          Product Purchase
        </button>

        <button onClick={() => navigate("/")}
          className="bg-red-500 text-white font-semibold p-3 rounded-lg">
          Logout
        </button>

        {/*<button onClick={checkendpoint}>button</button>*/}

      </div>


      <div className="bg-white p-6 rounded-lg w-full max-w-5xl mb-8">

                <h3 className="text-2xl font-bold text-blue-700 mb-4">
                    Client Details
                </h3>

                <table className="w-full border-collapse border">

                    <thead>
                        <tr>
                            <th className="border p-2">S.No</th>
                            <th className="border p-2">User ID</th>
                            <th className="border p-2">Name</th>
                            <th className="border p-2">Email</th>
                            <th className="border p-2">Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        {clientdata.map((client, index) => (
                            <tr key={client._id}>
                                <td className="border p-2">{index + 1}</td>
                                <td className="border p-2">{client._id}</td>
                                <td className="border p-2">{client.name}</td>
                                <td className="border p-2">{client.email}</td>
                                <td className="border p-2">{client.role}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>


      <div className="bg-white p-6 rounded-lg  w-full max-w-5xl">
        <Outlet />
      </div>

    </div>
  );
}

export default EngineerDashboard;
