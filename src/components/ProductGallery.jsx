import { useEffect, useState } from "react";
import Product from "../components/Product";
import DetailsProduct from "../components/DetailsProduct";
const ProductGallery = ({
  products,
  setCounts,
  setIdProductsInPanier,
  setPrice,
  // isOpenDetails,
}) => {
  // const handleClick = () => {
  //   // setInPanier(inPanier + 1); OU
  //   setNbrProductsInPanier((prev) => prev + 1);
  // };

  const [favorites, setFavorites] = useState([]);
  const [idProductDetail, setIdProductDetail] = useState(null);
  const [isOpenDetails, setIsOpenDetails] = useState(false);

  function toggleFavorite(id) {
    setFavorites((prev) => {
      // Vérifie si l'id existe déjà
      const isFavorite = prev.includes(id);

      // Si déjà favori → on retire
      if (isFavorite) {
        return prev.filter((item) => item !== id);
      }

      // Sinon → on ajoute
      return [...prev, id];
    });
  }

  const addCount = (id) => {
    setCounts((prev) => ({
      ...prev,

      [id]: (prev[id] || 0) + 1,
    }));
  };

  const addIdProductsInPanier = (id) => {
    setIdProductsInPanier((prev) => {
      if (prev.includes(id)) {
        return prev;
      } else {
        return [...prev, id];
      }
    });
  };

  const addPrice = (id, price) => {
    setPrice((prev) => ({
      ...prev,

      [id]: (prev[id] || 0) + price,
    }));
  };

  const productDetail = products.filter(
    (product) => product.id == idProductDetail,
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpenDetails((isOpenDetails) => !isOpenDetails);
      }
    };
    if (isOpenDetails) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpenDetails]);

  return (
    <>
      {isOpenDetails && (
        <>
          {productDetail.map((product) => (
            <DetailsProduct
              key={product.id}
              product={product}
              handleClick={() => {
                addIdProductsInPanier(product.id);
                addCount(product.id);
                addPrice(product.id, product.price);
              }}
              isOpenDetails={isOpenDetails}
              setIsOpenDetails={setIsOpenDetails}
              setIdProductDetail={setIdProductDetail}
            />
          ))}
        </>
      )}
      <div
        className={`my-8 flex flex-1 md:flex-2 lg:flex-4 gap-6 flex-wrap  mx-3 ${products.length > 2 ? "justify-center" : "justify-start"}  `}
      >
        {products.map((product) => (
          <Product
            key={product.id}
            product={product}
            handleClick={() => {
              addIdProductsInPanier(product.id);
              addCount(product.id);
              addPrice(product.id, product.price);
            }}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
            setIdProductDetail={setIdProductDetail}
            isOpenDetails={isOpenDetails}
            setIsOpenDetails={setIsOpenDetails}
          />
        ))}
      </div>
    </>
  );
};

export default ProductGallery;
