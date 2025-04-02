import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

/**
 * SellerCoupons - Hiển thị các mã giảm giá của người bán
 *
 * @param {Object} props
 * @param {string} props.productId - ID sản phẩm
 * @param {string|number} props.sellerId - ID người bán
 * @param {boolean} props.loading - Trạng thái đang tải
 * @param {string} props.className - Class tùy chỉnh
 */
const SellerCoupons = ({
  productId,
  sellerId,
  loading = false,
  className = "",
}) => {
  console.log("SellerCoupons rendering with:", {
    productId,
    sellerId,
    loading,
  });

  const [couponData, setCouponData] = useState(null);
  const [isLoading, setIsLoading] = useState(loading);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCoupons = async () => {
      if (!productId || !sellerId) return;

      setIsLoading(true);
      try {
        const response = await fetch(
          `https://api.tiki.vn/raiden/v2/asa/seller/coupon?platform=desktop&pid=${productId}&seller_id=${sellerId}`
        );

        if (!response.ok) {
          throw new Error("Không thể tải mã giảm giá");
        }

        const data = await response.json();
        console.log("coupon data", data);
        setCouponData(data);
      } catch (err) {
        console.error("Lỗi khi tải mã giảm giá:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCoupons();
  }, [productId, sellerId]);

  // Nếu đang loading
  if (isLoading) {
    return (
      <div className={`bg-white p-4 rounded-sm ${className}`}>
        <div className="animate-pulse">
          <div className="flex justify-between items-center mb-2">
            <div className="h-5 bg-gray-200 rounded w-1/3"></div>
          </div>
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="flex gap-2">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="h-8 bg-gray-200 rounded w-20"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Nếu có lỗi hoặc không có dữ liệu
  if (error || !couponData || !couponData.coupon_normal) {
    console.log("Error or no data:", { error, couponData });
    return null;
  }

  const { coupon_normal } = couponData;
  const { text, labels = [], data = [] } = coupon_normal;

  console.log("Processed coupon data:", { text, labels, data });

  // Nếu không có mã giảm giá
  if (labels.length === 0 || data.length === 0) {
    console.log("No labels or data");
    return null;
  }

  // Hiển thị tối đa 3 mã giảm giá
  const visibleLabels = labels.slice(0, 3);
  console.log("Visible labels:", visibleLabels);

  return (
    <div className={`bg-white p-4 rounded-sm ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <div className="text-base font-medium">Ưu đãi khác</div>
        {labels.length > 3 && (
          <button className="text-blue-600 text-sm hover:underline flex items-center">
            Xem thêm
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}
      </div>

      <div className="flex items-center text-sm mb-2">
        <span className="text-gray-700">{text}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {visibleLabels.map((label, index) => {
          const couponDetail = data.find((item) => item.label === label) || {};
          console.log("Rendering coupon:", { label, couponDetail });

          return (
            <button
              key={index}
              className="px-3 py-1.5 border border-blue-500 text-blue-600 rounded-md hover:bg-blue-50 transition-colors"
              title={`${couponDetail.short_title || label}\n${
                couponDetail.short_description || ""
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

SellerCoupons.propTypes = {
  productId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
  sellerId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
  loading: PropTypes.bool,
  className: PropTypes.string,
};

export default SellerCoupons;
