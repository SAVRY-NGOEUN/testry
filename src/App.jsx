import { useState } from "react";
import Swal from "sweetalert2";

function App() {

  const [products, setProduct] = useState([
    {
      id: 1,
      pname: "iPhone 12 Pro Max",
      price: 2000,
      category: "Phone",
    },
  ]);

  const [pname, setPname] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const [editId, setEditId] = useState(null);

  const saveProduct = () => {
    // Validation
    if (pname === "" || price === "" || category === "") {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please enter all product information!",
        confirmButtonText: "OK",
      });

      return;
    }

    if (editId !== null) {
      const updatedProducts = products.map((product) => {
        if (product.id === editId) {
          return {
            ...product,
            pname: pname,
            price: Number(price),
            category: category,
          };
        }

        return product;
      });

      setProduct(updatedProducts);

      setEditId(null);

      setPname("");
      setPrice("");
      setCategory("");

      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Product has been updated successfully.",
        confirmButtonText: "OK",
      });
    }

    else {
      const newProduct = {
        id: Date.now(),
        pname: pname,
        price: Number(price),
        category: category,
      };

      setProduct([...products, newProduct]);

      // Clear Form
      setPname("");
      setPrice("");
      setCategory("");

      // Success Alert
      Swal.fire({
        icon: "success",
        title: "Added!",
        text: "Product has been added successfully.",
        confirmButtonText: "OK",
      });
    }
  };

  const editProduct = (product) => {
    setPname(product.pname);
    setPrice(product.price);
    setCategory(product.category);

    setEditId(product.id);
  };

  const deleteProduct = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will not be able to recover this product!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        const newProducts = products.filter(
          (product) => product.id !== id
        );

        setProduct(newProducts);

        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Product has been deleted.",
          confirmButtonText: "OK",
        });
      }
    });
  };

  const cancelEdit = () => {
    setPname("");
    setPrice("");
    setCategory("");
    setEditId(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            Product Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your products with CRUD application
          </p>
        </div>

        {/* Form Card */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-800">
              {editId !== null ? "Edit Product" : "Add Product"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter product information below
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {/* Product Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Product Name
              </label>

              <input
                type="text"
                placeholder="Enter product name"
                value={pname}
                onChange={(e) => setPname(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            {/* Price */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Price
              </label>

              <input
                type="number"
                placeholder="Enter price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              >
                <option value="">
                  Select Category
                </option>

                <option value="Phone">
                  Phone
                </option>

                <option value="Laptop">
                  Laptop
                </option>

                <option value="Tablet">
                  Tablet
                </option>
              </select>
            </div>
          </div>

          {/* Button */}
          <div className="mt-5 flex gap-2">

            <button
              onClick={saveProduct}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md active:scale-95"
            >
              {editId !== null
                ? "Update Product"
                : "+ Add Product"}
            </button>

            {/* Cancel */}
            {editId !== null && (
              <button
                onClick={cancelEdit}
                className="rounded-xl bg-slate-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-600"
              >
                Cancel
              </button>
            )}

          </div>
        </div>

        {/* Product Table Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Product List
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                All available products
              </p>
            </div>

            {/* Product Count */}
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              {products.length}{" "}
              {products.length === 1 ? "Product" : "Products"}
            </span>

          </div>

          {/* Table */}
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    #
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Product
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Price
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Category
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {products.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-10 text-center text-sm text-slate-500"
                    >
                      No products found
                    </td>
                  </tr>
                ) : (
                  products.map((product, index) => (
                    <tr
                      key={product.id}
                      className="border-b border-slate-100 transition hover:bg-slate-50"
                    >

                      {/* Number */}
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {index + 1}
                      </td>

                      {/* Product */}
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-800">
                          {product.pname}
                        </div>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4 text-sm font-medium text-slate-700">
                        ${product.price}
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                          {product.category}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4">

                        <div className="flex gap-2">

                          {/* Edit */}
                          <button
                            onClick={() => editProduct(product)}
                            className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-600"
                          >
                            Edit
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() =>
                              deleteProduct(product.id)
                            }
                            className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-600"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>
                  ))
                )}

              </tbody>
            </table>

          </div>
        </div>

      </div>
    </div>
  );
}

export default App;