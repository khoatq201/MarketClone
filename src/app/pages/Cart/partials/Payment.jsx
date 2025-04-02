import React from 'react'

export default function Payment() {
    return (
        <div className='w-full bg-white h-auto p-5 rounded-[7px]'>
            <div className='flex flex-col gap-2'>
                <div className='flex justify-between'>
                    {/* Tiền gốc */}
                    <div>Tổng tiền hàng</div>
                    <div>150.000đ</div> 
                </div>
                <div className='flex justify-between'>
                    {/* Giảm giá trực tiếp? */}
                    <div>Giảm giá trực tiếp</div>
                    <div className='text-green-500'>-50.000đ</div>
                </div>
                <div className='flex justify-between'>
                    {/* Cái này thì chắc là giảm giá do shop tự thêm này t chịu */}
                    <div>Mã khuyến mãi từ nhà bán</div>
                    <div className='text-green-500'>-0đ</div>
                </div>
                <hr/>
                <div className='flex justify-between'>
                    <div className='font-bold'>Tổng tiền thanh toán</div>
                    <div className='text-2xl text-red-500'>100.000đ</div>
                </div>
                {/* Tiền tiết kiệm thì m lấy tổng của giảm giá trực tiếp với giảm giá shop cộng vô  */}
                <div className='text-green-500 flex justify-end'>Tiết kiệm 50.000đ</div> 
                <div className='text-gray-400 flex justify-end'>(Đã bao gồm VAT nếu có)</div>
                <button className='cursor-pointer hover:bg-red-500/70 mt-5 w-full text-[15px] bg-red-500 text-white p-3 font-bold'>Mua Hàng</button>
            </div>
        </div>
    )
}
