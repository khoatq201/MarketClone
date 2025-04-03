import React, { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import { Link } from "react-router-dom";
import axios from "axios";
import { House, ShoppingCart, Smile } from "lucide-react";

const Header = () => {
  const [data, setData] = useState([]);
  const getReasonToBealive = async () => {
    try {
      const response = await axios.get(
        "https://api.tiki.vn/raiden/v3/widgets/reasons_to_believe"
      );
      const results = response.data?.data;
      console.log(results);
      setData(results);
    } catch {
      console.log("Lỗi");
    } finally {
      console.log("Done");
    }
  };
  useEffect(() => {
    getReasonToBealive();
  }, []);
  return (
    <header className="bg-white shadow-md p-5 flex flex-col gap-5">
      <div className="flex">
        {/* Logo */}
        <Link to={"/"}>
          <div className="text-2xl font-bold text-blue-600 mr-4 w-40 flex flex-col justify-center items-center">
            <img
              className="w-25"
              src="https://salt.tikicdn.com/ts/upload/0e/07/78/ee828743c9afa9792cf20d75995e134e.png"
            ></img>
            <p>Tốt và nhanh</p>
          </div>
        </Link>
        {/* Thanh tìm kiếm */}
        <div className="flex w-full items-center">
          <div className="w-[70%]">
            <SearchBar />
          </div>
          <div className="flex w-[30%] justify-center gap-5">
            <Link to={"/"}>
            <button className="text-blue-700 text-[18px] flex gap-2 cursor-pointer hover:bg-blue-600/20 w-35 h-10 items-center justify-center rounded-2xl">
              <House /> Trang chủ
            </button>
            </Link>
            <button className="text-blue-700 text-[18px] flex gap-2 cursor-pointer hover:bg-blue-600/20 w-30 h-10 items-center justify-center rounded-2xl">
              <Smile /> Tài Khoản
            </button>
            <Link to={"/cart"}>
              <button className="relative text-blue-700 text-[18px] flex gap-2 cursor-pointer hover:bg-blue-600/20 w-13 h-10 items-center justify-center rounded-2xl">
                <ShoppingCart />
                <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center animate-bounce">
                  0
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>
      <div className="flex gap-10 pl-2  ">
        <div className="text-blue-800 font-bold">Cam kết</div>
        {data.map((item, index) => (
          <Link
            key={index}
            to={`/chinh-sach`} // Đưa link tới trang chính sách
            className="flex items-center gap-2"
          >
            <img className="w-5" src={item?.icon} alt={item?.text} />
            <div>{item?.text}</div>
          </Link>
        ))}
      </div>
    </header>
  );
};

export default Header;
