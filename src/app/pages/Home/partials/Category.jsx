import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Category() {
  const [categories, setCategories] = useState([]);

  // Lấy dữ liệu từ API
  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        "https://api.tiki.vn/raiden/v2/menu-config"
      );
      // Lấy danh sách các mục từ "items"
      const result = response.data?.menu_block?.items || [];
      setCategories(result);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="bg-white p-5 rounded-2xl w-64 h-screen overflow-y-auto sticky top-5 hide-scrollbar">
      <h2 className="text-xl font-bold mb-4">Danh mục</h2>
      <div className="flex flex-col gap-3">
        {categories.length > 0 ? (
          categories.map((category, index) => (
            <div
              key={index}
              className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded-xl cursor-pointer"
            >
              <img
                src={category.icon_url}
                alt={category.text}
                className="w-8 h-8 object-cover rounded-lg"
              />
              <p className="text-sm">{category.text}</p>
            </div>
          ))
        ) : (
          <p>Đang tải danh mục...</p> // Hiển thị khi chưa có dữ liệu
        )}
      </div>
    </div>
  );
}
