import { Trash } from "lucide-react";
import React, { useEffect, useState } from "react";

export default function Product({ setTotalPrice }) {
  const [cartItems, setCartItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  useEffect(() => {
    const totalPrice = cartItems.reduce((total, item) => {
      return item.selected ? total + item.price * item.quantity : total;
    }, 0);
    setTotalPrice(totalPrice);
  }, [cartItems, setTotalPrice]);

  const handleQuantityChange = (index, delta) => {
    const newCartItems = [...cartItems];
    newCartItems[index].quantity += delta;
    if (newCartItems[index].quantity < 1) newCartItems[index].quantity = 1;
    setCartItems(newCartItems);
    localStorage.setItem("cart", JSON.stringify(newCartItems));
  };

  const handleSelectAll = () => {
    setSelectAll(!selectAll);
    const newCartItems = cartItems.map((item) => ({
      ...item,
      selected: !selectAll,
    }));
    setCartItems(newCartItems);
  };

  const handleSelectItem = (index) => {
    const newCartItems = [...cartItems];
    newCartItems[index].selected = !newCartItems[index].selected;
    setCartItems(newCartItems);
  };

  return (
    <div className="flex flex-col gap-4 max-w-full mx-auto">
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
        <div className="w-4/12">Sản phẩm</div>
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
          <div className="w-2/12 flex justify-center">
            <img
              className="w-16 h-16 object-cover"
              src={item.img_url}
              alt={item.name}
            />
          </div>
          <div className="w-4/12">
            <div className="font-normal break-words">{item.name}</div>
            <div className="text-sm text-gray-500">Giao ngày mai</div>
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
              className="w-12  h-8 text-center border-t border-b"
              type="number"
              value={item.quantity}
              onChange={(e) => {
                const newQuantity = Math.max(1, parseInt(e.target.value) || 1);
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
            <button>
              <Trash />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
