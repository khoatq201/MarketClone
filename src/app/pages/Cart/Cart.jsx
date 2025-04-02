import { Trash } from 'lucide-react'
import React from 'react'
import CartInfo from './partials/CartInfo'
import Product from './partials/Product'
import Payment from './partials/Payment'
import Bundled from './partials/Bundled'

export default function Cart() {
    return (
        <div className='flex flex-col p-5 gap-3'>
            <div className='text-2xl font-bold'>
                GIỎ HÀNG
            </div>
            <div className='flex gap-5'>
                <div className='w-[75%] flex flex-col gap-5'>
                    <div>
                        <CartInfo />
                    </div>
                    <div>
                        <Product />
                    </div>
                    <div>
                        <Bundled />
                    </div>
                </div>
                <div className='w-[25%]'>
                    <Payment />
                </div>
            </div>
        </div>
    )
}
