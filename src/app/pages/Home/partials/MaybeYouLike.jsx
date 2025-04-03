import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ShowProduct from '../../../modules/Swiper/ShowProduct'
import SkeletonProduct from '../../../modules/Skeleton/SkeletonProduct'

export default function MaybeYouLike() {
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const getMayBeYouLike = async () => {
        try {
            const response = await axios
                .get('https://api.tiki.vn/raiden/v3/widgets/maybe_you_like')
            const result = response.data || []
            setData(result.items)
        }catch{
            console.log("Lỗi")
        }finally{
            setIsLoading(false)
        }
    }
    useEffect(()=>{
        getMayBeYouLike()
    },[])
    return (
        <div className='flex flex-col gap-5'>
            <div className='flex text-2xl font-bold'> Bạn có thể thích</div>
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
