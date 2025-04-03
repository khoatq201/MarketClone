import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ShowProduct from '../../../modules/Swiper/ShowProduct'
import SkeletonProduct from '../../../modules/Skeleton/SkeletonProduct'

export default function Import() {
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const getImport = async () => {
        try {
            const params = {
                version: 2
            }
            const response = await axios
                .get('https://api.tiki.vn/raiden/v3/widgets/imported_genuine', { params })
            const result = response.data || []
            setData(result.items)
            console.log(result.items)
        } catch {
            console.log("Lỗi")
        } finally {
            setIsLoading(false)
        }
    }
    useEffect(() => {
        getImport()
    }, [])
    return (
        <div className='flex flex-col gap-5'>
            <div className='flex text-2xl font-bold'> Hàng ngoại giá hot</div>
            {isLoading ? (
                <div className='flex flex-col gap-5'>
                    <div className='grid grid-cols-6 gap-5'>
                        {Array.from({ length: 6 }, (_, index) => (
                            <SkeletonProduct key={index} type='card'/>
                        ))}
                    </div>
                </div>
            ) : (
                <ShowProduct data={data}/>
            )}

        </div>
    )
}
