
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { complaintschema } from "../components/FormSchema/complaintschema";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api";

function ComplaintManagement() {
    const navigate = useNavigate();

    const [complaints, setComplaints] = useState([]);
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(complaintschema)
    });

    // Get Engineer Complaints
    const getComplaints = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/complaints/getcomplaints",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setComplaints(response.data.data);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getComplaints();
    }, []);

    // Select Complaint
    const handleComplaint = (complaint) => {
        setSelectedComplaint(complaint);

        reset({
            complaintTitle: complaint.title,
            response: complaint.response || "",
            status: complaint.status || "Pending",
            resolution: complaint.resolution || ""
        });
    };

    // Update Complaint
    const onSubmit = async (data) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.put(
                "/api/complaints/updatecomplaint",
                {
                    complaintId: selectedComplaint._id,
                    response: data.response,
                    status: data.status,
                    resolution: data.resolution
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setSelectedComplaint(null);
            reset();
            getComplaints();

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert("Complaint update failed");
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-3xl mx-auto">

            <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">
                Complaint Management
            </h2>

            {/* Complaint List */}

            <h3 className="text-xl font-bold mb-4">
                Client Complaints
            </h3>

            {complaints.length === 0 ? (
                <p className="text-gray-500 text-center mb-6">
                    No complaints available
                </p>
            ) : (
                <div className="space-y-4 mb-6">
                    {complaints.map((complaint) => (
                        <div
                            key={complaint._id}
                            className="border p-4 rounded-lg"
                        >
                            <p>
                                <b>Title:</b> {complaint.title}
                            </p>

                            <p>
                                <b>Category:</b> {complaint.category}
                            </p>

                            <p>
                                <b>Description:</b> {complaint.description}
                            </p>

                            <p>
                                <b>Client:</b> {complaint.clientId?.name}
                            </p>

                            <p>
                                <b>Project:</b> {complaint.projectId?.projectName}
                            </p>

                            <p>
                                <b>Status:</b> {complaint.status}
                            </p>

                            <button
                                type="button"
                                onClick={() => handleComplaint(complaint)}
                                className="bg-blue-500 text-white p-2 rounded mt-3"
                            >
                                Handle Complaint
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Response Form */}

            {selectedComplaint && (
                <form onSubmit={handleSubmit(onSubmit)}>

                    <h3 className="text-xl font-bold text-blue-700 mb-4">
                        Update Complaint
                    </h3>

                    <label className="font-semibold">
                        Complaint Title
                    </label>

                    <input
                        type="text"
                        readOnly
                        className="w-full border p-2 rounded mb-2 bg-gray-100"
                        {...register("complaintTitle")}
                    />

                    <p className="text-red-500 text-sm">
                        {errors.complaintTitle?.message}
                    </p>

                    <br />

                    <label className="font-semibold">
                        Engineer Response
                    </label>

                    <textarea
                        placeholder="Enter response"
                        className="w-full border p-2 rounded mb-2"
                        {...register("response")}
                    />

                    <p className="text-red-500 text-sm">
                        {errors.response?.message}
                    </p>

                    <br />

                    <label className="font-semibold">
                        Complaint Status
                    </label>

                    <select
                        className="w-full border p-2 rounded mb-2"
                        {...register("status")}
                    >
                        <option value="">Select Status</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>

                    <p className="text-red-500 text-sm">
                        {errors.status?.message}
                    </p>

                    <br />

                    <label className="font-semibold">
                        Resolution Remarks
                    </label>

                    <textarea
                        placeholder="Enter resolution remarks"
                        className="w-full border p-2 rounded mb-2"
                        {...register("resolution")}
                    />

                    <p className="text-red-500 text-sm">
                        {errors.resolution?.message}
                    </p>

                    <br />

                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white font-semibold p-3 rounded-lg"
                    >
                        Update Complaint
                    </button>

                </form>
            )}

            <div className="flex justify-center gap-4 mt-6">

                <button
                    onClick={() => navigate("/engineer/dashboard")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg"
                >
                    Back to Dashboard
                </button>

                <button
                    onClick={() => navigate("/engineer/dashboard/purchases")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg"
                >
                    Next: Product Purchase
                </button>

            </div>
        </div>
    );
}

export default ComplaintManagement;
