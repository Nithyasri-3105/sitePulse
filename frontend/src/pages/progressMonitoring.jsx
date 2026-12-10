import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../components/api";

function ProgressMonitoring() {
    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);

    useEffect(() => {
        const getProjects = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get(
                    "/api/projects/clientprojects",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setProjects(response.data.data);
            }
            catch (error) {
                console.log(error);
                alert("Failed to fetch project details");
            }
        };

        getProjects();
    }, []);

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full">

            <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">
                Progress Monitoring
            </h2>

            {projects.length === 0 ? (
                <p className="text-center text-gray-600">
                    No projects found.
                </p>
            ) : (
                projects.map((project) => (
                    <div key={project._id}
                        className="border rounded-lg p-5 mb-5">

                        <p><b>Project Name:</b> {project.projectName}</p>

                        <p><b>Location:</b> {project.location}</p>

                        <p><b>Overall Completion:</b> {project.progress}%</p>

                        <div className="w-full bg-gray-200 rounded-full h-3 my-3">
                            <div
                                className="bg-blue-600 h-3 rounded-full"
                                style={{ width: `${project.progress}%` }}
                            ></div>
                        </div>

                        <p><b>Work Status:</b> {project.status}</p>

                        <p>
                            <b>Expected Completion:</b>{" "}
                            {project.endDate?.slice(0, 10)}
                        </p>

                    </div>
                ))
            )}

            <div className="flex justify-center gap-4 mt-6">

                <button
                    onClick={() => navigate("/client/dashboard")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
                    Back to Dashboard
                </button>

                <button
                    onClick={() => navigate("/client/dashboard/gallery")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
                    Next: Progress Gallery
                </button>

            </div>
        </div>
    );
}

export default ProgressMonitoring;