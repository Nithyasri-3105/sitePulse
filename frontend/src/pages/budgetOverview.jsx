
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../components/api";

function BudgetOverview() {
    const navigate = useNavigate();

    const [budgets, setBudgets] = useState([]);

    useEffect(() => {
        const getBudget = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get(
                    "/api/budget/getclientbudget",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setBudgets(response.data.data);
            }
            catch (error) {
                console.log(error);
                alert("Failed to fetch budget details");
            }
        };

        getBudget();
    }, []);

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full">

            <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">
                Budget Overview
            </h2>

            {budgets.length === 0 ? (
                <p className="text-center">No budget details found.</p>
            ) : (
                budgets.map((budget, index) => (
                    <div key={index} className="border rounded-lg p-5 mb-5">

                        <h3 className="text-xl font-bold text-blue-700 mb-4">
                            {budget.projectName}
                        </h3>

                        <p className="mb-3">
                            <b>Estimated Budget:</b> ₹{budget.estimatedBudget}
                        </p>

                        <p className="mb-3">
                            <b>Total Expenses:</b> ₹{budget.totalExpenses}
                        </p>

                        <p className="mb-3">
                            <b>Remaining Budget:</b> ₹{budget.remainingBudget}
                        </p>

                    </div>
                ))
            )}

            <div className="flex justify-center mt-6">
                <button
                    onClick={() => navigate("/client/dashboard")}
                    className="bg-blue-500 text-white font-semibold p-3 rounded-lg">
                    Back to Dashboard
                </button>
            </div>

        </div>
    );
}

export default BudgetOverview;
