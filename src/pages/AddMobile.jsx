import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const AddMobile = () => {
  const navigate = useNavigate();

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [ram, setRam] = useState("");
  const [storage, setStorage] = useState("");
  const [colour, setColour] = useState("");
  const [image,setImage]=useState("")

  const onAddClick = async () => {
    try {
      let apiResponse = await axios.post(
        "https://miniprojectbe.onrender.com/mobiles/",
        {
          brand,
          model,
          price,
          ram,
          storage,
          colour,
          image,
        },
      );

      if (apiResponse.status === 201) {
        toast.error("Mobile added successfully");

        setBrand("");
        setModel("");
        setPrice("");
        setRam("");
        setStorage("");
        setColour("");
        setImage("")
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
      <div
        className="min-h-screen bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600')",
        }}
      >
        <div className="min-h-screen bg-black/60">
          <Header />

          <div className="max-w-3xl mx-auto py-10 px-5">
            <div className="mb-5">
              <Link to="/" className="text-white hover:underline">
                Back to Home
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                Add New Mobile
              </h1>

              <p className="text-gray-500 mb-6">
                Enter the mobile phone details below.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block mb-2 font-medium">Brand</label>
                  <input
                    type="text"
                    placeholder="Enter brand"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full border p-3 rounded-lg outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Model</label>
                  <input
                    type="text"
                    placeholder="Enter model"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full border p-3 rounded-lg outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Price</label>
                  <input
                    type="number"
                    placeholder="Enter price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full border p-3 rounded-lg outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">RAM</label>
                  <input
                    type="text"
                    placeholder="Example: 8GB"
                    value={ram}
                    onChange={(e) => setRam(e.target.value)}
                    className="w-full border p-3 rounded-lg outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Storage</label>
                  <input
                    type="text"
                    placeholder="Example: 128GB"
                    value={storage}
                    onChange={(e) => setStorage(e.target.value)}
                    className="w-full border p-3 rounded-lg outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Colour</label>
                  <input
                    type="text"
                    placeholder="Enter colour"
                    value={colour}
                    onChange={(e) => setColour(e.target.value)}
                    className="w-full border p-3 rounded-lg outline-none focus:border-blue-500"
                  />
                </div>
                
              </div>
<div className="w-full mt-4">
                  <label className="block mb-2 font-medium">Storage</label>
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full border p-3 rounded-lg outline-none focus:border-blue-500"
                  />
                </div>
              

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={onAddClick}
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                >
                  Add Mobile
                </button>

                <Link
                  to="/"
                  className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600"
                >
                  Cancel
                </Link>
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default AddMobile;
