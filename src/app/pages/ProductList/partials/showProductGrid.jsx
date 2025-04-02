import React from "react";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function ShowProductGrid({ data }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {data.map((item, index) => (
        <Link
          key={index}
          to={`/productDetail/${item.id}/${item.seller_product_id}`}
          className="flex flex-col items-center rounded-2xl border-2 border-gray-300 p-3 gap-3 hover:shadow-lg transition-all duration-300"
        >
          <div className="relative">
            <img
              src={item.thumbnail_url}
              alt={item.name}
              className="w-full h-auto object-cover rounded-lg"
            />
            {item?.badges_v3?.[0]?.image && (
              <img
                className="absolute top-2 left-2 z-10"
                src={item?.badges_v3?.[0]?.image}
                alt="badge"
              />
            )}
          </div>

          <div className="flex flex-col items-center">
            <p className="line-clamp-2 text-center text-[14px] font-medium">
              {item?.name}
            </p>
            <div className="flex space-x-1 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={15}
                  fill={
                    i < Math.floor(item?.rating_average)
                      ? "currentColor"
                      : "none"
                  }
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <h3
              className={`text-[15px] font-bold ${
                item?.impression_info?.[0]?.metadata?.discount_rate > 0
                  ? "text-red-500"
                  : ""
              }`}
            >
              {item?.impression_info?.[0]?.metadata?.price.toLocaleString()} đ
            </h3>
            {item?.impression_info?.[0]?.metadata?.discount_rate > 0 && (
              <div className="flex gap-1">
                <div className="bg-gray-200 rounded-2xl px-2 w-16 flex justify-center items-center font-bold">
                  {item?.impression_info?.[0]?.metadata?.discount_rate}%
                </div>
                <div className="line-through text-gray-400">
                  {item?.original_price.toLocaleString()} đ
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center">
            {item?.badges_new?.[0]?.text && (
              <div className="flex gap-2 items-center">
                <img
                  className="h-5 w-auto"
                  src={item?.badges_new?.[0]?.icon}
                  alt="badge icon"
                />
                <div className="text-[13px]">{item?.badges_new?.[0]?.text}</div>
              </div>
            )}
            {item?.badges_new?.[2]?.text?.includes("Made in") && (
              <div className="text-[13px]">{item?.badges_new?.[2]?.text}</div>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
