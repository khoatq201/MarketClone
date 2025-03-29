import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import "swiper/css";
import "swiper/css/navigation";
import { Star } from 'lucide-react';

export default function TopDeal() {

    const [data, setData] = useState([])
    const [thumbnail_url, setThumbnail_url] = useState("")
    const getTopDeal = async () => {
        try {
            const params = {
                version: '2'
            }
            const response = await axios
                .get('https://api.tiki.vn/raiden/v3/widgets/top_choise', { params })
            const results = response.data || []
            setThumbnail_url(results.header.badge.icon)
            setData(results.items)
            console.log(results)
        } catch {
            console.error(error)
        } finally {
            console.log("")
        }
    }
    useEffect(() => {
        getTopDeal()
    }, [])

    return (
        <div className='flex flex-col gap-5'>
            <div>
                <img className='w-65' src={thumbnail_url} />
            </div>

            <Swiper
                modules={[Navigation]}
                navigation={true}
                slidesPerView={6}
                spaceBetween={20}
                className="w-full"
            >
                {data.map((item, index) => (
                    <SwiperSlide key={index}>
                        <div className='flex flex-col rounded-2xl border-2 border-gray-300 p-2 gap-3 h-110'>
                            <div>
                                <img className='relative' src={item.thumbnail_url} />
                                <img className='absolute z-10 -top-2 left-2' src={item.badges_v3?.[0].image}></img>
                            </div>
                            <div className='flex flex-col gap-3 h-17'>
                                <div className='flex'>
                                    <p className=' line-clamp-2 text-[15px]'>{item.name}</p>
                                </div>
                                <div className='flex space-x-1 text-yellow-400'>
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={15}
                                            fill={i < Math.floor(item.rating_average) ? "currentColor" : "none"}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className='flex flex-col gap-1'>
                                <div>
                                    <h3 className={`text-[17px] font-bold ${item.impression_info?.[0].metadata.discount_rate > 0 ? "text-red-500" : ""}`}>{item.impression_info?.[0].metadata.price.toLocaleString()} đ</h3>
                                </div>
                                {item.impression_info?.[0].metadata.discount_rate > 0 ? (

                                    <div className='flex gap-1'>
                                        <div className='bg-gray-200 rounded-2xl px-2 w-12 flex justify-center items-center font-bold'>
                                            {item.impression_info?.[0].metadata.discount_rate}%
                                        </div>
                                        <div className='line-through text-gray-400'>{item.original_price.toLocaleString()} đ</div>
                                    </div>
                                ) : (
                                    <div className='h-6'></div>
                                )}
                            </div>
                            <div className=' flex flex-col gap-1'>
                                {item.badges_new?.[2]?.text?.includes("Made in") ? (
                                    <div>{item.badges_new?.[2]?.text}</div>
                                ) : (
                                    <div className='h-6'></div>
                                )}
                                <hr></hr>
                                {item.badges_new?.[0]?.text != undefined ? (
                                    <div className='flex gap-2 items-center'>
                                        <img className='h-6' src={item.badges_new?.[0]?.icon}></img>
                                        {item.badges_new?.[0]?.text}
                                    </div>
                                ) : (
                                    <div>{item.impression_info?.[0]?.metadata.delivery_info_badge_text}</div>
                                )}
                            </div>

                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div >
    )
}
