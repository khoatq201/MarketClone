import React, { useState } from "react";
import { Button, Checkbox, Modal, Row, Col, Space, Image } from "antd";
import { DownOutlined, UpOutlined, FilterOutlined } from "@ant-design/icons";

export default function Filter({ filters, onFilterChange }) {
  const [selectedFilters, setSelectedFilters] = useState({});
  const [tempFilters, setTempFilters] = useState({});
  const [showAllFilters, setShowAllFilters] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState({});

  // Hàm xử lý thay đổi lựa chọn lọc trong giao diện chính
  const handleFilterChange = (filterCode, queryValue) => {
    setSelectedFilters((prev) => {
      const updatedFilters = { ...prev };
      if (updatedFilters[filterCode]?.includes(queryValue)) {
        updatedFilters[filterCode] = updatedFilters[filterCode].filter(
          (item) => item !== queryValue
        );
      } else {
        if (!updatedFilters[filterCode]) {
          updatedFilters[filterCode] = [];
        }
        updatedFilters[filterCode].push(queryValue);
      }
      onFilterChange(updatedFilters);
      return updatedFilters;
    });
  };

  // Hàm xử lý thay đổi lựa chọn lọc trong modal (lưu tạm)
  const handleTempFilterChange = (filterCode, queryValue) => {
    setTempFilters((prev) => {
      const updatedFilters = { ...prev };
      if (updatedFilters[filterCode]?.includes(queryValue)) {
        updatedFilters[filterCode] = updatedFilters[filterCode].filter(
          (item) => item !== queryValue
        );
      } else {
        if (!updatedFilters[filterCode]) {
          updatedFilters[filterCode] = [];
        }
        updatedFilters[filterCode].push(queryValue);
      }
      return updatedFilters;
    });
  };

  // Hàm để hiển thị hoặc ẩn bộ lọc trong giao diện chính
  const toggleFilterDisplay = () => {
    setShowAllFilters(!showAllFilters);
  };

  // Hàm mở/đóng các lựa chọn trong modal
  const toggleExpandFilter = (filterCode) => {
    setExpandedFilters((prev) => ({
      ...prev,
      [filterCode]: !prev[filterCode],
    }));
  };

  // Hàm mở Modal
  const showModal = () => {
    setTempFilters(selectedFilters);
    setModalVisible(true);
  };

  // Hàm đóng Modal
  const handleCancel = () => {
    setModalVisible(false);
  };

  // Hàm áp dụng bộ lọc khi nhấn "Xem kết quả"
  const handleApplyFilters = () => {
    setSelectedFilters(tempFilters);
    onFilterChange(tempFilters);
    setModalVisible(false);
  };

  // Hàm Xóa tất cả
  const handleClearAll = () => {
    setTempFilters({});
  };

  // Lọc bỏ "Danh mục sản phẩm" ra khỏi danh sách filters
  const filteredFilters = filters.filter(
    (filter) => filter.display_name !== "Danh Mục Sản Phẩm"
  );

  // Lọc các bộ lọc cần hiển thị ở hàng trên (loại bỏ support_p2h_delivery, tiki_hero, freeship_campaign)
  const topFilters = filteredFilters.filter(
    (filter) =>
      !["support_p2h_delivery", "tiki_hero", "freeship_campaign"].includes(
        filter.code
      )
  );

  // Lọc các bộ lọc cần hiển thị ở hàng dưới (support_p2h_delivery, tiki_hero, freeship_campaign)
  const specialFilters = filteredFilters.filter((filter) =>
    ["support_p2h_delivery", "tiki_hero", "freeship_campaign"].includes(
      filter.code
    )
  );

  return (
    <div className="filter-container" style={{ padding: "10px 0" }}>
      {/* Hàng đầu tiên: 2 bộ lọc đầu tiên (loại bỏ các bộ lọc đặc biệt) và nút "Tất cả" */}
      <Row gutter={[16, 16]} align="middle" style={{ alignItems: "center" }}>
        {topFilters.slice(0, 2).map((filter) => (
          <Col key={filter.code} span={10}>
            <div>
              <h4
                style={{
                  fontSize: "16px",
                  fontWeight: "bold",
                  marginBottom: "8px",
                }}
              >
                {filter.display_name}
              </h4>
              <Space wrap>
                {filter.values
                  .slice(0, showAllFilters ? filter.values.length : 3)
                  .map((value) => (
                    <Button
                      key={value.query_value}
                      type={
                        selectedFilters[filter.code]?.includes(
                          value.query_value
                        )
                          ? "primary"
                          : "default"
                      }
                      onClick={() =>
                        handleFilterChange(filter.code, value.query_value)
                      }
                      style={{
                        borderRadius: "20px",
                        padding: "8px 20px",
                        fontSize: "16px",
                        height: "auto",
                        whiteSpace: "normal",
                        lineHeight: "1.5",
                      }}
                    >
                      {value.display_value}
                    </Button>
                  ))}
                {filter.values.length > 3 && (
                  <Button
                    icon={showAllFilters ? <UpOutlined /> : <DownOutlined />}
                    onClick={toggleFilterDisplay}
                    type="link"
                    style={{ fontSize: "14px" }}
                  >
                    {showAllFilters ? "Ẩn bớt" : "Xem thêm"}
                  </Button>
                )}
              </Space>
            </div>
          </Col>
        ))}
        <Col span={4}>
          <Button
            onClick={showModal}
            style={{
              borderRadius: "20px",
              padding: "8px 24px",
              fontSize: "16px",
              height: "auto",
              display: "flex",
              alignItems: "center",
            }}
          >
            <FilterOutlined style={{ marginRight: "8px" }} />
            Tất cả
          </Button>
        </Col>
      </Row>

      {/* Hàng thứ hai: Các bộ lọc support_p2h_delivery, tiki_hero, freeship_campaign */}
      {specialFilters.length > 0 && (
        <Row gutter={[16, 16]} style={{ marginTop: "16px" }}>
          {specialFilters.map((filter) => (
            <Col key={filter.code} span={8}>
              <Space align="center">
                {filter.values.map((value) => (
                  <React.Fragment key={value.query_value}>
                    <Checkbox
                      checked={selectedFilters[filter.code]?.includes(
                        value.query_value
                      )}
                      onChange={() =>
                        handleFilterChange(filter.code, value.query_value)
                      }
                    />
                    {filter.icon && (
                      <Image
                        src={filter.icon}
                        alt={filter.display_name}
                        width={filter.icon_width || 50}
                        height={filter.icon_height || 20}
                        preview={false}
                      />
                    )}
                    <span style={{ fontSize: "18px", fontWeight: "bold" }}>
                      {filter.display_name}
                    </span>
                  </React.Fragment>
                ))}
              </Space>
            </Col>
          ))}
        </Row>
      )}

      {/* Modal chứa tất cả các bộ lọc */}
      <Modal
        title="Tất cả bộ lọc"
        visible={modalVisible}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        <div className="filter-modal-content">
          {filteredFilters.map((filter) => {
            const isExpanded = expandedFilters[filter.code] || false;
            const visibleValues = isExpanded
              ? filter.values
              : filter.values.slice(0, 5);

            return (
              <div key={filter.code} style={{ marginBottom: "20px" }}>
                <h4
                  style={{
                    fontSize: "18px",
                    fontWeight: "bold",
                    marginBottom: "10px",
                  }}
                >
                  {filter.display_name}
                </h4>
                <Row gutter={[16, 8]}>
                  {visibleValues.map((value) => (
                    <Col span={12} key={value.query_value}>
                      <Checkbox
                        checked={tempFilters[filter.code]?.includes(
                          value.query_value
                        )}
                        onChange={() =>
                          handleTempFilterChange(filter.code, value.query_value)
                        }
                        style={{ fontSize: "16px" }}
                      >
                        {value.display_value}
                      </Checkbox>
                    </Col>
                  ))}
                </Row>
                {filter.values.length > 5 && (
                  <Button
                    icon={isExpanded ? <UpOutlined /> : <DownOutlined />}
                    onClick={() => toggleExpandFilter(filter.code)}
                    type="link"
                    style={{ fontSize: "14px", marginTop: "10px" }}
                  >
                    {isExpanded ? "Ẩn bớt" : "Xem thêm"}
                  </Button>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ textAlign: "right", marginTop: "20px" }}>
          <Button
            onClick={handleClearAll}
            type="link"
            style={{ marginRight: "10px", fontSize: "16px" }}
          >
            Xóa tất cả
          </Button>
          <Button
            onClick={handleApplyFilters}
            type="primary"
            style={{ fontSize: "16px" }}
          >
            Xem kết quả
          </Button>
        </div>
      </Modal>
    </div>
  );
}
