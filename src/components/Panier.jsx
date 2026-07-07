import ItemsPanier from "./ItemsPanier";

const Panier = ({
  isOpen,
  setIsOpen,
  productsInPanier,
  setIdProductsInPanier,
  counts,
  setCounts,
  setPrice,
  totalPanier,
}) => {
  const removeProductFromPanier = (id) => {
    setIdProductsInPanier((prev) => {
      const isIn = prev.includes(id);
      if (isIn) {
        return prev.filter((idPrev) => idPrev != id);
      } else {
        return prev;
      }
    });

    setCounts((prev) => {
      const { [id]: _, ...rest } = prev;

      return rest;
    });
  };

  const addCount = (id) => {
    setCounts((prev) => ({
      ...prev,

      [id]: (prev[id] || 0) + 1,
    }));
  };

  const addPrice = (id, price) => {
    setPrice((prev) => ({
      ...prev,

      [id]: (prev[id] || 0) + price,
    }));
  };

  const removeCount = (id) => {
    setCounts((prev) => {
      // if (prev[id] <= 1) {
      //   removeProductFromPanier(id);
      // }
      if (prev[id] > 1) {
        return {
          ...prev,

          [id]: prev[id] - 1,
        };
      }
      return { ...prev };
    });
  };

  const removePrice = (id, price) => {
    setPrice((prev) => {
      if (prev[id] <= price) {
        return { ...prev };
      }
      return { ...prev, [id]: prev[id] - price };
    });
  };

  const removeIdPrice = (id) => {
    setPrice((prev) => {
      const { [id]: _, ...rest } = prev;
      return rest;
    });
  };

  return (
    <div
      className={`bg-white max-w-120 w-[90%] fixed right-0 top-0 z-200 bottom-0 transition-all ${isOpen ? "" : "hidden"}`}
    >
      <div className="flex justify-between items-center py-6 border-b border-gray-200  px-5">
        <h1 className="font-bold text-xl">Mon Panier</h1>
        <button
          onClick={setIsOpen}
          className="w-8 h-8 hover:bg-gray-200 transition-all cursor-pointer flex justify-center items-center  rounded-full"
        >
          <span className="font-semibold text-3xl text-gray-500 mb-1.5">
            &times;
          </span>
        </button>
      </div>
      {productsInPanier.length == 0 ? (
        <div className="text-center mt-10">
          <p className="text-6xl">🛒</p>

          <p className="mt-3 text-gray-400 font-semibold text-xl">
            Votre panier est vide
          </p>
        </div>
      ) : (
        <div>
          <div className="px-5 min-h-60 max-h-80 overflow-y-scroll my-3 flex flex-col gap-2">
            {productsInPanier.map((productInPanier) => (
              <ItemsPanier
                key={productInPanier.id}
                productInPanier={productInPanier}
                removeProductFromPanier={() => {
                  removeProductFromPanier(productInPanier.id);
                }}
                counts={counts}
                removeCount={() => {
                  removeCount(productInPanier.id);
                }}
                addCount={() => {
                  addCount(productInPanier.id);
                }}
                addPrice={() => {
                  addPrice(productInPanier.id, productInPanier.price);
                }}
                removePrice={() => {
                  removePrice(productInPanier.id, productInPanier.price);
                }}
                removeIdPrice={() => {
                  removeIdPrice(productInPanier.id);
                }}
              />
            ))}
          </div>
          <div className="px-5 border-t border-gray-200">
            <div className="flex justify-between items-center py-6">
              <h2 className="font-semibold">Total:</h2>
              <span className="font-bold text-2xl text-blue-700">
                {totalPanier ? totalPanier : 0} F
              </span>
            </div>
            <button className="w-full py-2 cursor-pointer rounded-lg font-bold text-white bg-blue-700">
              Commander maintenant
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Panier;
