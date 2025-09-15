
import { useContext, useState, useRef, useEffect } from "react";
import { AuthContext } from "../contexts/AuthContext";
import {
  User,
  Settings,
  HelpCircle,
  LogOut,
  UploadCloud,
} from "lucide-react";

export default function Topbar({ onUpload }) {
  const { logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex items-center gap-4 p-4 bg-indigo-600 rounded mt-2 relative">
      <div className="flex items-center gap-3" ref={dropdownRef}>
        <button
          onClick={onUpload}
          className="flex items-center gap-2 px-3 py-1 bg-black text-white rounded hover:bg-gray-800 transition font-semibold"
        >
          <UploadCloud size={16} /> Upload files
        </button>

        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 transition ml-2"
        >
          <img
            src="https://ui-avatars.com/api/?name=John+Doe"
            alt="User"
            className="w-8 h-8 rounded-full"
          />
        </button>

        {open && (
          <div className="absolute left-0 top-full mt-2 w-56 bg-white border rounded-lg shadow-md py-2 z-10">
            <div className="px-4 py-2 text-sm border-b">
              <p className="font-medium">John Doe</p>
              <p className="text-gray-500 text-xs">john.doe@company.com</p>
            </div>
            <button className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-indigo-500 hover:text-white transition">
              <User size={16} /> Profile
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-indigo-500 hover:text-white transition">
              <Settings size={16} /> Settings
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-indigo-500 hover:text-white transition">
              <HelpCircle size={16} /> Help & Support
            </button>
            <button
              onClick={logout}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-indigo-500 hover:text-white transition"
            >
              <LogOut size={16} /> Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

