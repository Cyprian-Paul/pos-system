import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="min-h-screen bg-black/60 p-8">
      <h1 className="text-2xl font-bold mb-6 text-white">Welcome, {user.name || "Cashier"}</h1>
      <div className="grid grid-cols-2 gap-4 max-w-md">
        <button
          onClick={() => navigate("/sale")}
          className="bg-blue-600 text-white rounded-lg py-6 font-semibold"
        >
          New Sale
        </button>
        <button
          onClick={() => navigate("/reports")}
          className="bg-gray-700 text-white rounded-lg py-6 font-semibold"
        >
          Reports
        </button>
        <button
          onClick={() => navigate("/close-shift")}
          className="bg-red-600 text-white rounded-lg py-6 font-semibold col-span-2"
        >
          Close Shift
        </button>
      </div>
    </div>
  );
}
