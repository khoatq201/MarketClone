import React, { useState, useEffect, useRef } from "react";
// Import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
// Import custom styles
import "./Detail.css";
import DeliveryInfo from "./components/DeliveryInfo";
import { CSSTransition, TransitionGroup } from "react-transition-group";
// Thêm import để sử dụng dữ liệu reviews
import { use } from "react";
import { Link, useParams } from "react-router-dom";
import SellerCoupons from "./components/SellerCoupons";

const AdditionalServices = ({ services }) => {
  if (!services || services.length === 0) return null;

  return (
    <div className="bg-white p-4 rounded-sm mt-4">
      <h3 className="font-medium text-gray-900 mb-3">Dịch vụ bổ sung</h3>
      <ul className="divide-y divide-gray-100">
        {services.map((service, index) => (
          <li key={index} className="flex justify-between items-center py-2">
            <div className="flex items-center gap-2">
              <img src={service.icon} alt={service.name} className="w-8 h-8" />
              <span className="text-gray-800">{service.display_text}</span>
            </div>
            <a href={service.url} className="text-blue-600 hover:underline">
              Đăng ký
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ProductOptions = ({ options }) => {
  const [selectedOptions, setSelectedOptions] = useState({});

  const handleOptionClick = (optionName, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: value,
    }));
  };

  if (!options || options.length === 0) return null;

  return (
    <div className="bg-white p-4 rounded-sm mt-4">
      <h3 className="font-medium text-gray-900 mb-3">Lựa chọn sản phẩm</h3>
      {options.map((option, index) => (
        <div key={index} className="mb-4">
          <h4 className="text-gray-800 mb-2">{option.name}</h4>
          <div className="flex gap-2">
            {option.values.map((value, idx) => (
              <div
                key={idx}
                onClick={() => handleOptionClick(option.name, value.label)}
                className={`flex items-center gap-2 border p-2 rounded cursor-pointer hover:bg-gray-100 ${
                  selectedOptions[option.name] === value.label
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300"
                }`}
              >
                {value.image && (
                  <img
                    src={value.image}
                    alt={value.label}
                    className="w-8 h-8"
                  />
                )}
                <span>{value.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const GiftOptions = ({ gifts }) => {
  if (!gifts || gifts.length === 0) return null;

  return (
    <div className="bg-white p-4 rounded-sm mt-4">
      <h3 className="font-medium text-gray-900 mb-3">Quà tặng kèm</h3>
      <ul className="divide-y divide-gray-100">
        {gifts.map((gift, index) => (
          <li key={index} className="flex items-center gap-4 py-2">
            <img
              src={gift.thumbnail_url}
              alt={gift.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div>
              <h4 className="text-gray-800">{gift.name}</h4>
              <span className="text-red-500">{gift.price} ₫</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Detail = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [showLightbox, setShowLightbox] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const itemsPerPage = 8; // Adjust to 8 items per page for 2 rows of 4 items each
  const [currentSlide, setCurrentSlide] = useState(0);
  const { id, id2 } = useParams();
  const [productData, setProductData] = useState({});
  const [pdpData, setPdpData] = useState({});
  const [sellerData, setSellerData] = useState({});
  const [comments, setComments] = useState([]);
  const [reviewData, setReviewData] = useState({
    rating_average: 5,
    reviews_count: 0,
    stars: {
      1: { count: 0, percent: 0 },
      2: { count: 0, percent: 0 },
      3: { count: 0, percent: 0 },
      4: { count: 0, percent: 0 },
      5: { count: 0, percent: 0 },
    },
    review_photo: { total: 0, total_photo: 0 },
  });
  const [reviewImages, setReviewImages] = useState([]);
  const [currentPageComment, setCurrentPageComment] = useState(1);
  const [totalPagesComment, setTotalPagesComment] = useState(1);
  const [loading, setLoading] = useState(false);
  const intervalRef = useRef(null);

  const handlePrevPageComment = () => {
    if (currentPageComment > 1) setCurrentPageComment((prev) => prev - 1);
  };

  const handleNextPageComment = () => {
    if (currentPageComment < totalPagesComment)
      setCurrentPageComment((prev) => prev + 1);
  };

  useEffect(() => {
    const bannerItems =
      pdpData?.widgets?.filter(
        (widget) => widget.code === "banner_under_thumbnail"
      ) || [];

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === bannerItems.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(intervalRef.current);
  }, [pdpData]);
  useEffect(() => {
    const fetchPdpData = async () => {
      try {
        const response = await fetch(
          `https://tiki.vn/api/personalish/v2/pdp?strategy=new_pdp&mpid=${id}&spid=${id2}`
        );
        const data = await response.json();
        setPdpData(data);
        console.log(data);
      } catch (error) {
        console.error("Error fetching PDP data:", error);
      }
    };
    fetchPdpData();
  }, [id, id2]);

  useEffect(() => {
    const fetchSeller = async () => {
      if (!productData?.current_seller?.id) return; // Wait until productData is available
      try {
        const response = await fetch(
          `https://api.tiki.vn/product-detail/v2/widgets/seller?seller_id=${productData.current_seller.id}&mpid=${id}&spid=${id2}&platform=desktop&version=3`
        );
        const data = await response.json();
        setSellerData(data);
        console.log(data);
      } catch (error) {
        console.error("Error fetching seller data:", error);
      }
    };
    fetchSeller();
  }, [productData, id, id2]); // Add productData as a dependency

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://tiki.vn/api/v2/products/${id}?platform=web&spid=${id2}&version=3`
        );
        const data = await response.json();
        setProductData(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    fetchData();
  }, [id, id2]);

  const fetchComments = async (page) => {
    if (!productData?.current_seller?.id) {
      console.warn("Seller ID is not available yet.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://tiki.vn/api/v2/reviews?limit=5&include=comments,contribute_info,attribute_vote_summary&sort=score%7Cdesc,id%7Cdesc,stars%7Call&page=${page}&spid=${id2}&product_id=${id}&seller_id=${productData.current_seller.id}`
      );
      const data = await response.json();
      console.log("Reviews data:", data);

      if (data && data.data) {
        setComments(data.data);
        setReviewData({
          rating_average: data.rating_average || 5,
          reviews_count: data.reviews_count || 0,
          stars: data.stars || {
            1: { count: 0, percent: 0 },
            2: { count: 0, percent: 0 },
            3: { count: 0, percent: 0 },
            4: { count: 0, percent: 0 },
            5: { count: 0, percent: 0 },
          },
          review_photo: data.review_photo || { total: 0, total_photo: 0 },
        });
        setTotalPagesComment(data.paging.last_page);
      }
    } catch (error) {
      console.error("Error fetching comments:", error);
      setComments([]);
      setTotalPagesComment(1);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviewImages = async () => {
    if (!productData?.current_seller?.id) {
      console.warn("Seller ID is not available yet.");
      return;
    }

    try {
      const response = await fetch(
        `https://tiki.vn/api/v2/reviews?product_id=${id}&include=comments&page=1&limit=-1&top=true&spid=${id2}&seller_id=${productData.current_seller.id}`
      );
      const data = await response.json();
      console.log("Review images data:", data);

      // Extract all images from all reviews
      const allImages = [];
      if (data) {
        data.forEach((review) => {
          if (review.images && review.images.length > 0) {
            review.images.forEach((img) => {
              allImages.push(img);
            });
          }
        });
      }
      setReviewImages(allImages);
    } catch (error) {
      console.error("Error fetching review images:", error);
    }
  };

  useEffect(() => {
    if (productData?.current_seller?.id) {
      fetchComments(currentPageComment);
      fetchReviewImages();
    }
  }, [productData, currentPageComment]);

  const similarProducts =
    pdpData?.widgets?.find((widget) => widget.code === "similar_products")
      ?.items || [];

  const topDeals =
    pdpData?.widgets?.find((widget) => widget.code === "pdp_hero_sku")?.items ||
    [];

  const totalPages = Math.ceil(similarProducts.length / itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleIncreaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const paginatedItems = similarProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const [topDealsPage, setTopDealsPage] = useState(1);
  const topDealsPerPage = 4;
  const totalTopDealsPages = Math.ceil(topDeals.length / topDealsPerPage);

  const handleNextTopDealsPage = () => {
    if (topDealsPage < totalTopDealsPages) {
      setTopDealsPage((prev) => prev + 1);
    }
  };

  const handlePrevTopDealsPage = () => {
    if (topDealsPage > 1) {
      setTopDealsPage((prev) => prev - 1);
    }
  };

  const paginatedTopDeals = topDeals.slice(
    (topDealsPage - 1) * topDealsPerPage,
    topDealsPage * topDealsPerPage
  );

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsDataLoaded(true);
    }, 500); // Adjust delay as needed
    return () => clearTimeout(timer);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
  };

  const handleImageClick = (index) => {
    setCurrentImageIndex(index);
    setShowLightbox(true);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? productData.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === productData.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingCart = cart.find(
      (item) => item.id === id && item.id2 === id2
    );
    if (existingCart) {
      alert("Sản phẩm đã tồn tại trong giỏ hàng!");
      return;
    }
    const newItem = {
      id,
      id2,
      short_description: productData.short_description,
      original_price: productData.original_price,
      price: productData.price,
      img_url: productData.images[0].base_url,
      product_links: productData.product_links,
      seller_id: productData.current_seller?.id,
      seller_name: productData.current_seller?.name,
      seller_logo: sellerData.data.seller?.icon,
      seller_url: productData.current_seller?.link,
      name: productData.name,
      quantity: quantity,
    };

    cart.push(newItem);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Sản phẩm đã được thêm vào giỏ hàng!");
  };

  return (
    <div className="bg-gray-100 min-h-screen py-4">
      <div className="mx-[10px]">
        <div className="flex gap-4">
          {/* Wrapper cho cột hình ảnh và thông tin - Thêm flex-col để sắp xếp dọc */}
          <div className="flex flex-col gap-4 flex-1">
            {/* Row 1: Hình ảnh và thông tin sản phẩm */}
            <div className="flex gap-4">
              {/* Cột trái - Hình ảnh sản phẩm - thêm sticky */}
              <div
                className="w-[350px] self-start sticky top-4 hide-scrollbar"
                style={{ maxHeight: "calc(100vh - 32px)" }}
              >
                <div className="bg-white rounded-sm p-4 h-fit">
                  <div className="relative aspect-square rounded-sm overflow-hidden border border-gray-200">
                    <Swiper
                      spaceBetween={10}
                      navigation={true}
                      thumbs={{ swiper: thumbsSwiper }}
                      modules={[FreeMode, Navigation, Thumbs]}
                      className="h-full product-main-slider"
                    >
                      {productData?.images?.map((image, index) => (
                        <SwiperSlide key={index}>
                          <div
                            className="cursor-zoom-in w-full h-full"
                            onClick={() => handleImageClick(index)}
                          >
                            <img
                              src={image.base_url}
                              alt={`Product ${index + 1}`}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                  <div className="mt-4">
                    <Swiper
                      onSwiper={setThumbsSwiper}
                      spaceBetween={10}
                      slidesPerView={6}
                      freeMode={true}
                      watchSlidesProgress={true}
                      modules={[FreeMode, Navigation, Thumbs]}
                      className="product-thumbs-slider"
                    >
                      {productData?.images?.map((image, index) => (
                        <SwiperSlide key={index}>
                          <div className="cursor-pointer border border-gray-200 rounded-sm overflow-hidden hover:border-blue-500">
                            <img
                              src={image.thumbnail_url}
                              alt={`Thumbnail ${index + 1}`}
                              className="w-full h-full object-contain aspect-square"
                            />
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </div>

                {/* Thông tin nổi bật */}
                {productData?.highlight?.items &&
                  productData.highlight.items.length > 0 && (
                    <div className="bg-white rounded-sm p-4 mt-4">
                      <h3 className="font-medium text-gray-900 mb-3">
                        Đặc điểm nổi bật
                      </h3>
                      <ul className="space-y-2">
                        {productData.highlight.items.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <div className="min-w-[20px] mt-1">
                              <svg
                                className="w-5 h-5 text-blue-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                            </div>
                            <span className="text-gray-600">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>

              {/* Cột giữa - Thông tin sản phẩm */}
              <div
                className="flex-1 bg-white rounded-sm p-4"
                style={{ maxWidth: "700px" }}
              >
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    {productData?.badges_v3?.map((badge, index) => (
                      <img
                        key={index}
                        src={badge.icon}
                        alt={badge.text || `Badge ${index + 1}`}
                        className="h-5"
                      />
                    ))}
                  </div>
                  <span className="text-gray-500 flex-wrap">
                    {productData?.authors ? "Tác Giả: " : "Thương Hiệu: "}
                    <span className="text-blue-600 hover:text-blue-800 cursor-pointer">
                      {productData?.brand?.name ||
                        (productData?.authors &&
                          productData.authors[0]?.name) ||
                        "Không xác định"}
                    </span>
                  </span>
                </div>
                <h1 className="text-xl leading-7 mb-2 line-clamp-2 overflow-hidden text-ellipsis">
                  {productData?.name}
                </h1>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400 font-medium">
                      {productData?.rating_average?.toFixed(1) || 0}
                    </span>
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => {
                        const rating = productData?.rating_average || 0;
                        const filled = rating >= star;
                        const halfFilled = rating > star - 1 && rating < star;

                        return (
                          <div key={star} className="relative">
                            {/* Ngôi sao rỗng làm nền */}
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                              />
                            </svg>

                            {/* Phần sao được tô màu */}
                            <div
                              className="absolute inset-0 overflow-hidden"
                              style={{
                                width: filled
                                  ? "100%"
                                  : halfFilled
                                  ? "50%"
                                  : "0%",
                              }}
                            >
                              <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                              </svg>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <span className="text-gray-500">
                      ({productData?.review_count || 0})
                    </span>
                  </div>
                  <div className="text-gray-500 border-l border-gray-300 pl-4">
                    {productData?.quantity_sold?.text || "Đã bán 0"}
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-sm mb-4">
                  <div className="flex items-center gap-2">
                    <div className="text-3xl font-medium text-red-500">
                      {formatPrice(productData?.price)}
                    </div>
                    {productData?.discount_rate > 0 && (
                      <>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 line-through text-base">
                            {formatPrice(productData?.list_price)}
                          </span>
                          <span className="text-red-500 text-base">
                            -{productData?.discount_rate}%
                          </span>
                        </div>
                        <div className="relative group">
                          <svg
                            className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <div className="absolute hidden group-hover:block bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-56 p-3 bg-white text-gray-600 text-sm rounded-lg shadow-lg border border-gray-100">
                            <div className="space-y-2">
                              <p className="font-medium text-gray-900 pb-2 border-b border-gray-100">
                                Chi tiết giá
                              </p>
                              <div className="flex justify-between items-center">
                                <span className="text-gray-500">Giá gốc:</span>
                                <span className="font-medium">
                                  {formatPrice(productData?.list_price)}
                                </span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-gray-500">Giá bán:</span>
                                <span className="font-medium text-red-500">
                                  {formatPrice(productData?.price)}
                                </span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-gray-500">Giảm:</span>
                                <span className="font-medium text-green-500">
                                  -{productData?.discount_rate}%
                                </span>
                              </div>
                            </div>
                            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 rotate-45 bg-white border-b border-r border-gray-100"></div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <ProductOptions options={productData.configurable_options} />
                <DeliveryInfo />
                <GiftOptions gifts={productData.product_links} />
                <div className="mb-4">
                  <SellerCoupons
                    productId={id2}
                    sellerId={productData?.current_seller?.id}
                    loading={!isDataLoaded}
                  />
                </div>
                {/* Additional Services Section */}
                <AdditionalServices
                  services={productData?.installment_info_v3}
                />
                {/* Phần Sản phẩm tương tự */}
                <div className="mt-6">
                  <h3 className="font-medium text-gray-900 mb-4 text-lg">
                    Sản phẩm tương tự
                  </h3>
                  {similarProducts.length > 0 ? (
                    <>
                      <div className="relative">
                        <CSSTransition
                          key={currentPage}
                          timeout={300}
                          classNames="slide-horizontal"
                        >
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {paginatedItems.map((item) => (
                              <Link
                                key={item.id}
                                to={`/productDetail/${item.id}/${item.default_spid}`}
                                className="product-card bg-white rounded-sm p-3 border border-gray-200 hover:shadow-md transition-shadow"
                              >
                                <div className="relative aspect-square mb-3">
                                  <img
                                    src={item.thumbnail_url}
                                    alt={item.name}
                                    className="w-full h-full object-contain rounded-sm"
                                  />
                                  {item.discount_rate > 0 && (
                                    <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
                                      -{item.discount_rate}%
                                    </span>
                                  )}
                                </div>
                                <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                                  {item.name}
                                </h4>
                                <div className="flex flex-col mb-1">
                                  <span className="text-red-500 font-medium text-sm">
                                    {formatPrice(item.price)}
                                  </span>
                                  {item.discount_rate > 0 &&
                                    item.price !== item.list_price && (
                                      <span className="text-gray-500 line-through text-xs">
                                        {formatPrice(item.list_price)}
                                      </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-1">
                                  <div className="flex text-yellow-400">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <svg
                                        key={star}
                                        className={`w-4 h-4 ${
                                          star <=
                                          Math.round(item.rating_average || 0)
                                            ? "fill-current"
                                            : "fill-none"
                                        }`}
                                        viewBox="0 0 24 24"
                                      >
                                        <path
                                          stroke="currentColor"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth={2}
                                          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                        />
                                      </svg>
                                    ))}
                                  </div>
                                  <span className="text-gray-500 text-sm">
                                    ({item.review_count || 0})
                                  </span>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </CSSTransition>
                      </div>
                      <div className="flex justify-center mt-4 gap-2">
                        <button
                          onClick={handlePrevPage}
                          disabled={currentPage === 1}
                          className={`w-10 h-10 flex items-center justify-center rounded-full border ${
                            currentPage === 1
                              ? "border-gray-300 text-gray-400 cursor-not-allowed"
                              : "border-blue-500 text-blue-500 hover:bg-blue-100"
                          }`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 19l-7-7 7-7"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={handleNextPage}
                          disabled={currentPage === totalPages}
                          className={`w-10 h-10 flex items-center justify-center rounded-full border ${
                            currentPage === totalPages
                              ? "border-gray-300 text-gray-400 cursor-not-allowed"
                              : "border-blue-500 text-blue-500 hover:bg-blue-100"
                          }`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      </div>
                    </>
                  ) : (
                    <p className="text-gray-500">Không có sản phẩm tương tự.</p>
                  )}
                </div>

                {/* Top Deals Section */}
                <div className="mt-6">
                  <h3 className="font-medium text-gray-900 mb-4 text-lg">
                    Top Deals
                  </h3>
                  {topDeals.length > 0 ? (
                    <>
                      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {paginatedTopDeals.map((deal) => (
                          <Link
                            key={deal.id}
                            to={`/productDetail/${deal.id}/${deal.default_spid}`}
                            className="product-card bg-white rounded-sm p-3 border border-gray-200 hover:shadow-md transition-shadow"
                          >
                            <div className="relative aspect-square mb-3">
                              <img
                                src={deal.thumbnail_url}
                                alt={deal.name}
                                className="w-full h-full object-contain rounded-sm"
                              />
                              {deal.discount_rate > 0 && (
                                <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
                                  -{deal.discount_rate}%
                                </span>
                              )}
                            </div>
                            <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                              {deal.name}
                            </h4>
                            <div className="flex flex-col mb-1">
                              <span className="text-red-500 font-medium text-sm">
                                {formatPrice(deal.price)}
                              </span>
                              {deal.discount_rate > 0 &&
                                deal.price !== deal.list_price && (
                                  <span className="text-gray-500 line-through text-xs">
                                    {formatPrice(deal.list_price)}
                                  </span>
                                )}
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="flex text-yellow-400">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <svg
                                    key={star}
                                    className={`w-4 h-4 ${
                                      star <=
                                      Math.round(deal.rating_average || 0)
                                        ? "fill-current"
                                        : "fill-none"
                                    }`}
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      stroke="currentColor"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                    />
                                  </svg>
                                ))}
                              </div>
                              <span className="text-gray-500 text-sm">
                                ({deal.review_count || 0})
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="flex justify-center mt-4 gap-2">
                        <button
                          onClick={handlePrevTopDealsPage}
                          disabled={topDealsPage === 1}
                          className={`w-10 h-10 flex items-center justify-center rounded-full border ${
                            topDealsPage === 1
                              ? "border-gray-300 text-gray-400 cursor-not-allowed"
                              : "border-blue-500 text-blue-500 hover:bg-blue-100"
                          }`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 19l-7-7 7-7"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={handleNextTopDealsPage}
                          disabled={topDealsPage === totalTopDealsPages}
                          className={`w-10 h-10 flex items-center justify-center rounded-full border ${
                            topDealsPage === totalTopDealsPages
                              ? "border-gray-300 text-gray-400 cursor-not-allowed"
                              : "border-blue-500 text-blue-500 hover:bg-blue-100"
                          }`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      </div>
                    </>
                  ) : (
                    <p className="text-gray-500">
                      Không có sản phẩm Top Deals.
                    </p>
                  )}
                </div>
                {/* Thông tin chi tiết */}
                <div className="space-y-4">
                  {/* Thông tin chung */}
                  <div className="bg-white rounded-sm p-4 border border-gray-100">
                    <h3 className="font-medium text-gray-900 mb-3">
                      Thông tin chi tiết
                    </h3>
                    <div className="divide-y divide-gray-100">
                      {productData?.specifications?.map(
                        (spec) =>
                          spec.name === "Thông tin chung" &&
                          spec.attributes.map((attr) => (
                            <div key={attr.code} className="py-3 flex">
                              <div className="w-[180px] text-gray-500">
                                {attr.name}
                              </div>
                              <div className="flex-1 text-gray-800">
                                {attr.value}
                              </div>
                            </div>
                          ))
                      )}
                    </div>
                  </div>

                  {/* Thông tin khác */}
                  {productData?.specifications?.map(
                    (spec) =>
                      spec.name !== "Thông tin chung" && (
                        <div
                          key={spec.name}
                          className="bg-white rounded-sm p-4 border border-gray-100"
                        >
                          <h3 className="font-medium text-gray-900 mb-3">
                            {spec.name}
                          </h3>
                          <div className="divide-y divide-gray-100">
                            {spec.attributes.map((attr) => (
                              <div key={attr.code} className="py-3 flex">
                                <div className="w-[180px] text-gray-500">
                                  {attr.name}
                                </div>
                                <div className="flex-1 text-gray-800">
                                  {attr.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                  )}

                  {/* Mô tả sản phẩm */}
                  {productData?.description && (
                    <div className="bg-white rounded-sm p-4 border border-gray-100">
                      <h3 className="font-medium text-gray-900 mb-3">
                        Mô tả sản phẩm
                      </h3>
                      <div className="relative">
                        <div
                          className={`text-gray-600 space-y-4 overflow-hidden transition-all duration-300 ${
                            isDescriptionExpanded ? "" : "max-h-[150px]"
                          }`}
                          dangerouslySetInnerHTML={{
                            __html: productData.description,
                          }}
                        />
                        {!isDescriptionExpanded && (
                          <div className="absolute bottom-0 left-0 right-0 h-[80px] bg-gradient-to-t from-white via-white to-transparent pointer-events-none" />
                        )}
                      </div>
                      <button
                        onClick={() =>
                          setIsDescriptionExpanded(!isDescriptionExpanded)
                        }
                        className="mt-1 text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                      >
                        {isDescriptionExpanded ? "Thu gọn" : "Xem thêm"}
                        <svg
                          className={`w-5 h-5 transition-transform duration-300 ${
                            isDescriptionExpanded ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                    </div>
                  )}

                  {/* Thông tin bảo hành */}
                  <div className="bg-white rounded-sm p-4 border border-gray-100">
                    <h3 className="font-medium text-gray-900 mb-3">
                      Thông tin bảo hành
                    </h3>
                    <div className="flex items-center gap-2">
                      <span>Hướng dẫn bảo hành:</span>
                      <a href="#" className="text-blue-600 hover:text-blue-800">
                        Xem chi tiết
                      </a>
                    </div>
                  </div>

                  {/* An tâm mua sắm */}
                  <div className="bg-white rounded-sm p-4 border border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-gray-900">
                        An tâm mua sắm
                      </h3>
                      <svg
                        className="w-6 h-6 text-gray-400"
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
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <svg
                          className="w-6 h-6 text-blue-500 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span>Được đóng kiểm khi nhận hàng</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <svg
                          className="w-6 h-6 text-blue-500 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                          />
                        </svg>
                        <div>
                          <div>Được hoàn tiền 200% nếu là hàng giả.</div>
                          <a
                            href="#"
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            Chi tiết
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <svg
                          className="w-6 h-6 text-blue-500 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z"
                          />
                        </svg>
                        <div>
                          <div>Đổi trả miễn phí trong 30 ngày. Được đổi ý.</div>
                          <a
                            href="#"
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            Chi tiết
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Phần đánh giá/comment sản phẩm */}
            <div className="bg-white rounded-sm p-4 border border-gray-200">
              <h2 className="text-xl font-medium text-gray-900 mb-4">
                Khách hàng đánh giá
              </h2>

              {/* Main grid layout */}
              <div className="grid grid-cols-2 gap-0 mb-6 relative">
                {/* Đường phân cách dọc ở giữa */}
                <div className="absolute top-0 bottom-0 left-1/2 -ml-px w-px bg-gray-200"></div>

                {/* Left column - Overview and star ratings */}
                <div className="pl-2 pr-8">
                  <div className="text-base font-medium mb-3">Tổng quan</div>
                  <div className="flex items-center mb-5">
                    <div className="text-6xl font-bold mr-3">
                      {reviewData.rating_average.toFixed(1)}
                    </div>
                    <div>
                      {/* Sao với tô màu theo giá trị thập phân */}
                      <div className="flex mb-1">
                        {[...Array(5)].map((_, index) => {
                          const starValue = Math.min(
                            Math.max(reviewData.rating_average - index, 0),
                            1
                          );
                          return (
                            <div key={index} className="relative w-5 h-5">
                              {/* Ngôi sao xám làm nền */}
                              <svg
                                className="w-5 h-5 text-gray-300 absolute"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                              </svg>
                              {/* Ngôi sao vàng với độ lấp đầy tương ứng */}
                              <div
                                className="absolute top-0 left-0 overflow-hidden"
                                style={{ width: `${starValue * 100}%` }}
                              >
                                <svg
                                  className="w-5 h-5 text-yellow-400"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="text-sm text-gray-500">
                        ({reviewData.reviews_count} đánh giá)
                      </div>
                    </div>
                  </div>

                  {/* Star ratings section - thanh rating bar nhỏ hơn về chiều cao */}
                  <div>
                    {/* 5 stars row */}
                    <div className="flex items-center mb-2.5">
                      <div className="flex items-center w-[90px]">
                        <div className="text-yellow-400 flex">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className="w-4 h-4"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                      <div
                        className="flex-grow bg-gray-200 rounded-full h-1.5 mx-2"
                        style={{ maxWidth: "280px" }}
                      >
                        <div
                          className="bg-yellow-400 h-1.5 rounded-full"
                          style={{
                            width: `${reviewData.stars[5]?.percent || 0}%`,
                          }}
                        ></div>
                      </div>
                      <div className="text-sm text-gray-600 w-8 text-right">
                        {reviewData.stars[5]?.count || 0}
                      </div>
                    </div>

                    {/* Các thanh rating khác */}
                    {[4, 3, 2, 1].map((rating) => (
                      <div key={rating} className="flex items-center mb-2.5">
                        <div className="flex items-center w-[90px]">
                          <div className="flex">
                            <div className="text-yellow-400 flex">
                              {[...Array(rating)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-4 h-4"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                              ))}
                            </div>
                            <div className="text-gray-300 flex">
                              {[...Array(5 - rating)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-4 h-4"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div
                          className="flex-grow bg-gray-200 rounded-full h-1.5 mx-2"
                          style={{ maxWidth: "280px" }}
                        >
                          <div
                            className="bg-yellow-400 h-1.5 rounded-full"
                            style={{
                              width: `${
                                reviewData.stars[rating]?.percent || 0
                              }%`,
                            }}
                          ></div>
                        </div>
                        <div className="text-sm text-gray-600 w-8 text-right">
                          {reviewData.stars[rating]?.count || 0}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right column - Image gallery */}
                <div className="pl-8 pr-2">
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-base font-medium">
                      Tất cả hình ảnh ({reviewImages.length || 0})
                    </div>
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:underline"
                    >
                      Xem tất cả
                    </a>
                  </div>
                  <div className="flex gap-1.5">
                    {reviewImages.slice(0, 6).map((img, idx) => (
                      <div
                        key={idx}
                        className="relative overflow-hidden rounded-md border border-gray-100"
                        style={{ height: "85px", width: "85px" }}
                      >
                        <img
                          src={img.full_path}
                          alt={`Review image ${idx}`}
                          className="absolute inset-0 h-full w-full object-cover hover:opacity-90 cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Đường ngăn cách trên phần lọc */}
              <div className="h-px bg-gray-200 mb-4"></div>

              {/* Filter options */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-gray-700 mr-2">Lọc theo:</span>
                <button className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm">
                  Mới nhất
                </button>
                <button className="px-3 py-1 rounded-full border border-gray-300 text-sm">
                  Có hình ảnh
                </button>
                <button className="px-3 py-1 rounded-full border border-gray-300 text-sm">
                  Đã mua hàng
                </button>
                <button className="px-3 py-1 rounded-full border border-gray-300 text-sm">
                  5 sao
                </button>
                <button className="px-3 py-1 rounded-full border border-gray-300 text-sm">
                  4 sao
                </button>
                <button className="px-3 py-1 rounded-full border border-gray-300 text-sm">
                  3 sao
                </button>
                <button className="px-3 py-1 rounded-full border border-gray-300 text-sm">
                  2 sao
                </button>
                <button className="px-3 py-1 rounded-full border border-gray-300 text-sm">
                  1 sao
                </button>
              </div>

              {/* Đường ngăn cách dưới phần lọc */}
              <div className="h-px bg-gray-200 mb-4"></div>

              {/* Comments list - Keep the existing code */}
              {loading ? (
                <p>Đang tải...</p>
              ) : comments.length === 0 ? (
                <p>Chưa có đánh giá nào cho sản phẩm này.</p>
              ) : (
                <>
                  {comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="border-b border-gray-200 pb-4 mb-4"
                    >
                      <div className="flex items-start">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 mr-3 flex-shrink-0">
                          {comment.created_by?.avatar_url ? (
                            <img
                              src={
                                comment.created_by.avatar_url.startsWith("//")
                                  ? `https:${comment.created_by.avatar_url}`
                                  : comment.created_by.avatar_url
                              }
                              alt={comment.created_by.name}
                              className="w-10 h-10 rounded-full"
                            />
                          ) : (
                            comment.created_by?.name?.charAt(0) || "U"
                          )}
                        </div>

                        <div className="flex-1">
                          <div className="font-medium">
                            {comment.created_by?.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {
                              comment.created_by?.contribute_info?.summary
                                ?.joined_time
                            }
                          </div>

                          <div className="flex items-center mt-1 mb-2">
                            <div className="flex text-yellow-400">
                              {Array(5)
                                .fill(0)
                                .map((_, idx) => (
                                  <svg
                                    key={idx}
                                    className="w-4 h-4"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                  </svg>
                                ))}
                            </div>
                            <span className="ml-2">{comment.title}</span>

                            {comment.attributes?.includes("Mua từ nhà bán") && (
                              <div className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full flex items-center">
                                <svg
                                  className="w-3 h-3 mr-1"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                                Đã mua hàng
                              </div>
                            )}
                          </div>

                          <div className="text-gray-700 mb-2">
                            {comment.timeline?.content || comment.content}
                          </div>

                          {/* Display images if any */}
                          {comment.images && comment.images.length > 0 && (
                            <div className="flex gap-2 mb-3">
                              {comment.images.map((img, idx) => (
                                <img
                                  key={idx}
                                  src={img.full_path}
                                  className="w-16 h-16 object-cover rounded-md"
                                  alt={`Review ${idx}`}
                                />
                              ))}
                            </div>
                          )}

                          <div className="text-sm text-gray-500 mb-2">
                            Đánh giá vào{" "}
                            {new Date(
                              comment.created_at * 1000
                            ).toLocaleDateString("vi-VN")}{" "}
                            •{" "}
                            {comment.timeline?.explain?.replace(
                              "Khi viết đánh giá, khách hàng ",
                              ""
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <button className="flex items-center gap-1 text-gray-500 text-sm">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905a3.61 3.61 0 01-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                                />
                              </svg>
                              {comment.thank_count}
                            </button>
                            <button className="flex items-center gap-1 text-gray-500 text-sm">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                                />
                              </svg>
                              {comment.comment_count}
                            </button>
                            <button className="flex items-center gap-1 text-gray-500 text-sm ml-auto">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                                />
                              </svg>
                              Chia sẻ
                            </button>
                          </div>

                          {/* Seller responses */}
                          {comment.comments && comment.comments.length > 0 && (
                            <div className="mt-4 pl-4 border-l-2 border-gray-200">
                              {comment.comments.map((reply) => (
                                <div key={reply.id} className="mb-2">
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={reply.avatar_url}
                                      alt={reply.fullname}
                                      className="w-6 h-6 rounded-full"
                                    />
                                    <span className="font-medium text-sm">
                                      {reply.fullname}
                                    </span>
                                    <span className="text-xs text-blue-500">
                                      <svg
                                        className="w-4 h-4 inline"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                      >
                                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                      </svg>
                                    </span>
                                    <span className="text-xs text-gray-500">
                                      {new Date(
                                        reply.create_at * 1000
                                      ).toLocaleDateString("vi-VN")}
                                    </span>
                                  </div>
                                  <p className="text-sm text-gray-700 mt-1">
                                    {reply.content}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Pagination - Keep the existing code */}
                  <div className="flex justify-between items-center mt-4">
                    <button
                      onClick={handlePrevPageComment}
                      disabled={currentPageComment === 1}
                      className={`px-4 py-2 border rounded ${
                        currentPageComment === 1
                          ? "border-gray-300 text-gray-400 cursor-not-allowed"
                          : "border-blue-500 text-blue-500 hover:bg-blue-100"
                      }`}
                    >
                      Trang trước
                    </button>
                    <span>
                      Trang {currentPageComment} / {totalPagesComment}
                    </span>
                    <button
                      onClick={handleNextPageComment}
                      disabled={currentPageComment === totalPagesComment}
                      className={`px-4 py-2 border rounded ${
                        currentPageComment === totalPagesComment
                          ? "border-gray-300 text-gray-400 cursor-not-allowed"
                          : "border-blue-500 text-blue-500 hover:bg-blue-100"
                      }`}
                    >
                      Trang sau
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Cột phải - Nhà cung cấp, số lượng, và nút đặt hàng */}
          <div
            className="w-[300px] bg-white rounded-sm p-4 border border-gray-200 self-start sticky top-4 "
            style={{ maxHeight: "calc(100vh - 32px)", overflowY: "auto" }}
          >
            {/* Seller Section */}
            <div className="flex items-center gap-2">
              <img
                src={sellerData?.data?.seller?.icon}
                alt={sellerData?.data?.seller?.name}
                className="w-10 h-10 rounded-full border border-gray-200"
              />
              <div className="flex flex-col">
                <Link
                  to={sellerData?.data?.seller?.url}
                  className="text-gray-700 font-medium flex items-center gap-2"
                >
                  {sellerData?.data?.seller?.name || "Tiki Trading"}
                  <img
                    src={sellerData.data?.seller?.badge_img?.url}
                    alt="Official Badge"
                    className="w-15 h-5"
                  />
                </Link>
                <p className="text-gray-500 text-sm flex items-center gap-1">
                  {sellerData?.data?.seller?.info[0]?.title}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                  {sellerData?.data?.seller?.info[0]?.sub_title || "5.5tr+"}
                </p>
              </div>
            </div>
            <hr className="mb-4 mt-4 border-gray-300" />
            {/* Quantity Selector */}
            <div className="mb-4">
              <h3 className="text-gray-900 font-medium text-lg">Số Lượng</h3>
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={handleDecreaseQuantity}
                  className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                >
                  -
                </button>
                <input
                  type="text"
                  value={quantity}
                  readOnly
                  className="w-12 h-8 text-center border border-gray-300 rounded"
                />
                <button
                  onClick={handleIncreaseQuantity}
                  className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Price Section */}
            <div className="mb-4">
              <h3 className="text-gray-900 font-medium text-lg">Tạm tính</h3>
              <p className="text-red-500 text-2xl font-medium">
                {formatPrice(productData?.price * quantity)}
              </p>
            </div>

            {/* Order Buttons */}
            <div className="flex flex-col gap-2">
              <button className="w-full bg-red-500 text-white py-3 rounded-sm font-medium hover:bg-red-600">
                Mua ngay
              </button>
              <button
                onClick={handleAddToCart}
                className="w-full border border-blue-500 text-blue-500 py-3 rounded-sm font-medium hover:bg-blue-50"
              >
                Thêm vào giỏ
              </button>
              <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-sm font-medium hover:bg-gray-100">
                Mua trước trả sau
              </button>
            </div>

            {/* Carousel Section */}
            <div className="mt-6">
              <div className="carousel-wrapper">
                <div className="carousel-container">
                  <div
                    className="carousel-slide"
                    style={{
                      transform: `translateX(-${currentSlide * 100}%)`,
                    }}
                  >
                    {pdpData?.widgets
                      ?.filter(
                        (widget) => widget.code === "banner_under_thumbnail"
                      )
                      .map((banner, index) => (
                        <div key={index}>
                          <a
                            href={banner.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <img
                              src={banner.image}
                              alt={`Banner ${index + 1}`}
                              className="rounded-md"
                            />
                          </a>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {showLightbox && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <button
              onClick={() => setShowLightbox(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <button
              onClick={handlePrevImage}
              className="absolute left-4 text-white hover:text-gray-300"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-4 text-white hover:text-gray-300"
            >
              <svg
                className="w-8 h-8"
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
            <img
              src={productData?.images[currentImageIndex]?.large_url}
              alt={`Large Product ${currentImageIndex + 1}`}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
