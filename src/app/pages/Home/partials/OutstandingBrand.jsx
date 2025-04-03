import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import SkeletonProduct from '../../../modules/Skeleton/SkeletonProduct'

export default function OutstandingBrand() {
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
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
            setIsLoading(false)
        }
    }
    useEffect(() => {
        getOutStandingBrand()
    }, [])
    return (
        <div>
            {isLoading ? (
                <div className='grid grid-cols-6 gap-5'>
                    {Array.from({ length: 6 }, (_, index) => (
                        <SkeletonProduct key={index} type='trend' />
                    ))}
                </div>
            ) : (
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
            )}
        </div>
    )
}
