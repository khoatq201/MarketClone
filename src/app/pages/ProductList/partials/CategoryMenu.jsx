import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Thêm useNavigate để điều hướng

export default function CategoryMenu({ categoryId }) {
  const [categories, setCategories] = useState([]);
  const [expandedCategories, setExpandedCategories] = useState({});
  const navigate = useNavigate(); // Khởi tạo hook navigate

  // Lấy dữ liệu từ API
  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        `https://tiki.vn/api/v2/categories?include=children&parent_id=${categoryId}`
      );
      setCategories(response.data.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [categoryId]);

  // Hàm để mở/đóng các danh mục con
  const toggleCategory = (id) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Hàm xử lý khi click vào một danh mục
  const handleCategoryClick = (categoryId, categoryName) => {
    // Chuyển hướng đến trang ProductList
    navigate(`/products/${categoryId}/${categoryName}`);
  };

  return (
    <div className="bg-white p-5 rounded-2xl w-64 h-screen overflow-y-auto sticky top-5 hide-scrollbar">
      <h2 className="text-xl font-bold mb-4">Danh mục</h2>
      <div className="flex flex-col gap-3">
        {categories.length > 0 ? (
          categories.map((category) => (
            <div key={category.id}>
              <div
                className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded-xl cursor-pointer"
                onClick={() => handleCategoryClick(category.id, category.name)} // Điều hướng khi click vào danh mục
              >
                <img
                  src={category.thumbnail_url}
                  alt={category.name}
                  className="w-8 h-8 object-cover rounded-lg"
                />
                <p className="text-sm">{category.name}</p>
                {category.children && category.children.length > 0 && (
                  <span
                    className="ml-auto"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCategory(category.id);
                    }}
                  >
                    {expandedCategories[category.id] ? "▲" : "▼"}
                  </span>
                )}
              </div>

              {/* Hiển thị danh mục con khi được mở */}
              {expandedCategories[category.id] && category.children && (
                <div className="pl-5">
                  {category.children.map((subCategory) => (
                    <div
                      key={subCategory.id}
                      className="p-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() =>
                        handleCategoryClick(subCategory.id, subCategory.name)
                      } // Điều hướng khi click vào danh mục con
                    >
                      <p className="text-sm">{subCategory.name}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        ) : (
          <p>Đang tải danh mục...</p>
        )}
      </div>
    </div>
  );
}
