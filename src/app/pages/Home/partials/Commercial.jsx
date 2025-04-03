import axios from 'axios'
import React, { useEffect, useState } from 'react'
import SkeletonProduct from '../../../modules/Skeleton/SkeletonProduct'

export default function Commercial() {
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const getBanner = async () => {
        try {
            const params = {
                group: 'commercial_banner_on_home',
                banner_version: 2.7
            }
            const response = await axios
                .get('https://tka.tiki.vn/widget/api/v1/banners-group', { params })
            const results = response?.data?.data?.[0]?.banners
            setData(results)
        } catch {
            console.log("Lỗi")
        } finally {
            setIsLoading(false)
        }
    }
    useEffect(() => {
        getBanner()
    }, [])
    return (
        <div>
            {isLoading ? (
                <div className='grid grid-cols-6 gap-5'>
                    {Array.from({ length: 12 }, (_, index) => (
                        <SkeletonProduct     key={index} type='trend' />
                    ))}
                </div>
            ) : (
                <div className='grid grid-cols-6 gap-3'>
                    {data.map((banner, index) => (
                        <div key={index}>
                            <img className='rounded-2xl' src={banner?.image_url}></img>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
