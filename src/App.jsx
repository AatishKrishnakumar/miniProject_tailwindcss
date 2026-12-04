import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Home";
import AddMobile from "./pages/AddMobile";
import EditMobile from "./pages/EditMobile";
import Favorites from "./pages/Favorites";

function App() {
  const [editId, setEditId] = useState(null);
  const [favorites, setFavorites] = useState([]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home
              setEditId={setEditId}
              favorites={favorites}
              setFavorites={setFavorites}
            />
          }
        />

        <Route path="/addmobile" element={<AddMobile />} />

        <Route path="/editmobile" element={<EditMobile editId={editId} />} />

        <Route
          path="/favorites"
          element={
            <Favorites favorites={favorites} setFavorites={setFavorites} />
          }
        />
      </Routes>
    </>
  );
}

export default App;
