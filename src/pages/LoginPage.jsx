import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const res = login({ username, password });
    if (res.ok) nav("/");
    else setErr(res.message || "Login failed");
  };

  return (
    <div className="min-h-screen flex bg-white">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-800 p-12 text-white">
        <div className="max-w-md flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-6">ContractPro</h1>
          <h2 className="text-2xl font-semibold mb-4">Welcome back</h2>
          <p className="text-lg text-blue-100 mb-8">
            Sign in to your contract management dashboard
          </p>
          <div className="h-1 w-16 bg-blue-400 mb-8"></div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <h1 className="text-3xl font-bold text-indigo-800">ContractPro</h1>
            <p className="text-gray-600 mt-2">Your contract management solution</p>
          </div>

          <h2 className="text-2xl font-semibold mb-2 text-gray-800">Sign in</h2>
          <p className="text-gray-600 mb-8">
            Enter your credentials to access your account
          </p>

          <form onSubmit={submit}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>
              <a href="#" className="text-sm text-indigo-600 hover:text-indigo-500">
                Forgot password?
              </a>
            </div>

            {err && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                {err}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition"
            >
              Sign in
            </button>
          </form>

          <p className="mt-6 text-xs text-gray-500 text-center">
            Use any username, password: <b>test123</b>
          </p>
        </div>
      </div>
    </div>
  );
}