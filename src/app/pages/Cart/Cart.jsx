import { Trash } from 'lucide-react'
import React from 'react'
import CartInfo from './partials/CartInfo'
import Product from './partials/Product'

export default function Cart() {
    return (
        <div className='flex flex-col p-5 gap-3'>
            <div className='text-2xl font-bold'>
                GIỎ HÀNG
            </div>
            <div>
                <CartInfo />
            </div>
            <div>
                <Product/>
            </div>
        </div>
    )
}
