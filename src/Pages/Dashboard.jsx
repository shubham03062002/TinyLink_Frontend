import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { API } from "../Constant/backend_api";
import { Plus, Trash2, Copy, ExternalLink, TrendingUp, Clock } from "lucide-react";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ url: "", code: "" });
  const [creating, setCreating] = useState(false);
  const [copiedCode, setCopiedCode] = useState("");

  // Fetch all links
  const fetchLinks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/links`);
      setLinks(res.data);
    } catch (err) {
      setError("Failed to load links");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.url) {
      setError("URL is required");
      return;
    }

    setCreating(true);
    setError("");

    try {
      const res = await axios.post(`${API}/api/links`, form);
      setForm({ url: "", code: "" });
      await fetchLinks();
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setCreating(false);
    }
  };

  // Delete a link
  const deleteLink = async (code) => {
    if (!confirm("Delete this link?")) return;

    try {
      await axios.delete(`${API}/api/links/${code}`);
      await fetchLinks();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(`${API}/${code}`);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  };

  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with Stats */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600">Manage your shortened links</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Links</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{links.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <ExternalLink className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Clicks</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalClicks}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-xl">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Avg. Clicks</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {links.length ? Math.round(totalClicks / links.length) : 0}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Create Link Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Plus className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Create Short Link
            </h2>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-600 text-sm font-medium">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Long URL
              </label>
              <input
                type="text"
                placeholder="https://example.com/your-long-url"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Code (Optional)
              </label>
              <input
                type="text"
                placeholder="my-custom-code"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                maxLength={8}
              />
              <p className="text-xs text-gray-500 mt-1">6-8 characters recommended</p>
            </div>

            <button
              onClick={handleSubmit}
              disabled={creating}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {creating ? "Creating..." : "Create Link"}
            </button>
          </div>
        </div>

        {/* Links Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">Your Links</h2>
          </div>

          {loading && (
            <div className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading links...</p>
            </div>
          )}

          {!loading && links.length === 0 && (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                <ExternalLink className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600 font-medium">No links created yet</p>
              <p className="text-gray-500 text-sm mt-1">Create your first short link above</p>
            </div>
          )}

          {/* Desktop Table View */}
          {!loading && links.length > 0 && (
            <>
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Code
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Original URL
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Clicks
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Last Clicked
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {links.map((link) => (
                      <tr key={link.code} className="hover:bg-gray-50 transition-colors duration-150">
                        <td className="px-6 py-4">
                          <Link
                            to={`/code/${link.code}`}
                            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                          >
                            {link.code}
                          </Link>
                        </td>
                        <td className="px-6 py-4 max-w-xs truncate text-gray-700">
                          {link.url}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-700">
                            {link.clicks}
                          </span>
                        </td>
                        {console.log(link)}
                        <td className="px-6 py-4 text-center text-sm text-gray-600">
                          {link.lastclicked
                            ? new Date(link.lastclicked).toLocaleString()
                            : "Never"}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => copyToClipboard(link.code)}
                              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                              title="Copy link"
                            >
                              <Copy className={`w-4 h-4 ${copiedCode === link.code ? 'text-green-600' : ''}`} />
                            </button>
                            <button
                              onClick={() => deleteLink(link.code)}
                              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                              title="Delete link"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="lg:hidden divide-y divide-gray-100">
                {links.map((link) => (
                  <div key={link.code} className="p-6 hover:bg-gray-50 transition-colors duration-150">
                    <div className="flex items-start justify-between mb-3">
                      <Link
                        to={`/code/${link.code}`}
                        className="font-bold text-lg text-blue-600 hover:text-blue-700"
                      >
                        {link.code}
                      </Link>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-700">
                        {link.clicks} clicks
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 truncate mb-3">{link.url}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {link.lastclicked
                          ? `Last: ${new Date(link.lastclicked).toLocaleDateString()}`
                          : "Never clicked"}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => copyToClipboard(link.code)}
                          className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                        >
                          <Copy className={`w-4 h-4 ${copiedCode === link.code ? 'text-green-600' : ''}`} />
                        </button>
                        <button
                          onClick={() => deleteLink(link.code)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}