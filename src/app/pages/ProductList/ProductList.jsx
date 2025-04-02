import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ShowProductGrid from "./partials/showProductGrid"; // Import ShowProductGrid
import CategoryMenu from "./partials/CategoryMenu"; // Import CategoryMenu
import Filter from "./partials/Filter"; // Import Filter component

export default function ProductList() {
  const { categoryId, categoryName } = useParams(); // Lấy thông tin từ URL
  const [products, setProducts] = useState([]);
  const [thumbnail_url, setThumbnail_url] = useState("");
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState([]); // Lưu dữ liệu filter
  const [selectedFilters, setSelectedFilters] = useState({}); // Lưu các filter đã chọn

  useEffect(() => {
    if (!categoryId || !categoryName) {
      console.error("Category ID or Name is missing.");
      return;
    }

    // Fetch danh mục con cho CategoryMenu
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

    // Fetch sản phẩm và filters từ API
    const fetchProductsAndFilters = async () => {
      try {
        const filterParams = Object.keys(selectedFilters)
          .map((key) =>
            selectedFilters[key].map((value) => `${key}=${value}`).join("&")
          )
          .join("&");

        // Fetch product data with selected filters
        const productResponse = await axios.get(
          `https://tiki.vn/api/personalish/v1/blocks/listings?limit=40&include=advertisement&aggregations=2&version=home-persionalized&_v=&trackity_id=9c90522f-1eff-ae4d-1e1e-62f25a93045f&category=${categoryId}&page=1&${filterParams}&urlKey=${categoryName}`
        );
        setProducts(productResponse.data.data); // Lưu sản phẩm vào state
        setThumbnail_url(productResponse.data.block.icon); // Set icon nếu có

        // Fetch filter options from the same API response
        const filterResponse = productResponse.data.filters || [];
        setFilters(filterResponse); // Lưu filters vào state
      } catch (error) {
        console.error("Error fetching products and filters:", error);
      }
    };

    fetchCategories();
    fetchProductsAndFilters();
  }, [categoryId, categoryName, selectedFilters]); // Khi selectedFilters thay đổi, gọi lại API

  const handleFilterChange = (updatedFilters) => {
    setSelectedFilters(updatedFilters); // Cập nhật các bộ lọc đã chọn
  };

  const hasCategoryMenu = categories.length > 0; // Kiểm tra nếu có CategoryMenu

  return (
    <div className="p-5 flex">
      {/* Chỉ hiển thị CategoryMenu khi có dữ liệu */}
      {hasCategoryMenu && (
        <div className="w-1/4 p-5">
          <CategoryMenu categoryId={categoryId} />
        </div>
      )}

      <div
        className={`p-5 bg-white flex flex-col gap-5 ${
          hasCategoryMenu ? "lg:w-3/4" : "w-full flex justify-center" // Nếu không có CategoryMenu, căn giữa ShowProductGrid
        }`}
      >
        <h1 className="text-2xl font-bold mb-4">Sản phẩm - {categoryName}</h1>
        {/* Hiển thị filter */}
        <Filter filters={filters} onFilterChange={handleFilterChange} />
        {/* Hiển thị sản phẩm */}
        <ShowProductGrid data={products} />{" "}
        {/* Sử dụng ShowProductGrid để hiển thị sản phẩm */}
      </div>
    </div>
  );
}
