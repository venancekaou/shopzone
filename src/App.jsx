import { useEffect, useState } from "react";
import { products } from "./data/products";
import NavBar from "./components/NavBar";
import SearchProduct from "./components/SearchProduct";
import Categories from "./components/Categories";
import ProductGallery from "./components/ProductGallery";
import Panier from "./components/Panier";

function App() {
  const [productsAffiches, setProducts] = useState([...products]);
  const [idProductsInPanier, setIdProductsInPanier] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [counts, setCounts] = useState({});
  const [price, setPrice] = useState({});

  const productsInPanier = products.filter((product) =>
    idProductsInPanier.includes(product.id),
  );

  const totalClicks = Object.values(counts).reduce(
    (acc, current) => acc + current,
    0,
  );
  const totalPanier = Object.values(price).reduce(
    (acc, current) => acc + current,
    0,
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen((isOpen) => !isOpen);
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div>
      <div>
        <NavBar
          totalClicks={totalClicks}
          setIsOpen={() => {
            setIsOpen((isOpen) => !isOpen);
          }}
        />
        <Panier
          isOpen={isOpen}
          setIsOpen={() => {
            setIsOpen((isOpen) => !isOpen);
          }}
          productsInPanier={productsInPanier}
          setIdProductsInPanier={setIdProductsInPanier}
          counts={counts}
          setCounts={setCounts}
          setPrice={setPrice}
          totalPanier={totalPanier}
        />
        <SearchProduct products={products} setProducts={setProducts} />
        <Categories products={products} setProducts={setProducts} />
        <ProductGallery
          products={productsAffiches}
          setCounts={setCounts}
          setIdProductsInPanier={setIdProductsInPanier}
          setPrice={setPrice}
        />
      </div>
      <div
        onClick={() => {
          setIsOpen((isOpen) => !isOpen);
        }}
        className={`fixed inset-0 bg-black/50 z-150 transition-all ${isOpen ? "opacity-100 visible pointer-events-auto" : "invisible pointer-events-none opacity-0"} `}
      ></div>
    </div>
  );
}

export default App;
