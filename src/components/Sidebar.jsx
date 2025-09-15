
// import { useState } from "react";
// import { NavLink } from "react-router-dom";
// import { Menu, X } from "lucide-react";

// export default function Sidebar() {
//   const [open, setOpen] = useState(false);
//   const navs = ["Contracts", "Insights", "Reports", "Settings",];

//   return (
//     <>
//       <div className="md:hidden flex items-center justify-between p-4 bg-white shadow">
//         <div className="font-bold text-lg text-indigo-600">SaaS Contracts</div>
//         <button
//           onClick={() => setOpen(!open)}
//           className="p-2 rounded-md border hover:bg-gray-100"
//         >
//           {open ? <X size={22} /> : <Menu size={22} />}
//         </button>
//       </div>
//       <aside
//         className={`fixed md:static top-0 left-0 h-full md:h-auto w-64 bg-white border-r shadow-md md:shadow-none transform transition-transform duration-300 z-40 ${
//           open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
//         }`}
//       >
//         <div className="p-4 border-b md:border-none">
//           <div className="mb-6 font-bold text-lg text-indigo-600">
//             SaaS Contracts
//           </div>
//           <nav className="flex flex-col space-y-2">
//             {navs.map((n) => (
//               <NavLink
//                 key={n}
//                 to="/"
//                 className={({ isActive }) =>
//                   `block px-4 py-2 rounded-md transition-colors mt-2 ${
//                     isActive
//                       ? "bg-indigo-700 text-white font-medium"
//                       : "hover:bg-indigo-700 hover:text-white text-black"
//                   }`
//                 }
//               >
//                 {n}
//               </NavLink>
//             ))}
//             <NavLink
//                 to="/uploads"
//                 className="bg-indigo-700 text-white font-medium block px-4 py-2 rounded-md transition-colors"
//               >
//                Uploads
//               </NavLink>
//           </nav>
//         </div>
//       </aside>
//       {open && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-30 md:hidden"
//           onClick={() => setOpen(false)}
//         ></div>
//       )}
//     </>
//   );
// }

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const navs = ["Contracts", "Insights", "Reports", "Settings"];

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white shadow">
        <div className="font-bold text-lg text-indigo-600">SaaS Contracts</div>
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-md border hover:bg-gray-100"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full md:h-auto w-64 bg-white border-r shadow-md md:shadow-none transform transition-transform duration-300 z-40 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-4 border-b md:border-none">
          <div className="mb-6 font-bold text-lg text-indigo-600">
            SaaS Contracts
          </div>
          <nav className="flex flex-col space-y-2">
            {navs.map((n) => (
              <NavLink
                key={n}
                to="/"
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-md transition-colors mt-2 ${
                    isActive
                      ? "bg-indigo-700 text-white font-medium"
                      : "hover:bg-indigo-700 hover:text-white text-black"
                  }`
                }
              >
                {n}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 md:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </>
  );
}
