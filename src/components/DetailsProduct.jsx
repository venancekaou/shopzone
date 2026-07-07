const DetailsProduct = ({
  product,
  handleClick,
  isOpenDetails,
  setIsOpenDetails,
  setIdProductDetail,
}) => {

  function stars(rating) {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) =>
          star <= rating ? (
            <span key={star} className="text-lg">
              ⭐
            </span>
          ) : (
            <span key={star} className="text-2xl text-gray-400">
              ☆
            </span>
          ),
        )}
      </div>
    );
  }

  return (
    <>
      <div
        onClick={() => {
          setIsOpenDetails(!isOpenDetails);
          setIdProductDetail(null);
        }}
        className={`fixed inset-0 flex items-center justify-center bg-black/50 z-150 transition-all ${isOpenDetails ? "opacity-100 visible pointer-events-auto" : "invisible pointer-events-none opacity-0"} `}
      ></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-200 max-w-140 w-[96%] md:w-full rounded-2xl px-2 py-4 md:p-8 bg-white">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-2xl md:text-3xl">{product.name}</h1>
          <button
            onClick={() => {
              setIsOpenDetails(!isOpenDetails);
              setIdProductDetail(null);
            }}
            className="w-8 h-8 hover:bg-gray-200 transition-all cursor-pointer flex justify-center items-center  rounded-full"
          >
            <span className="font-semibold text-3xl text-gray-500 mb-1.5">
              &times;
            </span>
          </button>
        </div>

        <div className="bg-gray-300 py-15 rounded-2xl my-5">
          <h2 className="text-8xl text-center">{product.image}</h2>
        </div>

        <div className="py-4 flex flex-col gap-3 pb-0">
          <p className=" text-stone-700 mb-4">{product.description}</p>
          <div className="flex gap-1 items-center">
            {" "}
            {stars(Math.floor(product.rating))}
            <span className="text-sm text-stone-700">({product.rating})</span>
          </div>
          <div className="flex justify-between items-center">
            <h1 className="font-bold text-blue-700 text-3xl">
              {product.price} F
            </h1>
            <p className="text-stone-700 ">Stock : {product.stock}</p>
          </div>

          <button
            onClick={() => {
              handleClick();
              setIsOpenDetails(!isOpenDetails);
            }}
            className="w-full bg-blue-700 py-3 text-center cursor-pointer rounded-lg text-white font-semibold"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </>
  );
};

export default DetailsProduct;
