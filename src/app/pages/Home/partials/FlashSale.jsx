import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from 'swiper/modules';
import CountdownTimer from './CountdownTimer.jsx';
import SkeletonProduct from '../../../modules/Skeleton/SkeletonProduct.jsx';
import Skeleton from 'react-loading-skeleton';

export default function FlashSale() {
    const [items, setItems] = useState([])
    const [time, setTime] = useState(0)
    const [isLoading, setIsLoading] = useState(true)

    const getFlashSale = async () => {
        try {
            const params = {
                per_page: 20,
                trackity_id: '44658fd6-8dcf-fb8b-e548-529e90e5e33b',
            }
            const response = await axios
                .get('https://api.tiki.vn/flashsale/v2/widget/deals/collection', { params })
            console.log(response)
            const result = response.data
            setItems(result.data)
            setTime(result.data?.[0]?.special_to_date)
        } catch {
            console.error("Lỗi");
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        getFlashSale()
    }, [JSON.stringify(items.map(item => item.progress.qty_ordered))])


    return (
        <div>
            {isLoading ? (
                <div className='flex flex-col gap-5'>
                    <div> <Skeleton count={1} width={250} height={30} /></div>
                    <div className='grid grid-cols-6 gap-5'>
                        {Array.from({ length: 6 }, (_, index) => (
                            <SkeletonProduct key={index} type='sale' />
                        ))}
                    </div>
                </div>
            ) : (

                <div className='flex flex-col gap-5'>
                    <div className='flex gap-4'>
                        <h1 className='text-2xl font-bold'>Flash Sale</h1>
                        <CountdownTimer targetTime={time} onExpire={getFlashSale} />
                        {console.log(time)}
                    </div>
                    <div className='flex'>

                        <Swiper
                            modules={[Navigation]}
                            navigation={true}
                            slidesPerView={6}
                            spaceBetween={20}
                            className="w-full"
                        >

                            {items.map((item, index) => (
                                <SwiperSlide key={index}>

                                    <div className='flex flex-col justify-center items-center gap-3 relative'>
                                        <img src={item?.product?.thumbnail_url}></img>
                                        <p className='text-red-500 text-[17px]'>{item.special_price.toLocaleString()} đ</p>
                                        <div className='bg-red-200 px-2 py-1 absolute top-1 left-2 rounded-2xl'>
                                            <div className='text-red-500 font-bold'>-{item.discount_percent}%</div>
                                        </div>
                                        <div className='w-full bg-gray-400 rounded-2xl'>
                                            {console.log(item?.progress?.qty_ordered / item?.progress?.qty)}
                                            <div
                                                className="h-3 rounded-2xl flex justify-center bg-green-500"
                                                style={{
                                                    width: `${(item?.progress?.qty_ordered / item?.progress?.qty) * 100}%`
                                                }}
                                            ></div>
                                        </div>
                                        <div className='w-full h-7 flex justify-center rounded-2xl bg-gray-300'>{item.progress.progress_text}</div>

                                    </div>
                                </SwiperSlide>
                            ))}

                        </Swiper>
                    </div>
                </div>
            )
            }
        </div>
    )
}
