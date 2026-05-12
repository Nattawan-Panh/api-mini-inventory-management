import { NavLink, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import { useInventory } from "./hooks/useInventory";

function App() {
  const inventory = useInventory();

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold text-slate-800">
            Mini Inventory Management
          </h1>

          <div className="flex gap-3">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 font-medium ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/products"
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 font-medium ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              Products
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Routes>
          <Route path="/" element={<Dashboard inventory={inventory} />} />
          <Route path="/products" element={<Products inventory={inventory} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;