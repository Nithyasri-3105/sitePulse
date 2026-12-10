
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectupdateschema } from "../components/FormSchema/projectupdateschema";
import API from "../components/api";

function MyProjects() {
    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(projectupdateschema)
    });

    // Get Projects
    const getProjects = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/projects/myprojects", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProjects(response.data.data);
        }
        catch (error) {
            console.log(error);
            alert("Failed to fetch projects");
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getProjects();
    }, []);

    // Update Project
    const updateProject = async (data, project) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.put(
                "/api/projects/updateproject",
                {
                    projectId: project._id,
                    progress: data.progress,
                    status: data.status,
                    endDate: data.endDate
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            getProjects();
            reset();

        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Project update failed");
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">

            <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">
                My Projects
            </h2>

            {loading ? (
                <p className="text-center">Loading projects...</p>
            ) : projects.length === 0 ? (
                <p className="text-gray-600 text-center mb-6">
                    No projects added yet.
                </p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {projects.map((project) => (
                        <div key={project._id}
                            className="border rounded-lg p-5 shadow">

                            <h3 className="text-xl font-bold text-blue-700 mb-3">
                                {project.projectName}
                            </h3>

                            <p><b>Client Email:</b> {project.clientEmail}</p>
                            <p><b>Location:</b> {project.location}</p>
                            <p><b>Start Date:</b> {project.startDate?.slice(0, 10)}</p>
                            <p><b>Budget:</b> ₹{project.budget}</p>
                            <p><b>Description:</b> {project.description}</p>

                            <hr className="my-4" />

                            <h4 className="font-bold text-lg text-blue-700 mb-3">
                                Update Project Progress
                            </h4>

                            <form onSubmit={handleSubmit((data) => updateProject(data, project))}>

                                <label>Progress (%)</label>
                                <input
                                    type="number"
                                    className="w-full border p-2 rounded mb-2"
                                    {...register("progress")}
                                />
                                <p className="text-red-500 text-sm">
                                    {errors.progress?.message}
                                </p>

                                <label>Work Status</label>
                                <select
                                    className="w-full border p-2 rounded mb-2"
                                    {...register("status")}
                                >
                                    <option value="">Select Status</option>
                                    <option value="Not Started">Not Started</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                    <option value="On Hold">On Hold</option>
                                </select>
                                <p className="text-red-500 text-sm">
                                    {errors.status?.message}
                                </p>

                                <label>Expected Completion Date</label>
                                <input
                                    type="date"
                                    className="w-full border p-2 rounded mb-2"
                                    {...register("endDate")}
                                />
                                <p className="text-red-500 text-sm">
                                    {errors.endDate?.message}
                                </p>

                                <button
                                    type="submit"
                                    className="w-full bg-green-600 text-white font-semibold p-3 rounded-lg mt-3"
                                >
                                    Update Project
                                </button>

                            </form>

                        </div>
                    ))}

                </div>
            )}

            <div className="flex justify-center gap-5 mt-6">

                <button
                    onClick={() => navigate("/engineer/dashboard/create-project")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
                    Create New Project
                </button>

                <button
                    onClick={() => navigate("/engineer/dashboard")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
                    Back to Dashboard
                </button>

            </div>

        </div>
    );
}

export default MyProjects;
