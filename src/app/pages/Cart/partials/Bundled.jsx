import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ShowProduct from '../../../modules/Swiper/ShowProduct'

export default function Bundled() {
    const [data, setData] = useState([])
    const getBundled = async () => {
        try {
            const params = {
                spids: 276160116 //truyền spids qua rồi dùng
            }
            const response = await axios
                .get('https://api.tiki.vn/raiden/v3/widgets/cart_bought', { params })
            const results = response?.data?.items || []
            setData(results)
        } catch {
            console.log("lỗi")
        } finally {
            console.log("Done")
        }
    }
    useEffect(() => {
        getBundled()
    }, [])
    return (
        <div className='w-full bg-white p-5'>
            <div className='flex flex-col gap-3'>
                <div className='font-bold'>Sản phẩm mua kèm</div>
                <div>
                    <ShowProduct data ={data}/>
                </div>
            </div>
        </div>
    )
}
