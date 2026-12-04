
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { toast } from "react-toastify";

const Favorites = ({ favorites, setFavorites }) => {

  const onRemoveClick = (id) => {
    let updatedFavorites = favorites.filter((mobile) => mobile.id !== id);

    setFavorites(updatedFavorites);

    toast.success("Removed from favorites");
  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gray-100 p-5">

        <div className="max-w-6xl mx-auto">

          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            My Favorite Mobiles
          </h1>

          {favorites.length === 0 ? (

            <div className="bg-white p-10 rounded-lg text-center">

              <h2 className="text-xl font-semibold text-gray-700">
                No Favorites Added
              </h2>

              <p className="text-gray-500 mt-2">
                Add mobiles to your favorites to see them here.
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {favorites.map((mobile) => (

                <div
                  key={mobile.id}
                  className="bg-white p-5 rounded-lg shadow"
                >

                  <img
                    src={mobile.image}
                    alt={mobile.brand + " " + mobile.model}
                    className="w-full h-48 object-contain mb-4"
                  />

                  <h2 className="text-xl font-bold">
                    {mobile.brand} {mobile.model}
                  </h2>

                  <p>Price: ₹{mobile.price}</p>
                  <p>RAM: {mobile.ram}</p>
                  <p>Storage: {mobile.storage}</p>
                  <p>Colour: {mobile.colour}</p>

                  <button
                    onClick={() => onRemoveClick(mobile.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg mt-4 hover:bg-red-700"
                  >
                    Remove from Favorites
                  </button>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

      <Footer />
    </>
  );
};

export default Favorites;
