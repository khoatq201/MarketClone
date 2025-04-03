import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import SkeletonProduct from '../../../modules/Skeleton/SkeletonProduct';

export default function QuickLink() {
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const quickLink = async () => {
        try {
            const response = await axios
                .get('https://api.tiki.vn/raiden/v3/widgets/quick_link_v2 ');
            const result = response.data?.items || [];
            setData(result)
        } catch (error) {
            console.error("Error fetching banners:", error);
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        quickLink()
    }, [])
    return (
        <div>
            {isLoading ? (
                <div className='grid grid-cols-10 justify-evenly ml-10'>
                    {Array.from({ length: 10 }, (_, index) => (
                        <SkeletonProduct key={index} type='quick' />
                    ))}
                </div>
            ) : (
                <div className='flex justify-evenly gap-10'>
                    {data.map((item, index) => (
                        <div className='flex' key={index}>
                            <Link to={item.url} className='flex flex-col'>
                                <div className='flex justify-center'>
                                    <img className="w-12 h-12 rounded-2xl" src={item.thumbnail_url}></img>
                                </div>
                                <p className='text-center'>{item.name}</p>
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
