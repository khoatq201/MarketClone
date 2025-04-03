import axios from 'axios'
import React, { useEffect, useState } from 'react'
import "swiper/css";
import "swiper/css/navigation";
import ShowProduct from '../../../modules/Swiper/ShowProduct';
import SkeletonProduct from '../../../modules/Skeleton/SkeletonProduct';
import Skeleton from 'react-loading-skeleton';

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
            {data?.length > 0 ? <ShowProduct data={data} /> :
                (
                    <div className='flex flex-col gap-5'>
                        <div> <Skeleton count={1} width={250} height={30}/></div>
                        <div className='grid grid-cols-6 gap-5'>
                            {Array.from({ length: 6 }, (_, index) => (
                                <SkeletonProduct key={index} type='card'/>
                            ))}
                        </div>
                    </div>
                )
            }
        </div >
    )
}
