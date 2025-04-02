import { Trash } from 'lucide-react'
import React from 'react'

export default function Product() {
    return (
        <div className='flex w-full h-auto bg-white p-3 items-center rounded-[7px]'>
            <div className='flex items-center justify-between w-full'>
                <div className='flex items-center w-70'>
                    <input type='checkbox' className='w-5 h-5 transform scale-100' checked></input>
                    <img className='w-35' src='https://salt.tikicdn.com/cache/280x280/ts/product/22/47/42/4c3080bc76c8b67025dc23cdfe3980be.jpg'></img>
                    <div className='flex flex-col'>
                        <div>Tên sản phẩm</div>
                        {/* T nghĩ bookcare trong detail có gì m kiếm thử */}
                        <div>Bookcare j j đó</div> 
                    </div>
                </div>
                <div className='flex gap-2'>
                    <div>100.000đ</div>
                    <div className='line-through'>150.000đ</div>
                </div>
                <div>
                    <input className='w-12 border-2 flex text-center'
                        type='number'
                    />
                </div>
                <div>
                    Tổng giá
                </div>
                <div>
                    <Trash />
                </div>
            </div>

        </div>
    )
}
