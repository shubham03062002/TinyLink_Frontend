import { useEffect, useState } from "react";
import axios from "axios";
import { API } from "../Constant/backend_api";

export default function Health() {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API}/healthz`)
      .then((res) => setData(res.data))
      .catch(() => setError("Server unreachable"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-6">Checking server health...</p>;

  if (error)
    return (
      <div className="p-6 text-red-500 font-semibold">
        {error}
      </div>
    );

  return (
    <div className="p-6 space-y-3">
      <h1 className="text-3xl font-bold mb-4">Health Check</h1>

      <div className="bg-white p-5 rounded shadow">
        <p><strong>Status:</strong> OK</p>
        <p><strong>Version:</strong> {data.version}</p>
      </div>
    </div>
  );
}
