import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ShowProduct from '../../../modules/Swiper/ShowProduct'

export default function Import() {
    const [data, setData] = useState([])
    const getImport = async () => {
        try{
            const params = {
                version: 2
            }
            const response = await axios
            .get('https://api.tiki.vn/raiden/v3/widgets/imported_genuine', {params})
            const result = response.data || []
            setData(result.items)
            console.log(result.items)
        }catch{
            console.log("Lỗi")
        }finally{
            console.log("Done")
        }
    }
    useEffect(()=>{
        getImport()
    },[])
  return (
    <div className='flex flex-col gap-5'>
        <div className='flex text-2xl font-bold'> Hàng ngoại giá hot</div>
        <ShowProduct data={data}/>
    </div>
  )
}
