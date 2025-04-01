import React from "react";
import SearchBar from "./SearchBar";

const Header = () => {
  return (
    <header className="bg-white shadow-md p-4">
      <div className="max-w-4xl mx-auto flex items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600 mr-4">Tiki</div>
        {/* Thanh tìm kiếm */}
        <div className="flex-1">
          <SearchBar />
        </div>
      </div>
    </header>
  );
};

export default Header;
