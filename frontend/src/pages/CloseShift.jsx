import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api.js";

export default function CloseShift() {
  const [cashCount, setCashCount] = useState("");
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  async function handleClose() {
    const shiftId = localStorage.getItem("shiftId");
    const { data } = await api.post(`/shifts/${shiftId}/close`, { cashCount: Number(cashCount) });
    setResult(data);
  }

  function logout() {
    localStorage.clear();
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-black/60 p-8 flex justify-center">
      <div className="bg-white p-6 rounded-lg shadow w-96">
        <h1 className="text-xl font-bold mb-4">Close Shift</h1>
        {!result ? (
          <>
            <input
              type="number"
              placeholder="Counted cash amount"
              value={cashCount}
              onChange={(e) => setCashCount(e.target.value)}
              className="border rounded px-3 py-2 w-full mb-4"
            />
            <button onClick={handleClose} className="w-full bg-red-600 text-white rounded py-2">
              Close Shift
            </button>
          </>
        ) : (
          <>
            <p>Expected cash: {result.expectedCash}</p>
            <p>Counted cash: {result.cashCount}</p>
            <p>Variance: {result.variance}</p>
            <button onClick={logout} className="mt-4 w-full bg-gray-700 text-white rounded py-2">
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
