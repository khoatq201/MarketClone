import React from "react";

const Chinhsach = () => {
  const images = [
    "https://salt.tikicdn.com/cache/w1208/ts/brickv2og/6e/28/8b/e9932d6d03815dfd8a2e78870d5c44d4.png.webp",
    "https://salt.tikicdn.com/cache/w1208/ts/brickv2og/47/5f/32/4bda43ae2a5f4e7dbd7501976c6ff38e.png.webp",
    "https://salt.tikicdn.com/cache/w1208/ts/brickv2og/b3/3d/a7/6f77c6444c13c9654ab3830de40eb943.png.webp",
    "https://salt.tikicdn.com/cache/w1208/ts/brickv2og/ec/6e/6a/6106bc2859231d48160f16bb86eab572.png.webp",
    "https://salt.tikicdn.com/cache/w1208/ts/brickv2og/5d/90/a5/46a1c32d4adf98eeea7fcb4020515b6b.png.webp",
  ];

  const scrollToImage = (index) => {
    const element = document.getElementById(`image-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="policy-page">
      {/* Nút điều hướng */}

      {/* Hiển thị các hình ảnh với id */}
      <div id="image-1" className="policy-image">
        <img src={images[0]} alt="Chính sách 1" className="w-full mb-4" />
      </div>

      <div className="flex justify-evenly mb-20 mt-10">
        <div className="text-center">
          <button
            className="mb-5 bg-white h-20 border-2 border-blue-500 text-blue-500 rounded-2xl px-6 py-3 font-semibold text-xl shadow-md hover:bg-blue-500 hover:text-white transition-all"
            onClick={() => scrollToImage(2)}
          >
            30 ngày đổi trả
          </button>
          <div className="text-2xl text-orange-300 mt-2">Bảo vệ quyền lợi</div>
        </div>
        <div className="text-center">
          <button
            className="mb-5 bg-white h-20 border-2 border-blue-500 text-blue-500 rounded-2xl px-6 py-3 font-semibold text-xl shadow-md hover:bg-blue-500 hover:text-white transition-all"
            onClick={() => scrollToImage(3)}
          >
            Đổi ý miễn phí
          </button>
          <div className="text-2xl text-orange-300 mt-2">
            Luôn luôn miễn phí
          </div>
        </div>
        <div className="text-center">
          <button
            className="mb-5 bg-white h-20 border-2 border-blue-500 text-blue-500 rounded-2xl px-6 py-3 font-semibold text-xl shadow-md hover:bg-blue-500 hover:text-white transition-all"
            onClick={() => scrollToImage(4)}
          >
            Hoàn 200% nếu hàng giả
          </button>
          <div className="text-2xl text-orange-300 mt-2">
            Cam kết chất lượng
          </div>
        </div>
        <div className="text-center">
          <button
            className="mb-5 bg-white h-20 border-2 border-blue-500 text-blue-500 px-6 py-3 rounded-2xl font-semibold text-xl shadow-md hover:bg-blue-500 hover:text-white transition-all"
            onClick={() => scrollToImage(5)}
          >
            Thao tác Online đơn giản
          </button>
          <div className="text-2xl text-orange-300 mt-2">Thao tác dễ dàng</div>
        </div>
      </div>

      <div id="image-2" className="policy-image">
        <img src={images[1]} alt="Chính sách 2" className="w-full mb-4" />
      </div>

      {/* Các ảnh còn lại */}
      {images.slice(2).map((img, index) => (
        <div id={`image-${index + 3}`} key={index} className="policy-image">
          <img
            src={img}
            alt={`Chính sách ${index + 3}`}
            className="w-full mb-4"
          />
        </div>
      ))}
    </div>
  );
};

export default Chinhsach;
