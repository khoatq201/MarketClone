import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Commercial() {
    const [data, setData] = useState([])
    const getBanner = async () => {
        try {
            const params = {
                group: 'commercial_banner_on_home',
                banner_version: 2.7
            }
            const response = await axios
                .get('https://tka.tiki.vn/widget/api/v1/banners-group',{params})
            const results = response?.data?.data?.[0]?.banners
            setData(results)
        } catch {
            console.log("Lỗi")
        } finally {
            console.log("Done")
        }
    }
    useEffect(() => {
        getBanner()
    }, [])
    return (
        <div className='grid grid-cols-6 gap-3'>
            {data.map((banner, index) => (
                <div key={index}>
                    <img className='rounded-2xl' src={banner?.image_url}></img>
                </div>
            ))}
        </div>
    )
}
