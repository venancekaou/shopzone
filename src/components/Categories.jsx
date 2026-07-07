import { useState } from "react";

const Categories = ({ products, setProducts }) => {
  const categories = [...new Set(products.map((cat) => cat.category))];

  const [btnClick, setBtnClick] = useState("Tous");

  const handleClick = (cat) => {
    setBtnClick(cat);
  };
  const setTab = (cat) => {
    setProducts(products);
    if (cat !== "Tous") {
      setProducts(products.filter((product) => product.category === cat));
    }
  };

  return (
    <div className="mt-5 flex gap-2 mx-2 flex-wrap justify-center md:mx-5 md:justify-normal">
      <button
        className={`px-6 py-2 rounded-lg cursor-pointer font-semibold ${btnClick === "Tous" ? "bg-blue-700 text-white" : "bg-gray-100 text-stone-700"}`}
        onClick={() => {
          setBtnClick("Tous");
          setTab("Tous");
        }}
      >
        Tous
      </button>
      {categories.map((cat, index) => (
        <button
          key={index}
          className={`px-6 py-2 rounded-lg cursor-pointer font-semibold ${btnClick === cat ? "bg-blue-700 text-white" : "bg-gray-100 text-stone-700"}`}
          onClick={() => {
            handleClick(cat);
            setTab(cat);
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Categories;
