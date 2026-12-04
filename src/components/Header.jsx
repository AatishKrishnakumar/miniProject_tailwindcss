import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className="bg-black text-white p-4">

        <div className="container mx-auto flex justify-between items-center">

          <h1 className="text-2xl font-bold">
            Mobile Store
          </h1>

          <ul className="flex gap-5">

            <li>
              <Link to="/" className="hover:text-gray-200">
                Home
              </Link>
            </li>

            <li>
              <a href="/#mobiles" className="hover:text-gray-200">
                Mobiles
              </a>
            </li>

            <li>
              <Link to="/favorites" className="hover:text-gray-200">
                Favorites
              </Link>
            </li>

          </ul>

        </div>

      </div>
    </>
  );
};

export default Header;