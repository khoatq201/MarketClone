import React, { useState, useEffect } from "react";
import { Trash } from "lucide-react";
import Payment from "./partials/Payment";
import Bundled from "./partials/Bundled";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [selectAll, setSelectAll] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [bundled, setBundled] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = cart.map((item) => ({ ...item, selected: true }));
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // Tạo mảng mới cho bundled
    const bundledItems = updatedCart.map((item) => item.id2);
    setBundled(bundledItems);
  }, []);

  useEffect(() => {
    console.log("Current bundled state:", bundled);
  }, [bundled]);

  useEffect(() => {
    const total = cartItems.reduce((sum, item) => {
      return item.selected ? sum + item.price * item.quantity : sum;
    }, 0);
    setTotalPrice(total);
  }, [cartItems]);

  const handleQuantityChange = (index, delta) => {
    const newCartItems = [...cartItems];
    newCartItems[index].quantity += delta;
    if (newCartItems[index].quantity < 1) newCartItems[index].quantity = 1;
    setCartItems(newCartItems);
    localStorage.setItem("cart", JSON.stringify(newCartItems));
  };

  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    const newCartItems = cartItems.map((item) => ({
      ...item,
      selected: newSelectAll,
    }));
    setCartItems(newCartItems);
  };

  const handleSelectItem = (index) => {
    const newCartItems = [...cartItems];
    newCartItems[index].selected = !newCartItems[index].selected;
    setCartItems(newCartItems);
  };

  const handleDeleteItem = (index) => {
    setItemToDelete(index);
    setShowModal(true);
  };

  const confirmDelete = () => {
    const newCartItems = cartItems.filter((_, index) => index !== itemToDelete);
    setCartItems(newCartItems);
    localStorage.setItem("cart", JSON.stringify(newCartItems));
    // Xóa id2 khỏi bundled
    const newBundled = bundled.filter((_, index) => index !== itemToDelete);
    setBundled(newBundled);
    console.log(newBundled);
    setShowModal(false);
    setItemToDelete(null);
  };

  return (
    <div className="flex flex-col p-5 gap-3">
      <div className="text-2xl font-bold">GIỎ HÀNG</div>
      <div className="flex gap-5">
        <div className="w-[75%] flex flex-col gap-5">
          {/* Header Row */}
          <div className="flex items-center bg-gray-100 p-4 rounded-t-lg font-bold">
            <div className="w-1/12 text-center">
              <input
                type="checkbox"
                checked={selectAll}
                onChange={handleSelectAll}
              />
            </div>
            <div className="w-2/12 text-center">Hình ảnh</div>
            <div className="w-3/12">Sản phẩm</div>
            <div className="w-2/12 text-center">Đơn giá</div>
            <div className="w-2/12 text-center">Số lượng</div>
            <div className="w-1/12 text-center">Thành tiền</div>
            <div className="w-1/12 text-center">Xóa</div>
          </div>

          {/* Product Items */}
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center bg-white p-4 rounded-lg shadow-md"
            >
              <div className="w-1/12 flex justify-center">
                <input
                  type="checkbox"
                  checked={item.selected || false}
                  onChange={() => handleSelectItem(index)}
                />
              </div>
              <Link
                to={`/productDetail/${item.id}/${item.id2}`}
                className="w-2/12 flex justify-center"
              >
                <img
                  className="w-16 h-16 object-cover"
                  src={item.img_url}
                  alt={item.name}
                />
              </Link>
              <div className="w-3/12">
                <div className="font-normal break-words">{item.name}</div>
                <a
                  href={item.seller_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 flex items-center gap-2"
                >
                  <img src={item.seller_logo} alt="nono" className="w-4 h-4" />
                  {item.seller_name}
                </a>
              </div>
              <div className="w-2/12 text-center">
                <div className="text-red-500 font-bold">
                  {item.price.toLocaleString()}đ
                </div>
                {item.price !== item.original_price && (
                  <div className="line-through text-gray-400">
                    {item.original_price.toLocaleString()}đ
                  </div>
                )}
              </div>
              <div className="w-2/12 flex items-center justify-center">
                <button
                  onClick={() => handleQuantityChange(index, -1)}
                  className=" w-8 h-8 px-2 py-1 border rounded-l"
                >
                  -
                </button>
                <input
                  className="w-12 h-8 text-center border-t border-b"
                  type="number"
                  value={item.quantity}
                  onChange={(e) => {
                    const newQuantity = Math.max(
                      1,
                      parseInt(e.target.value) || 1
                    );
                    handleQuantityChange(index, newQuantity - item.quantity);
                  }}
                />
                <button
                  onClick={() => handleQuantityChange(index, 1)}
                  className="w-8 h-8 px-2 py-1 border rounded-r"
                >
                  +
                </button>
              </div>
              <div className="w-1/12 text-red-500 font-bold text-center">
                {(item.price * item.quantity).toLocaleString()}đ
              </div>
              <div className="w-1/12 flex justify-center">
                <button onClick={() => handleDeleteItem(index)}>
                  <Trash />
                </button>
              </div>
            </div>
          ))}
          <div>
            <Bundled item={bundled} />
          </div>
        </div>
        <div className="w-[25%]">
          <Payment totalPrice={totalPrice} />
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 border border-gray-200 box-shadow-lg">
            <div className="text-lg font-semibold mb-4">
              Bạn có chắc chắn muốn xóa sản phẩm này?
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
