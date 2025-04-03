import axios from "axios";
import React, { useEffect, useState } from "react";
import ShowProduct from "../../../modules/Swiper/ShowProduct";

export default function Bundled({ item }) {
  const [data, setData] = useState([]);
  const getBundled = async () => {
    try {
      if (!item || item.length === 0) {
        setData([]);
        return;
      }

      const params = {
        spids: item.join(","),
      };
      const response = await axios.get(
        "https://api.tiki.vn/raiden/v3/widgets/cart_bought",
        { params }
      );
      const results = response?.data?.items || [];
      setData(results);
    } catch (error) {
      console.log("lỗi", error);
    } finally {
      console.log("Done");
    }
  };

  useEffect(() => {
    getBundled();
  }, [item, JSON.stringify(item)]);
  console.log(data);
  return (
    <>
      {data.length > 0 && (
        <div className="w-full bg-white p-5">
          <div className="flex flex-col gap-3">
            <div className="font-bold">Sản phẩm mua kèm</div>
            <div>
              <ShowProduct data={data} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
