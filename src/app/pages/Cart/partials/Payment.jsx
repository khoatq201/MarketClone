import React from "react";

export default function Payment({ totalPrice = 0 }) {
  return (
    <div className="w-full bg-white h-auto p-5 rounded-[7px]">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <div>Tổng tiền hàng</div>
          <div>{totalPrice.toLocaleString()}đ</div>
        </div>
        <div className="flex justify-between">
          <div>Giảm giá trực tiếp</div>
          {totalPrice >= 50000 ? (
            <div className="text-green-500">-50.000đ</div>
          ) : (
            <div className="text-red-500 line-through">-50.000đ</div>
          )}
        </div>
        <div className="flex justify-between">
          <div>Mã khuyến mãi từ nhà bán</div>
          <div className="text-green-500">-0đ</div>
        </div>
        <hr />
        <div className="flex justify-between">
          <div className="font-bold w-[100px]">Tổng tiền thanh toán</div>
          {totalPrice >= 50000 ? (
            <div className="text-2xl text-red-500">
              {(totalPrice - 50000).toLocaleString()}đ
            </div>
          ) : (
            <div className="text-2xl text-red-500">
              {totalPrice.toLocaleString()}đ
            </div>
          )}
        </div>
        <div className="text-green-500 flex justify-end">Tiết kiệm 50.000đ</div>
        <div className="text-gray-400 flex justify-end">
          (Đã bao gồm VAT nếu có)
        </div>
        <button className="cursor-pointer hover:bg-red-500/70 mt-5 w-full text-[15px] bg-red-500 text-white p-3 font-bold">
          Mua Hàng
        </button>
      </div>
    </div>
  );
}
