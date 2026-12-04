
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const EditMobile = ({ editId }) => {

  const navigate = useNavigate();

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [ram, setRam] = useState("");
  const [storage, setStorage] = useState("");
  const [colour, setColour] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (editId) {
      getData();
    } else {
      setLoading(false);
    }
  }, [editId]);

  const getData = async () => {
    setLoading(true);

    try {
      let apiResponse = await axios.get(
        `https://miniprojectbe.onrender.com/mobiles/${editId}`
      );

      if (apiResponse.status === 200) {
        setBrand(apiResponse.data.brand);
        setModel(apiResponse.data.model);
        setPrice(apiResponse.data.price);
        setRam(apiResponse.data.ram);
        setStorage(apiResponse.data.storage);
        setColour(apiResponse.data.colour);
      }

    } catch (error) {
      console.log(error);
      toast.error("API calling failed");

    } finally {
      setLoading(false);
    }
  };

  const onUpdateClick = async () => {

    try {
      let apiResponse = await axios.put(
        `https://miniprojectbe.onrender.com/mobiles/${editId}`,
        {
          brand,
          model,
          price,
          ram,
          storage,
          colour
        }
      );

      if (apiResponse.status === 200) {
        toast.success("Mobile updated successfully");
        navigate("/");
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
      <Header />

      <div className="min-h-screen bg-gray-100 p-5">

        <div className="max-w-3xl mx-auto">

          <div className="mb-5">
            <Link to="/" className="text-blue-600 hover:underline">
              ← Back to Home
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">

            <h1 className="text-2xl font-bold text-gray-800 mb-5">
              Edit Mobile
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2 font-medium">Brand</label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Model</label>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Price</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">RAM</label>
                <input
                  type="text"
                  value={ram}
                  onChange={(e) => setRam(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Storage</label>
                <input
                  type="text"
                  value={storage}
                  onChange={(e) => setStorage(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Colour</label>
                <input
                  type="text"
                  value={colour}
                  onChange={(e) => setColour(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                />
              </div>

            </div>

            <div className="flex gap-3 mt-6">

              <button
                type="button"
                onClick={onUpdateClick}
                disabled={loading || !editId}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
              >
                Update
              </button>

              <button
                type="button"
                onClick={() => navigate("/")}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
};

export default EditMobile;
