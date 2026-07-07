const NavBar = ({ totalClicks, setIsOpen }) => {
  return (
    <div className="mb-20">
      <div className="flex z-100 justify-between px-3 md:px-6 py-4 fixed top-0 left-0 right-0 bg-blue-700">
        <h1 className="text-white font-bold text-2xl cursor-pointer">
          {" "}
          <a href="">🛍️ ShopZone</a>
        </h1>
        <div>
          <button
            onClick={setIsOpen}
            className="h-12 w-12 flex justify-center items-center bg-gray-100 rounded-full cursor-pointer transition-all hover:bg-white"
          >
            <p className="text-2xl">🛒</p>
          </button>
          {totalClicks ? (
            <p className="w-6 h-6 bg-red-600 text-white text-sm flex justify-center items-center rounded-full font-semibold fixed top-2 right-4">
              {totalClicks}
            </p>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
