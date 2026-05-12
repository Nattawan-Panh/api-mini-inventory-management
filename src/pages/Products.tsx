import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../types";

interface ProductsProps {
  inventory: {
    products: Product[];
    addProduct: (name: string, price: number, quantity: number) => void;
    updateQuantity: (id: number, amount: number) => void;
    deleteProduct: (id: number) => void;
  };
}

function Products({ inventory }: ProductsProps) {
  const { products, addProduct, updateQuantity, deleteProduct } = inventory;

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const productName = name.trim();
    const productPrice = Number(price);
    const productQuantity = Number(quantity);

    if (!productName || productPrice < 0 || productQuantity < 0) {
      alert("Please enter valid product information.");
      return;
    }

    addProduct(productName, productPrice, productQuantity);

    setName("");
    setPrice("");
    setQuantity("");
  };

  return (
    <div>
      <h2 className="mb-6 text-3xl font-bold text-slate-800">
        Product Management
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-4 rounded-2xl bg-white p-6 shadow md:grid-cols-4"
      >
        <input
          type="text"
          placeholder="Product name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          min="0"
          onChange={(event) => setPrice(event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <input
          type="number"
          placeholder="Initial quantity"
          value={quantity}
          min="0"
          onChange={(event) => setQuantity(event.target.value)}
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Add Product
        </button>
      </form>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 shadow-sm outline-none focus:border-blue-500"
        />
      </div>

      <div className="grid gap-4">
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center text-slate-500 shadow">
            No products found.
          </div>
        ) : (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`rounded-2xl p-6 shadow ${
                product.quantity === 0 ? "bg-red-50" : "bg-white"
              }`}
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold text-slate-800">
                      {product.name}
                    </h3>

                    {product.quantity === 0 && (
                      <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-slate-600">
                    Price: ${product.price.toFixed(2)}
                  </p>

                  <p className="text-slate-600">
                    Quantity:{" "}
                    <span className="font-semibold">{product.quantity}</span>
                  </p>

                  <p className="text-slate-600">
                    Stock Value: $
                    {(product.price * product.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => updateQuantity(product.id, 1)}
                    className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
                  >
                    +
                  </button>

                  <button
                    onClick={() => updateQuantity(product.id, -1)}
                    className="rounded-lg bg-yellow-500 px-4 py-2 font-semibold text-white hover:bg-yellow-600"
                  >
                    -
                  </button>

                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Products;