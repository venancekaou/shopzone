import { useState } from "react";

const SearchProduct = ({ products, setProducts }) => {
  const [allProducts] = useState(products);
  const handleChange = (value) => {
    if (value) {
      setProducts(
        allProducts.filter((product) =>
          product.name.toLowerCase().includes(value.toLowerCase()),
        ),
      );
    } else {
      setProducts(products);
    }
  };

  return (
    <div className="flex justify-center">
      <input
        onChange={(e) => {
          handleChange(e.target.value);
        }}
        type="text"
        placeholder="Rechercher un produit..."
        className="text-stone-600 border-0 rounded-lg py-3 w-full mx-5 px-5 shadow-lg mt-8 outline-blue-500"
      />
    </div>
  );
};

export default SearchProduct;
