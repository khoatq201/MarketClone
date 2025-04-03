import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ShowProductGrid from "./partials/showProductGrid";
import CategoryMenu from "./partials/CategoryMenu";
import Filter from "./partials/Filter";

export default function ProductList() {
  const { categoryId, categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [thumbnail_url, setThumbnail_url] = useState("");
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState({});

  useEffect(() => {
    if (!categoryId || !categoryName) {
      console.error("Category ID or Name is missing.");
      return;
    }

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

    const fetchProductsAndFilters = async () => {
      try {
        const filterParams = Object.keys(selectedFilters)
          .map((key) =>
            selectedFilters[key].map((value) => `${key}=${value}`).join("&")
          )
          .join("&");

        const productResponse = await axios.get(
          `https://tiki.vn/api/personalish/v1/blocks/listings?limit=40&include=advertisement&aggregations=2&version=home-persionalized&_v=&trackity_id=9c90522f-1eff-ae4d-1e1e-62f25a93045f&category=${categoryId}&page=1&${filterParams}&urlKey=${categoryName}`
        );
        setProducts(productResponse.data.data);
        setThumbnail_url(productResponse.data.block.icon);

        const filterResponse = productResponse.data.filters || [];
        setFilters(filterResponse);
      } catch (error) {
        console.error("Error fetching products and filters:", error);
      }
    };

    fetchCategories();
    fetchProductsAndFilters();
  }, [categoryId, categoryName, selectedFilters]); // Xóa selectedFilters khỏi dependencies để tránh gọi lại API không cần thiết

  const handleFilterChange = (updatedFilters) => {
    setSelectedFilters(updatedFilters);
  };

  const hasCategoryMenu = categories.length > 0;

  return (
    <div className="p-5 flex">
      {hasCategoryMenu && (
        <div className="w-1/4 p-0">
          <CategoryMenu categoryId={categoryId} />
        </div>
      )}

      <div
        className={`p-5 bg-white flex flex-col gap-5 rounded-2xl ${
          hasCategoryMenu ? "lg:w-3/4" : "w-full flex justify-center"
        }`}
      >
        <h1 className="text-2xl font-bold mb-4">Sản phẩm - {categoryName}</h1>
        <Filter
          filters={filters}
          onFilterChange={handleFilterChange}
          categoryId={categoryId} // Truyền categoryId vào Filter
        />
        <ShowProductGrid data={products} />
      </div>
    </div>
  );
}
