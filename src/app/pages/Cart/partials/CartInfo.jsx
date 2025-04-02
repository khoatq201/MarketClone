import { Trash } from 'lucide-react'
import React from 'react'

export default function CartInfo() {
  return (
    <div className='w-full bg-white h-auto rounded-[7px] flex justify-between items-center p-2'>
            <div className='flex gap-3 justify-center items-center'>
            <input type='checkbox' className='w-5 h-5 transform scale-100' checked></input>
            <div>Tất cả (Hiện thêm số sản phẩm lưu trong local)</div>
            </div>
            <div>Đơn giá</div>
            <div className='ml-4'>Số lượng</div>
            <div>Thành tiền</div>
            <div><Trash/></div>
        </div>
  )
}
