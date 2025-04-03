import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import PropTypes from "prop-types";
import "./SellerCoupons.css";

const SellerCoupons = ({
  productId,
  sellerId,
  loading = false,
  className = "",
}) => {
  const [couponData, setCouponData] = useState(null);
  const [isLoading, setIsLoading] = useState(loading);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);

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
        console.log("Processed coupon data:", data); // Kiểm tra dữ liệu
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
  console.log("rerender");

  const handleOpenModal = useCallback(() => {
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
  }, []);

  const CouponModal = React.memo(
    ({ showModal, coupons, onClose }) => {
      const modalRef = useRef(null);
      const scrollPosition = useRef(0);

      useEffect(() => {
        if (showModal && modalRef.current) {
          modalRef.current.scrollTop = scrollPosition.current;
        }
      }, [showModal]);

      const handleScroll = () => {
        if (modalRef.current) {
          scrollPosition.current = modalRef.current.scrollTop;
        }
      };

      if (!showModal) return null;

      const couponList = useMemo(() => {
        return coupons || [];
      }, [coupons]);

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={onClose}
          ></div>
          <div
            ref={modalRef}
            onScroll={handleScroll}
            className="relative bg-white rounded-lg w-full max-w-md mx-4 p-4 modal-content"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium">Mã Giảm Giá</h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-500"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="space-y-4">
              {couponList.map((coupon, index) => (
                <div
                  key={index}
                  className="flex items-center border border-gray-200 rounded-lg p-4 shadow-sm"
                >
                  <img
                    src={coupon.icon_url}
                    alt="Coupon Icon"
                    className="w-16 h-16 mr-4"
                  />
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      {coupon.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full mr-2"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="text-lg font-semibold text-gray-800">
                      {coupon.short_title}
                    </div>
                    <div className="text-sm text-gray-600">
                      {coupon.short_description}
                    </div>
                    <div className="text-xs text-gray-500">
                      HSD: {coupon.period}
                    </div>
                  </div>
                  <button className="ml-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                    Lưu
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    },
    (prevProps, nextProps) => {
      return (
        prevProps.showModal === nextProps.showModal &&
        prevProps.coupons === nextProps.coupons
      );
    }
  );

  if (isLoading) {
    return (
      <div className={`animate-pulse ${className}`}>
        <div className="flex justify-between items-center mb-2">
          <div className="h-5 bg-gray-200 rounded w-1/3"></div>
        </div>
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
        <div className="flex gap-2">
          {[...Array(2)].map((_, index) => (
            <div key={index} className="h-8 bg-gray-200 rounded w-20"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !couponData?.coupon_normal) {
    return null;
  }

  const { coupon_normal } = couponData;
  const { text, data = [] } = coupon_normal;
  const visibleCoupons = data.slice(0, 2);

  return (
    <>
      {data.length > 0 && (
        <div
          className={`bg-white p-3 rounded-sm w-full border-t border-b border-gray-200 ${className}`}
        >
          <div className="flex justify-between items-center mb-2">
            <div className="text-[15px] font-medium text-gray-800">
              Ưu đãi khác
            </div>
          </div>

          <div className="flex items-center justify-between text-[13px] mb-2">
            <span className="text-gray-700">{text}</span>
            <div className="flex items-center gap-2">
              {visibleCoupons.map((coupon, index) => (
                <button
                  key={index}
                  onClick={handleOpenModal}
                  className="px-2.5 py-1 border border-blue-500 text-blue-600 text-[13px] rounded hover:bg-blue-50 transition-colors"
                  title={`${coupon.short_title || coupon.label}\n${
                    coupon.short_description || ""
                  }`}
                >
                  {coupon.label}
                </button>
              ))}

              {data.length > 2 && (
                <button
                  onClick={handleOpenModal}
                  className="px-1.5 py-1 border border-blue-500 text-blue-600 rounded hover:bg-blue-50 transition-colors"
                  title="Xem thêm mã giảm giá"
                >
                  <svg
                    className="w-5 h-5"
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
          </div>
        </div>
      )}

      <CouponModal
        showModal={showModal}
        coupons={couponData?.coupon_normal?.data}
        onClose={handleCloseModal}
      />
    </>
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
