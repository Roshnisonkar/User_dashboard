const Loader = () => {
  return (
    <div className="flex items-center justify-center">

      <div className="relative w-14 h-14">

        <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>

        <div className="absolute inset-0 rounded-full border-4 border-black border-t-transparent animate-spin"></div>

      </div>

    </div>
  );
};

export default Loader;