import { useEffect, useState } from "react";
import api from "../lib/api.js";

export default function Reports() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    api.get("/reports/daily").then(({ data }) => setReport(data));
  }, []);

  if (!report) return <p className="p-8 text-white">Loading report...</p>;

  return (
    <div className="min-h-screen bg-black/60 p-8">
      <h1 className="text-2xl font-bold mb-4 text-white">Daily Sales Report</h1>
      <div className="bg-white rounded-lg shadow p-4 max-w-md">
        <p>Total revenue: {report.totalRevenue}</p>
        <p>Total transactions: {report.totalTransactions}</p>
      </div>
    </div>
  );
}
