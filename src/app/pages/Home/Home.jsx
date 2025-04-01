import React from 'react'
import Carousel from './partials/Carousel'
import QuickLink from './partials/QuickLink'
import TopDeal from './partials/TopDeal'
import FlashSale from './partials/FlashSale'
import OutstandingBrand from './partials/OutstandingBrand'
import Import from './partials/Import'
import MaybeYouLike from './partials/MaybeYouLike'

export default function Home() {
  return (
    <div className='p-5 flex flex-col gap-5'>
      <div className='bg-white p-5 rounded-2xl'>
        <Carousel />
      </div>

      <div className='bg-white p-5 rounded-2xl'>
        <QuickLink />
      </div>

      <div className='bg-white p-5 rounded-2xl'>
        <TopDeal />
      </div>

      <div className='bg-white p-5 rounded-2xl'>
        <FlashSale />
      </div>

      <div className='bg-white p-5 rounded-2xl'>
        <OutstandingBrand />
      </div>

      <div className='bg-white p-5 rounded-2xl'>
        <Import />
      </div>

      <div className='bg-white p-5 rounded-2xl'>
        <MaybeYouLike />

      </div>
    </div>
  );
}
