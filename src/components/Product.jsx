const Product = ({
  product,
  handleClick,
  toggleFavorite,
  favorites,
  setIdProductDetail,
  isOpenDetails,
  setIsOpenDetails,
}) => {
  function stars(rating) {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map(
          (star) =>
            star <= rating ? (
              <span key={star} className="text-sm">
                ⭐
              </span>
            ) : (
              <span key={star} className="text-xl text-gray-400">
                ☆
              </span>
            ),
          //   <span key={star} className={star <= rating ? "text-sm" : "text-xl pt-10"}>
          //     {star <= rating ? "⭐" : "☆"}
          //   </span>
        )}
      </div>
    );
  }

  const isFavorite = favorites.includes(product.id);

  return (
    <div className="w-130 md:w-100 hover:scale-104 mt-2 relative z-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform cursor-pointer">
      <div className="bg-gray-300 py-10 relative rounded-t-2xl">
        <button
          className={`h-8 w-8 rounded-full transition-all absolute top-4 right-4 cursor-pointer flex justify-center items-center ${isFavorite ? "bg-red-600" : "bg-white "}`}
          onClick={() => toggleFavorite(product.id)}
        >
          {isFavorite ? (
            <span className="text-3xl text-white">♥</span>
          ) : (
            <span className="text-3xl text-gray-400">♡</span>
          )}

          {/* {isFavorite ? "❤️" : "🤍"} */}
        </button>
        <h1 className="text-8xl text-center">{product.image}</h1>
      </div>
      <div className="bg-white py-4 px-6 flex flex-col gap-3 rounded-b-2xl">
        <h2 className="font-bold">{product.name}</h2>
        <p className="text-sm text-stone-700 mb-4">{product.description}</p>
        <div className="flex gap-1 items-center">
          {" "}
          {stars(Math.floor(product.rating))}
          <span className="text-sm text-stone-700">({product.rating})</span>
        </div>
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-blue-700 text-2xl">
            {product.price} F
          </h1>
          <p className="text-sm text-stone-700 ">Stock : {product.stock}</p>
        </div>
        <div className="flex justify-between gap-2">
          <button
            onClick={() => {
              handleClick();
            }}
            className="bg-blue-700 py-3 text-center cursor-pointer rounded-lg w-3/4 text-white font-semibold"
          >
            Ajouter
          </button>
          <button
            onClick={() => {
              setIdProductDetail(product.id);
              setIsOpenDetails(!isOpenDetails)
            }}
            className="bg-gray-200 py-3 text-center cursor-pointer rounded-xl w-1/4 text-gray-800"
          >
            Détails
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
