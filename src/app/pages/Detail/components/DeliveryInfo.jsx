import React, { useState, useEffect } from "react";
import axios from "axios";

const DeliveryInfo = () => {
  const [deliveryAddress, setDeliveryAddress] = useState({
    province: "",
    district: "",
    ward: "",
    detail: "",
  });
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);

  // Fetch provinces data
  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const response = await axios.get(
          "https://provinces.open-api.vn/api/p/"
        );
        setProvinces(response.data);
      } catch (error) {
        console.error("Error fetching provinces:", error);
      }
    };
    fetchProvinces();
  }, []);

  // Fetch districts when province changes
  const handleProvinceChange = async (provinceCode) => {
    try {
      const response = await axios.get(
        `https://provinces.open-api.vn/api/p/${provinceCode}?depth=2`
      );
      setDistricts(response.data.districts);
      setDeliveryAddress((prev) => ({
        ...prev,
        province: response.data.name,
        district: "",
        ward: "",
      }));
    } catch (error) {
      console.error("Error fetching districts:", error);
    }
  };

  // Fetch wards when district changes
  const handleDistrictChange = async (districtCode) => {
    try {
      const response = await axios.get(
        `https://provinces.open-api.vn/api/d/${districtCode}?depth=2`
      );
      setWards(response.data.wards);
      setDeliveryAddress((prev) => ({
        ...prev,
        district: response.data.name,
        ward: "",
      }));
    } catch (error) {
      console.error("Error fetching wards:", error);
    }
  };

  // Handle ward selection
  const handleWardChange = (wardName) => {
    setDeliveryAddress((prev) => ({
      ...prev,
      ward: wardName,
    }));
  };

  // Calculate delivery time and fee based on address
  const calculateDelivery = () => {
    // Giả lập tính toán thời gian giao hàng
    const today = new Date();
    const deliveryDate = new Date(today);
    deliveryDate.setDate(today.getDate() + 2); // Giao sau 2 ngày

    return {
      date: deliveryDate,
      fee: 0, // Miễn phí
      time: "19:00",
    };
  };

  const delivery = calculateDelivery();

  return (
    <div className="bg-white rounded-sm p-4 border border-gray-100 mb-4">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 flex-shrink-0">
          <svg
            className="w-full h-full text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
            />
          </svg>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-900">Thông tin vận chuyển</h3>
            <button
              onClick={() => setShowAddressModal(true)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Đổi
            </button>
          </div>
          <div className="mt-2">
            <div className="flex items-center gap-2 text-gray-700">
              <span>Giao đến:</span>
              <span className="font-medium">
                {deliveryAddress.province &&
                deliveryAddress.district &&
                deliveryAddress.ward
                  ? `${deliveryAddress.ward}, ${deliveryAddress.district}, ${deliveryAddress.province}`
                  : "Vui lòng chọn địa chỉ giao hàng"}
              </span>
            </div>
            {deliveryAddress.province && (
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-500"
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
                  <span>
                    Giao{" "}
                    {delivery.date.toLocaleDateString("vi-VN", {
                      weekday: "long",
                    })}
                    , trước {delivery.time}
                  </span>
                  <span className="text-green-500 font-medium">
                    {delivery.fee === 0
                      ? "Miễn phí"
                      : `${delivery.fee.toLocaleString("vi-VN")}đ`}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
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
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>Freeship 10k đơn từ 45k, Freeship 25k đơn từ 100k</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal chọn địa chỉ */}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Chọn địa chỉ giao hàng
                </h3>
                <div className="space-y-4">
                  {/* Chọn Tỉnh/Thành phố */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Tỉnh/Thành phố
                    </label>
                    <select
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      onChange={(e) => handleProvinceChange(e.target.value)}
                    >
                      <option value="">Chọn Tỉnh/Thành phố</option>
                      {provinces.map((province) => (
                        <option key={province.code} value={province.code}>
                          {province.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Chọn Quận/Huyện */}
                  {districts.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Quận/Huyện
                      </label>
                      <select
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        onChange={(e) => handleDistrictChange(e.target.value)}
                      >
                        <option value="">Chọn Quận/Huyện</option>
                        {districts.map((district) => (
                          <option key={district.code} value={district.code}>
                            {district.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Chọn Phường/Xã */}
                  {wards.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Phường/Xã
                      </label>
                      <select
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        onChange={(e) => handleWardChange(e.target.value)}
                      >
                        <option value="">Chọn Phường/Xã</option>
                        {wards.map((ward) => (
                          <option key={ward.code} value={ward.name}>
                            {ward.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => setShowAddressModal(false)}
                >
                  Xác nhận
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => setShowAddressModal(false)}
                >
                  Hủy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeliveryInfo;
