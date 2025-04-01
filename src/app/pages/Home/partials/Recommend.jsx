import axios from 'axios'
import { Star } from 'lucide-react'
import React, { useEffect, useState } from 'react'

export default function Recommend() {
    const [data, setData] = useState([])
    const [page, setPage] = useState(0)
    const [url, setUrl] = useState("")
    const getData = async () => {
        try {
            const params = {
                block_code: 'infinite_scroll',
                page_size: '36',
            }
            const response = await axios
                .get('https://tiki.vn/api/personalish/v1/blocks/collections', { params })
            const results = response.data
            setData(results?.tabs)
            setUrl(results?.tabs?.[0]?.more_link)
        } catch {
            console.log("Lỗi")
        } finally {
            console.log("Done")
        }
    }
    const handleClick = (index) => {
        setPage(index); // Cập nhật page với giá trị của index
    }

    const handleMore = async (url) => {
        console.log(url)
        try {
            const response = await axios
                .get(url)
            const results = response.data
            setUrl(results?.more_link)
            setData((prevData) => {
                const updatedTabs = [...prevData]
                updatedTabs[page] = {
                    ...updatedTabs[page],
                    items: [...updatedTabs[page].items, ...results?.items], // Kết hợp dữ liệu cũ và mới
                }
                return updatedTabs
            })
        } catch {
            console.log("Lỗi")
        } finally {
            console.log("Done")
        }
    }


    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
        if (data?.[page]?.more_link) {
            setUrl(data?.[page]?.more_link);
        } else {
            setUrl("")
        }
    }, [page]);

    return (
        <div className='flex flex-col gap-5 hover:'>
            <div className='flex text-2xl font-bold'>
                Gợi ý hôm nay
            </div>
            <div className='flex justify-between'>
                {data.map((data, index) => (
                    <div key={index} className='flex justify-center w-40 cursor-pointer hover:bg-gray-200 px-4 py-3' onClick={() => handleClick(index)}>
                        <div className='flex flex-col items-center gap-2 '>
                            <img className='flex w-10' src={data.icon}></img>
                            <div className='text-[15px]'>{data.title}</div>
                        </div>
                    </div>
                ))}
            </div>
            <div className='flex flex-col items-center gap-10'>
                <div className='grid grid-cols-6 gap-5'>
                    {data?.[page]?.items.map((item, index) => (
                        <div key={index} className='flex flex-col rounded-2xl border-2 border-gray-300 p-2 gap-3'>
                            <div className='relative'>
                                <img src={item?.thumbnail_url} />
                                <img className='absolute z-10 -top-0 left-0' src={item?.badges_v3?.[0]?.image}></img>
                            </div>
                            <div className='flex flex-col gap-3 h-17'>
                                <div className='flex'>
                                    <p className=' line-clamp-2 text-[15px]'>{item?.name}</p>
                                </div>
                                <div className='flex space-x-1 text-yellow-400'>
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={15}
                                            fill={i < Math.floor(item?.rating_average) ? "currentColor" : "none"}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className='flex flex-col gap-1'>
                                <div>
                                    <h3 className={`text-[17px] font-bold ${item?.impression_info?.[0]?.metadata.discount_rate > 0 ? "text-red-500" : ""}`}>{item?.impression_info?.[0]?.metadata?.price.toLocaleString()} đ</h3>
                                </div>
                                {item?.impression_info?.[0]?.metadata?.discount_rate > 0 ? (

                                    <div className='flex gap-1'>
                                        <div className='bg-gray-200 rounded-2xl px-2 w-12 flex justify-center items-center font-bold'>
                                            {item?.impression_info?.[0]?.metadata?.discount_rate}%
                                        </div>
                                        <div className='line-through text-gray-400'>{item?.original_price.toLocaleString()} đ</div>
                                    </div>
                                ) : (
                                    <div className='h-6'></div>
                                )}
                            </div>
                            <div className=' flex flex-col gap-1'>
                                {item?.badges_new?.[2]?.text?.includes("Made in") ? (
                                    <div className='text-[13px] h-5'>{item?.badges_new?.[2]?.text}</div>
                                ) : (
                                    <div className='h-5'></div>
                                )}
                                <hr></hr>
                                {item?.badges_new?.[0]?.text ? (
                                    <div className='flex gap-2 items-center'>
                                        <img className='h-6' src={item?.badges_new?.[0]?.icon} alt="badge icon" />
                                        <div className='text-[13px]'>
                                            {item?.badges_new?.[0]?.text}
                                        </div>
                                    </div>
                                ) : item?.impression_info?.[0]?.metadata?.delivery_info_badge_text ? (
                                    <div className='text-[13px]'>{item?.impression_info?.[0]?.metadata.delivery_info_badge_text}</div>
                                ) : (
                                    <div></div>
                                )}
                            </div>

                        </div>
                    ))}
                </div>
                <div className={`border-2 border-blue-400 hover:bg-gray-200 ${!url ? "hidden" : ""}`}>
                    <button className={`text-blue-400 text-[19px] w-70 h-10 cursor-pointer`} onClick={() => handleMore(url)}>Xem thêm</button>
                </div>
            </div>
        </div>
    )
}
