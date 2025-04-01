import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const SearchBar = () => {
  const [keyword, setKeyword] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const dropdownRef = useRef(null);

  // Hàm lấy giá trị cookie
  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
    return null;
  };

  // Hàm thiết lập trackity_id (giả lập nếu không tìm thấy)
  const getTrackityId = () => {
    let trackityId = getCookie("trackity");
    if (!trackityId) {
      console.warn(
        "Không tìm thấy trackity_id trong cookie, sử dụng giá trị giả lập"
      );
      trackityId = "9ca266ff-e45f-a26c-c34b-403e42e1af4c"; // Giá trị từ hình ảnh
    }
    return trackityId;
  };

  // Hàm gọi API tìm kiếm gợi ý bằng Axios
  const fetchSuggestions = async (query) => {
    const trackityId = getTrackityId();
    if (!trackityId) {
      setError("Không thể lấy trackity_id");
      return [];
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        "https://tiki.vn/api/v2/search/suggestion",
        {
          params: {
            trackity_id: trackityId,
            q: query,
          },
          headers: {
            Accept: "application/json, text/plain, */*",
            "Accept-Language":
              "vi-VN,vi;q=0.9,fr-FR;q=0.8,fr;q=0.7,en-US;q=0.6,en;q=0.5",
          },
        }
      );

      setIsLoading(false);
      return response.data.data || [];
    } catch (error) {
      console.error("Lỗi khi gọi API:", error);
      setError(
        error.response?.data?.message || "Lỗi khi gọi API (có thể do CORS)"
      );
      setIsLoading(false);
      return [];
    }
  };

  // Xử lý khi người dùng nhập từ khóa
  useEffect(() => {
    const debounceTimeout = setTimeout(async () => {
      if (keyword.length < 2) {
        setSuggestions([]);
        setIsDropdownOpen(false);
        setError(null);
        return;
      }

      const results = await fetchSuggestions(keyword);
      setSuggestions(results);
      setIsDropdownOpen(results.length > 0);
    }, 300); // Debounce 300ms

    return () => clearTimeout(debounceTimeout);
  }, [keyword]);

  // Ẩn dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Nhập từ khóa tìm kiếm..."
      />
      {isLoading && (
        <div className="absolute w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-10">
          Đang tải...
        </div>
      )}
      {error && (
        <div className="absolute w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-10 text-red-500">
          {error}
        </div>
      )}
      {isDropdownOpen && suggestions.length > 0 && !isLoading && !error && (
        <div className="absolute w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
          {suggestions.map((item, index) => (
            <div
              key={index}
              className="p-2 hover:bg-gray-100 cursor-pointer border-b border-gray-200 last:border-b-0"
              onClick={() => {
                window.location.href = item.url; // Chuyển hướng đến URL của gợi ý
              }}
            >
              {item.keyword}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
