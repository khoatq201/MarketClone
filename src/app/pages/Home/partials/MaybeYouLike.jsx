import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ShowProduct from '../../../modules/Swiper/ShowProduct'

export default function MaybeYouLike() {
    const [data, setData] = useState([])
    const getMayBeYouLike = async () => {
        try {
            const response = await axios
                .get('https://api.tiki.vn/raiden/v3/widgets/maybe_you_like')
            const result = response.data || []
            setData(result.items)
        }catch{
            console.log("Lỗi")
        }finally{
            console.log("Done")
        }
    }
    useEffect(()=>{
        getMayBeYouLike()
    },[])
    return (
        <div className='flex flex-col gap-5'>
            <div className='text-2xl font-bold'>Bạn có thể thích</div>
            <ShowProduct data={data}/>
        </div>
    )
}
