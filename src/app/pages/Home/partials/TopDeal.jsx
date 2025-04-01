import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import "swiper/css";
import "swiper/css/navigation";
import { Star } from 'lucide-react';
import ShowProduct from './Swiper/ShowProduct';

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
            {data?.length > 0 ? <ShowProduct data={data} /> : <p>Đang tải...</p>}
        </div >
    )
}
