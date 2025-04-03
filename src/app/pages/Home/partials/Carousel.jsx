import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from 'swiper/modules';
import SkeletonProduct from '../../../modules/Skeleton/SkeletonProduct';

export default function Carousel() {
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    const fetchCarouselBanner = async () => {
        try {
            const params = {
                group: 'banner_carousel_2_8'
            }
            const response = await axios
                .get("https://tka.tiki.vn/widget/api/v1/banners-group", { params });
            const result = response.data.data?.[0]?.banners || []; // Kiểm tra dữ liệu tránh lỗi undefined
            setData(result);
        } catch (error) {
            console.error("Error fetching banners:", error);
        } finally {
            setIsLoading(false)
        }
    };

    useEffect(() => {
        fetchCarouselBanner()
    }, [])


    return (
        <div>
            {isLoading ? (
                <div className='grid grid-cols-2 gap-3'>
                    {Array.from({ length: 2 }, (_, index) => (
                        <SkeletonProduct key={index} type='carousel' />
                    ))}
                </div>
            ) : (
                <Swiper
                    modules={[Navigation, Autoplay]}
                    navigation={true}
                    slidesPerView={2}
                    spaceBetween={20}
                    className="w-full select-none"
                    loop={data.length > 2}
                    autoplay={{
                        delay: 1000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: false, // Tiếp tục autoplay dù người dùng tương tác
                    }}
                >
                    {data.map((item, index) => (
                        <SwiperSlide key={index}>
                            <img className='rounded-2xl' src={item.image_url} />
                        </SwiperSlide>
                    ))}

                </Swiper>
            )}
        </div>
    )
}
