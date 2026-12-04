
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Dashboard = ({ setEditId, search, favorites, setFavorites }) => {
  const [mobileData, setMobileData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      let apiResponse = await axios.get("https://miniprojectbe.onrender.com/mobiles/");

      if (apiResponse.status === 200) {
        setMobileData(apiResponse.data);
        
      } else {
        toast.error("API call failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("API calling failed");
    }
  };

  const totalBrands = [...new Set(mobileData.map((mobile) => mobile.brand))]
    .length;

  const filteredMobiles = mobileData.filter((mobile) => {
    return (
      mobile.brand.toLowerCase().includes(search.toLowerCase()) ||
      mobile.model.toLowerCase().includes(search.toLowerCase())
    );
  });

  const onFavoriteClick = (mobile) => {
    let alreadyAdded = favorites.find((item) => item.id === mobile.id);

    if (alreadyAdded) {
      toast.warning("Already added to favorites");
    } else {
      setFavorites([...favorites, mobile]);
      toast.success("Added to favorites");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://miniprojectbe.onrender.com/mobiles/${id}`
      );

      if (apiResponse.status === 200) {
        toast.success("Mobile deleted successfully");
        getData();
      } else {
        toast.error("API calling failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("API calling failed");
    }
  };

  return (
    <>
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold text-gray-800">
            Mobile Dashboard
          </h2>

          <Link
            to="/addmobile"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add Mobile
          </Link>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

          <div className="bg-white p-5 rounded-lg text-center">
            <h2 className="text-gray-500">Total Mobiles</h2>
            <h1 className="text-3xl font-bold text-blue-600 mt-2">
              {mobileData.length}
            </h1>
          </div>

          <div className="bg-white p-5 rounded-lg text-center">
            <h2 className="text-gray-500">Total Brands</h2>
            <h1 className="text-3xl font-bold text-green-600 mt-2">
              {totalBrands}
            </h1>
          </div>

        </div>

        <div id="mobiles">

          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            Available Mobiles
          </h2>

          {filteredMobiles.length === 0 ? (

            <div className="bg-white rounded-lg p-10 text-center">

              <h2 className="text-xl font-semibold text-gray-700">
                No Mobiles Available
              </h2>

              <p className="text-gray-500 mt-2">
                No matching mobiles found.
              </p>

              <Link
                to="/addmobile"
                className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg mt-5 hover:bg-blue-700"
              >
                Add Your First Mobile
              </Link>

            </div>

          ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {filteredMobiles.map((mobile) => (

                <div
                  key={mobile.id}
                  className="bg-white p-5 rounded-lg shadow"
                >

                  {/* Mobile Image */}
                  <img
                    src={mobile.image}
                    alt={mobile.brand + " " + mobile.model}
                    className="w-full h-48 object-contain mb-4"
                  />

                  <h3 className="text-xl font-bold text-gray-800">
                    {mobile.brand} {mobile.model}
                  </h3>

                  <p>Price: ₹{mobile.price}</p>
                  <p>RAM: {mobile.ram}</p>
                  <p>Storage: {mobile.storage}</p>
                  <p>Colour: {mobile.colour}</p>

                  {/* Favorite Button */}
                  <button
                    onClick={() => onFavoriteClick(mobile)}
                    className="bg-pink-600 text-white px-4 py-2 rounded-lg mt-4 mr-2 hover:bg-pink-700"
                  >
                    {favorites.find((item) => item.id === mobile.id)
                      ? "Favorited"
                      : "Add to Favorites"}
                  </button>

                  <button
                    onClick={() => {
                      setEditId(mobile.id);
                      navigate("/editmobile");
                    }}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg mt-4 mr-2 hover:bg-green-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDeleteClick(mobile.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg mt-4 hover:bg-red-700"
                  >
                    Delete
                  </button>

                </div>

              ))}

            </div>

          )}

        </div>
      </div>
    </>
  );
};

export default Dashboard;
