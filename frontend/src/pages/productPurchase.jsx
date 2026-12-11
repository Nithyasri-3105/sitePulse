
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { purchaseschema } from "../components/FormSchema/purchaseschema";
import API from "../components/api";

function ProductPurchase() {
    const navigate = useNavigate();

    const [purchases, setPurchases] = useState([]);
    const [projects, setProjects] = useState([]);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(purchaseschema)
    });

    // Get Engineer Projects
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
        }
    };

    // Get Purchases
    const getPurchases = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/purchases/getmypurchases", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setPurchases(response.data.data);
        }
        catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getProjects();
        getPurchases();
    }, []);

    // Save Purchase
    const onSubmit = async (data) => {
        try {
            const token = localStorage.getItem("token");

            await API.post(
                "/api/purchases/createpurchase",
                {
                    ...data,
                    totalCost: Number(data.quantity) * Number(data.price)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Purchase saved successfully");
            reset();
            getPurchases();
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Purchase saving failed");
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl mx-auto">

            <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">
                Product Purchase Tracking
            </h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label>Select Project</label>
                <select
                    className="w-full border p-2 rounded mb-2"
                    {...register("projectId")}
                >
                    <option value="">Select Project</option>

                    {projects.map((project) => (
                        <option key={project._id} value={project._id}>
                            {project.projectName}
                        </option>
                    ))}
                </select>
                <p className="text-red-500">{errors.projectId?.message}</p>

                <label>Product Name</label>
                <input
                    type="text"
                    className="w-full border p-2 rounded mb-2"
                    placeholder="Enter product name"
                    {...register("productName")}
                />
                <p className="text-red-500">{errors.productName?.message}</p>

                <label>Category</label>
                <input
                    type="text"
                    className="w-full border p-2 rounded mb-2"
                    placeholder="Enter category"
                    {...register("category")}
                />
                <p className="text-red-500">{errors.category?.message}</p>

                <label>Quantity</label>
                <input
                    type="number"
                    className="w-full border p-2 rounded mb-2"
                    {...register("quantity")}
                />
                <p className="text-red-500">{errors.quantity?.message}</p>

                <label>Unit</label>
                <input
                    type="text"
                    className="w-full border p-2 rounded mb-2"
                    {...register("unit")}
                />
                <p className="text-red-500">{errors.unit?.message}</p>

                <label>Price Per Unit</label>
                <input
                    type="number"
                    className="w-full border p-2 rounded mb-2"
                    {...register("price")}
                />
                <p className="text-red-500">{errors.price?.message}</p>

                <label>Purchase Date</label>
                <input
                    type="date"
                    className="w-full border p-2 rounded mb-2"
                    {...register("purchaseDate")}
                />
                <p className="text-red-500">{errors.purchaseDate?.message}</p>

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white font-semibold p-3 rounded-lg mt-4"
                >
                    Save Purchase
                </button>
            </form>

            <h3 className="text-xl font-bold text-blue-700 mt-8 mb-4 text-center">
                Saved Purchase Details
            </h3>

            {purchases.length === 0 ? (
                <p className="text-center">No purchases saved yet.</p>
            ) : (
                purchases.map((purchase) => (
                    <div key={purchase._id} className="border rounded-lg p-4 mb-4">
                        <h4 className="font-bold text-lg">{purchase.productName}</h4>
                        <p><b>Category:</b> {purchase.category}</p>
                        <p><b>Quantity:</b> {purchase.quantity} {purchase.unit}</p>
                        <p><b>Price:</b> ₹{purchase.price}</p>
                        <p><b>Total Cost:</b> ₹{purchase.totalCost}</p>
                        <p><b>Date:</b> {new Date(purchase.purchaseDate).toLocaleDateString("en-IN")}</p>
                    </div>
                ))
            )}

            <div className="flex justify-center gap-4 mt-4">
                <button
                    onClick={() => navigate("/engineer/dashboard/complaints")}
                    className="bg-blue-500 text-white p-3 rounded-lg"
                >
                    Previous
                </button>

                <button
                    onClick={() => navigate("/engineer/dashboard")}
                    className="bg-blue-500 text-white p-3 rounded-lg"
                >
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
}

export default ProductPurchase;
