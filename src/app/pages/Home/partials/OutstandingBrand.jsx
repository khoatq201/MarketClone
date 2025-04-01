import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

export default function OutstandingBrand() {
    const [data, setData] = useState([])
    const getOutStandingBrand = async () => {
        try {
            const params = {
                group: 'msp_widget_banner_premium'
            }
            const response = await axios
                .get('https://tka.tiki.vn/widget/api/v1/banners-group', { params })
            const result = response.data.data?.[0]?.banners
            setData(result)
        } catch {
            console.log("Lỗi")
        } finally {
            console.log("Done")
        }
    }
    useEffect(() => {
        getOutStandingBrand()
    }, [])
    return (
        <div className='flex flex-col'>
            <div className='text-2xl font-bold'>
                Thương hiệu nổi bật
            </div>
            <div className='flex'>
                <Swiper
                    modules={[Navigation]}
                    navigation={true}
                    slidesPerView={6}
                    spaceBetween={20}
                    className="w-full"
                >
                    {data.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className='flex flex-col'>
                                <img src={item?.image_url}></img>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}
