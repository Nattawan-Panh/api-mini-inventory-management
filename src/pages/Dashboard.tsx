import type { Product } from "../types";

interface DashboardProps {
  inventory: {
    products: Product[];
    totalProducts: number;
    totalStockValue: number;
    outOfStockCount: number;
  };
}

function Dashboard({ inventory }: DashboardProps) {
  const { totalProducts, totalStockValue, outOfStockCount } = inventory;

  return (
    <div>
      <h2 className="mb-6 text-3xl font-bold text-slate-800">Dashboard</h2>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-slate-500">Total Products</p>
          <h3 className="mt-3 text-4xl font-bold text-blue-600">
            {totalProducts}
          </h3>
          <p className="mt-2 text-slate-500">Product types in inventory</p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-slate-500">
            Total Stock Value
          </p>
          <h3 className="mt-3 text-4xl font-bold text-green-600">
            ${totalStockValue.toFixed(2)}
          </h3>
          <p className="mt-2 text-slate-500">Calculated from price × quantity</p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm font-medium text-slate-500">Out of Stock</p>
          <h3 className="mt-3 text-4xl font-bold text-red-600">
            {outOfStockCount}
          </h3>
          <p className="mt-2 text-slate-500">Products with zero quantity</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;