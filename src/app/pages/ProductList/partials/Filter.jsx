import React, { useState, useEffect } from "react";
import {
  Button,
  Checkbox,
  Modal,
  Row,
  Col,
  Space,
  Image,
  Dropdown,
  Menu,
} from "antd";
import { DownOutlined, UpOutlined, FilterOutlined } from "@ant-design/icons";

export default function Filter({ filters, onFilterChange, categoryId }) {
  const [selectedFilters, setSelectedFilters] = useState({});
  const [tempFilters, setTempFilters] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState({});
  const [filterValuesOrder, setFilterValuesOrder] = useState({});

  // Reset selectedFilters khi categoryId thay đổi
  useEffect(() => {
    setSelectedFilters({});
    setTempFilters({});
    setFilterValuesOrder({});
    onFilterChange({});
  }, [categoryId]);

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

    // Nếu giá trị được chọn từ dropdown, đưa nó lên đầu danh sách hiển thị
    setFilterValuesOrder((prev) => {
      const currentOrder = prev[filterCode] || [];
      const newOrder = [
        queryValue,
        ...currentOrder.filter((val) => val !== queryValue),
      ];
      return {
        ...prev,
        [filterCode]: newOrder,
      };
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

  // Lọc bỏ "Danh mục sản phẩm" và các bộ lọc trống (không có values)
  const filteredFilters = filters.filter(
    (filter) =>
      filter.display_name !== "Danh Mục Sản Phẩm" &&
      filter.values &&
      filter.values.length > 0
  );

  // Lọc các bộ lọc cần hiển thị ở hàng trên (loại bỏ support_p2h_delivery, tiki_hero, freeship_campaign, và chỉ lấy các bộ lọc có trên 4 lựa chọn)
  const topFilters = filteredFilters
    .filter(
      (filter) =>
        !["support_p2h_delivery", "tiki_hero", "freeship_campaign"].includes(
          filter.code
        ) && filter.values.length > 4
    )
    .slice(0, 2);

  // Lọc các bộ lọc cần hiển thị ở hàng dưới (support_p2h_delivery, tiki_hero, freeship_campaign)
  const specialFilters = filteredFilters.filter((filter) =>
    ["support_p2h_delivery", "tiki_hero", "freeship_campaign"].includes(
      filter.code
    )
  );

  // Hàm tạo menu cho dropdown với 3-4 lựa chọn mỗi hàng
  const createMenu = (filter) => {
    const remainingValues = filter.values.slice(3);
    const itemsPerRow = 4;
    const rows = [];
    for (let i = 0; i < remainingValues.length; i += itemsPerRow) {
      rows.push(remainingValues.slice(i, i + itemsPerRow));
    }

    return (
      <Menu>
        {rows.map((row, rowIndex) => (
          <Menu.Item key={rowIndex}>
            <Row gutter={[16, 4]} display="flex" justifyContent="center">
              {row.map((value) => (
                <Col key={value.query_value}>
                  <Button
                    type={
                      selectedFilters[filter.code]?.includes(value.query_value)
                        ? "primary"
                        : "default"
                    }
                    onClick={() =>
                      handleFilterChange(filter.code, value.query_value)
                    }
                    style={{
                      borderRadius: "20px",
                      padding: "8px 10px",
                      fontSize: "14px",
                      height: "auto",
                      whiteSpace: "nowrap",
                      display: "block",
                      margin: "0 auto",
                    }}
                  >
                    {value.display_value}
                  </Button>
                </Col>
              ))}
            </Row>
          </Menu.Item>
        ))}
      </Menu>
    );
  };

  // Hàm sắp xếp lại giá trị hiển thị dựa trên lựa chọn
  const getSortedValues = (filter) => {
    const order = filterValuesOrder[filter.code] || [];
    const values = [...filter.values];
    const sortedValues = [];

    order.forEach((queryValue) => {
      const value = values.find((v) => v.query_value === queryValue);
      if (value) {
        sortedValues.push(value);
      }
    });

    values.forEach((value) => {
      if (!sortedValues.includes(value)) {
        sortedValues.push(value);
      }
    });

    return sortedValues;
  };

  return (
    <div className="filter-container" style={{ padding: "10px 0" }}>
      {/* Container chính bao gồm cả 2 hàng và nút "Tất cả" */}
      <div style={{ position: "relative" }}>
        {/* Hàng đầu tiên: 2 bộ lọc có trên 4 lựa chọn */}
        {topFilters.length > 0 && (
          <Row gutter={[16, 16]} align="top">
            {topFilters.map((filter) => {
              const sortedValues = getSortedValues(filter);
              const displayedValues = sortedValues.slice(0, 3);
              const hasMoreValues = sortedValues.length > 3;

              return (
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
                      {displayedValues.map((value) => (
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
                            whiteSpace: "nowrap",
                          }}
                        >
                          {value.display_value}
                        </Button>
                      ))}
                      {hasMoreValues && (
                        <Dropdown
                          overlay={createMenu(filter)}
                          trigger={["click"]}
                        >
                          <Button
                            style={{
                              borderRadius: "20px",
                              padding: "8px 20px",
                              fontSize: "16px",
                              height: "auto",
                              display: "flex",
                              alignItems: "center",
                            }}
                          >
                            Xem thêm <DownOutlined />
                          </Button>
                        </Dropdown>
                      )}
                    </Space>
                  </div>
                </Col>
              );
            })}
          </Row>
        )}

        {/* Hàng thứ hai: Các bộ lọc support_p2h_delivery, tiki_hero, freeship_campaign */}
        {specialFilters.length > 0 && (
          <Row gutter={[16, 16]} align="top" style={{ marginTop: "16px" }}>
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
                        style={{ transform: "scale(1.2)" }}
                      />
                      {filter.icon && (
                        <Image
                          src={filter.icon}
                          alt={filter.display_name}
                          width={(filter.icon_width || 50) * 1.2}
                          height={(filter.icon_height || 20) * 1.2}
                          preview={false}
                        />
                      )}
                      <span
                        style={{
                          fontSize: "20px",
                          fontWeight: "bold",
                        }}
                      >
                        {filter.display_name}
                      </span>
                    </React.Fragment>
                  ))}
                </Space>
              </Col>
            ))}
          </Row>
        )}

        {/* Nút "Tất cả" được đặt ở vị trí tuyệt đối để căn giữa theo chiều dọc giữa 2 hàng */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
          }}
        >
          <Button
            onClick={showModal}
            style={{
              borderRadius: "20px",
              padding: "8px 24px",
              fontSize: "18px",
              height: "50px",
              display: "flex",
              alignItems: "center",
              fontWeight: "bold",
            }}
          >
            <FilterOutlined style={{ marginRight: "8px" }} />
            Tất cả
          </Button>
        </div>
      </div>

      {/* Modal chứa tất cả các bộ lọc */}
      <Modal
        title="Tất cả bộ lọc"
        visible={modalVisible}
        onCancel={handleCancel}
        footer={
          <div style={{ textAlign: "right" }}>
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
        }
        width={600}
        bodyStyle={{
          maxHeight: "70vh",
          overflowY: "auto",
          padding: "16px",
        }}
        style={{
          top: 20,
        }}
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
      </Modal>
    </div>
  );
}
