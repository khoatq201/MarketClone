import React from 'react'

export default function Product() {
    return (
        <div className='flex w-[70%] h-auto bg-white p-3 items-center'>
            <div className='flex items-center justify-between w-full'>
                <input type='checkbox' className='w-5 h-5 transform scale-100' checked></input>
                <img className='w-35' src='https://salt.tikicdn.com/cache/280x280/ts/product/22/47/42/4c3080bc76c8b67025dc23cdfe3980be.jpg'></img>
                <div className='flex flex-col'>
                    <div>Tên sản phẩm</div>
                    <div>Bookcare j j đó</div>
                </div>
                <div className>
                    <div>100.000đ</div>
                </div>
            </div>

        </div>
    )
}
