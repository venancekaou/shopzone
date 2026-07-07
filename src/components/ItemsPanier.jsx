const ItemsPanier = ({
  productInPanier,
  removeProductFromPanier,
  counts,
  addCount,
  removeCount,
  addPrice,
  removePrice,
  removeIdPrice,
}) => {
  return (
    <div className="bg-gray-100 flex items-center gap-4 p-3 rounded-lg">
      <div className="bg-gray-200 w-20 h-20 flex justify-center items-center rounded-lg">
        <span className="text-3xl">{productInPanier.image}</span>
      </div>

      <div className="flex flex-col gap-1 w-full">
        <h1 className="">{productInPanier.name}</h1>
        <h2 className="font-bold text-blue-700">{productInPanier.price} F</h2>

        <div className="flex justify-between">
          <div className="flex gap-4 items-center">
            <button
              onClick={() => {
                removeCount();
                removePrice();
              }}
              className="text-lg font-semibold cursor-pointer rounded-lg bg-white px-2"
            >
              −
            </button>
            <span className="font-semibold">
              {counts[productInPanier.id] ? counts[productInPanier.id] : ""}
            </span>
            <button
              onClick={() => {
                addCount();
                addPrice();
              }}
              className="text-xl font-semibold cursor-pointer rounded-lg bg-white px-2"
            >
              +
            </button>
          </div>
          <button
            onClick={() => {
              removeProductFromPanier();
              removeIdPrice();
            }}
            className="w-7 h-7 hover:bg-white transition-all cursor-pointer flex justify-center items-center  rounded-full"
          >
            <span className="text-2xl text-red-600 mb-1.5">&times;</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemsPanier;
