
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { clientcomplaintschema } from "../components/FormSchema/clientcomplaintschema";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api";

function ClientComplaints() {
    

    const [complaints, setComplaints] = useState([]);
    const [engineers, setEngineers] = useState([]);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(clientcomplaintschema),
        defaultValues: { rating: "5" }
    });

    // Get Client Complaints
    const getComplaints = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/complaints/getclientcomplaints",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setComplaints(response.data.data);
        }
        catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getComplaints();
    }, []);

    useEffect(() => {
    const getEngineers = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/complaints/getengineers",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setEngineers(response.data.data);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    getEngineers();
}, []);

    // Submit Complaint
    const onSubmit = async (data) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/complaints/createcomplaint",
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Complaint submitted successfully");
reset({
    category: "",
    engineerId: "",
    title: "",
    description: "",
    rating: "5"
});

            getComplaints();
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Complaint submission failed");
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl mx-auto">

            <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">
                Complaints & Feedback
            </h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label className="text-lg font-semibold">Complaint Category</label>
                <select {...register("category")}
                    className="w-full border p-2 rounded mb-2">
                    <option value="">Select Category</option>
                    <option value="Construction Quality">Construction Quality</option>
                    <option value="Delay">Delay</option>
                    <option value="Material">Material</option>
                    <option value="Other">Other</option>
                </select>
                <p className="text-red-500 text-sm">{errors.category?.message}</p>
                <br />

                <label>Choose Engineer</label>

<select
    {...register("engineerId")}
    className="w-full border p-2 rounded mb-2"
>
    <option value="">Select Engineer Email</option>

    {engineers.map((engineer) => (
        <option key={engineer._id} value={engineer._id}>
            {engineer.email}
        </option>
    ))}
</select>

<p className="text-red-500 text-sm">
    {errors.engineerId?.message}
</p>

                <label className="text-lg font-semibold">Complaint Title</label>
                <input type="text" placeholder="Enter complaint title"
                    className="w-full border p-2 rounded mb-2"
                    {...register("title")} />
                <p className="text-red-500 text-sm">{errors.title?.message}</p>
                <br />

                <label className="text-lg font-semibold">Description</label>
                <textarea placeholder="Enter description"
                    className="w-full border p-2 rounded mb-2"
                    {...register("description")} />
                <p className="text-red-500 text-sm">{errors.description?.message}</p>
                <br />

                <label className="text-lg font-semibold">Feedback Rating</label>
                <select {...register("rating")}
                    className="w-full border p-2 rounded mb-2">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>
                <p className="text-red-500 text-sm">{errors.rating?.message}</p>
                <br />

                <button type="submit"
                    className="w-full bg-blue-500 text-white font-semibold p-3 rounded-lg">
                    Submit Complaint
                </button>
            </form>

            {/* Complaint Status */}
            <h3 className="text-xl font-bold text-blue-700 mt-6 mb-4 text-center">
                Complaint Status
            </h3>

            {complaints.length === 0 ? (
                <p className="text-center text-gray-600">
                    No complaints submitted yet.
                </p>
            ) : (
                complaints.map((complaint) => (
                    <div key={complaint._id}
                        className="border rounded-lg p-4 mb-4">

                        <h4 className="font-bold text-lg">
                            {complaint.title}
                        </h4>

                        <p><b>Category:</b> {complaint.category}</p>
                        <p>
    <b>Engineer:</b> {complaint.engineerId?.email || "Not available"}
</p>

                        <p><b>Description:</b> {complaint.description}</p>

                        <p><b>Engineer Response:</b> {complaint.response || "No response yet"}</p>

                        <p><b>Resolution:</b> {complaint.resolution || "Not resolved yet"}</p>

                        <p className="mt-2">
                            <b>Status:</b>{" "}
                            <span className={
                                complaint.status === "Resolved"
                                    ? "text-green-600 font-bold"
                                    : complaint.status === "In Progress"
                                        ? "text-blue-600 font-bold"
                                        : "text-orange-500 font-bold"
                            }>
                                {complaint.status}
                            </span>
                        </p>

                    </div>
                ))
            )}

            <div className="flex justify-center gap-3 flex-wrap mt-5">

                <button onClick={() => navigate("/client/dashboard/budget")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
                    Previous
                </button>

                <button onClick={() => navigate("/client/dashboard")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
                    Dashboard
                </button>

                <button onClick={() => navigate("/client/dashboard/milestones-documents")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
                    Next: Milestones & Documents
                </button>

            </div>
        </div>
    );
}

export default ClientComplaints;
