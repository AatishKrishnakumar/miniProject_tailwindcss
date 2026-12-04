import React from "react";

const Searchbar = ({ search, setSearch }) => {
  return (
    <>
      <div
        className="max-w-6xl mx-auto mb-8 rounded-xl overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1400')",
        }}
      >
        <div className="bg-black/60 py-16 px-5 text-center">

          <h2 className="text-3xl font-bold text-white mb-3">
            Find Your Perfect Smartphone
          </h2>

          <p className="text-white mb-6">
            Search from our collection of smartphones
          </p>

          <div className="flex justify-center">
            <input
              type="text"
              placeholder="Search by mobile brand or model..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-1/2 p-3 bg-white text-black rounded-lg outline-none border-2 border-white focus:border-blue-500"
            />
          </div>

        </div>
      </div>
    </>
  );
};

export default Searchbar;