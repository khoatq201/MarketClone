import axios from 'axios'
import { Star } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import SkeletonProduct from '../../../modules/Skeleton/SkeletonProduct'

export default function Recommend() {
    const [data, setData] = useState([])
    const [page, setPage] = useState(0)
    const [url, setUrl] = useState("")
    const [pageUrls, setPageUrls] = useState({}) // Lưu trữ `more_link` cho từng trang
    const [isLoading, setIsLoading] = useState(true)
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

            // Lưu `more_link` cho từng trang vào pageUrls
            const updatedPageUrls = {}
            results?.tabs.forEach((tab, index) => {
                if (tab?.more_link) {
                    updatedPageUrls[index] = tab?.more_link; // Lưu `more_link` theo index của tab
                }
            });
            setPageUrls(updatedPageUrls);

        } catch {
            console.log("Lỗi")
        } finally {
            setIsLoading(false)
        }
    }

    const handleClick = (index) => {
        setPage(index); // Cập nhật page với giá trị của index
    }

    const handleMore = async () => {
        const currentUrl = pageUrls[page]; // Lấy `more_link` của trang hiện tại từ pageUrls

        if (!currentUrl) return; // Nếu không có URL thì không thực hiện gì

        try {
            const response = await axios.get(currentUrl)
            const results = response.data

            // Cập nhật dữ liệu cho trang hiện tại
            setData((prevData) => {
                const updatedTabs = [...prevData]
                updatedTabs[page] = {
                    ...updatedTabs[page],
                    items: [...updatedTabs[page].items, ...results?.items], // Kết hợp dữ liệu cũ và mới
                }
                return updatedTabs
            })

            // Cập nhật `more_link` cho trang hiện tại
            setPageUrls((prevUrls) => ({
                ...prevUrls,
                [page]: results?.more_link, // Cập nhật `more_link` cho trang hiện tại
            }))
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
        // Kiểm tra và lấy `more_link` của trang hiện tại
        const currentPageUrl = pageUrls[page];

        if (currentPageUrl) {
            // Nếu có URL cho trang hiện tại, cập nhật URL để sử dụng
            setUrl(currentPageUrl);
        } else {
            setUrl(""); // Nếu không có URL, xóa URL hiện tại
        }
    }, [page, pageUrls]); // Theo dõi sự thay đổi của `page` và `pageUrls`

    return (

        <div className='flex flex-col gap-5'>
            <div className='flex text-2xl font-bold'>
                Gợi ý hôm nay
            </div>
            {isLoading ? (
                <div className='grid grid-cols-6 gap-5'>
                    {Array.from({ length: 6 }, (_, index) => (
                        <SkeletonProduct key={index} type='recommend' />
                    ))}
                </div>
            ) : (

                <div>
                    <div className='flex justify-between'>
                        {data.map((data, index) => (
                            <div key={index} className='flex justify-center w-40 cursor-pointer hover:bg-gray-200 px-4 py-3' onClick={() => handleClick(index)}>
                                <div className='flex flex-col items-center gap-2'>
                                    <img className='flex w-10' src={data.icon} />
                                    <div className='text-[15px]'>{data.title}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className='flex flex-col items-center gap-10'>
                        <div className='grid grid-cols-6 gap-5'>
                            {data?.[page]?.items.map((item, index) => (
                                <div key={index} className='flex flex-col rounded-2xl border-2 border-gray-300 p-2 gap-3 h-95 relative'>
                                    <div>
                                        <img src={item.thumbnail_url} />
                                        <img className='absolute z-10 -top-0 left-' src={item?.badges_v3?.[0]?.image}></img>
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
                                            <h3 className={`text-[17px] font-bold ${item?.impression_info?.[0]?.metadata?.discount_rate > 0 ? "text-red-500" : ""}`}>{item?.impression_info?.[0]?.metadata?.price.toLocaleString()} đ</h3>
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
                                        {item.badges_new?.[2]?.text?.includes("Made in") ? (
                                            <div className='text-[13px] h-5'>{item?.badges_new?.[2]?.text}</div>
                                        ) : (
                                            <div className='h-5'></div>
                                        )}
                                        <hr></hr>
                                        {item?.badges_new?.[0]?.text != "" ? (
                                            <div className='flex gap-2 items-center'>
                                                <img className='h-5 w-auto' src={item?.badges_new?.[0]?.icon}></img>
                                                <div className='text-[13px]'>
                                                    {item?.badges_new?.[0]?.text}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className='text-[13px]'>{item?.impression_info?.[0]?.metadata.delivery_info_badge_text}</div>
                                        )}
                                    </div>

                                </div>
                            ))}
                        </div>
                        {/* Nút "Xem thêm" sẽ chỉ hiển thị nếu có URL hợp lệ */}
                        <div className={`border-2 border-blue-400 hover:bg-gray-200 ${!pageUrls[page] ? "hidden" : ""}`}>
                            <button className={`text-blue-400 text-[19px] w-70 h-10 cursor-pointer`} onClick={handleMore}>Xem thêm</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
