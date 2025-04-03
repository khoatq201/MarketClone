import React from 'react'
import Carousel from './partials/Carousel'
import QuickLink from './partials/QuickLink'
import TopDeal from './partials/TopDeal'
import FlashSale from './partials/FlashSale'
import OutstandingBrand from './partials/OutstandingBrand'
import Import from './partials/Import'
import MaybeYouLike from './partials/MaybeYouLike'
import Category from './partials/Category'
import Recommend from './partials/Recommend'
import Commercial from './partials/Commercial'
import SkeletonProduct from '../../modules/Skeleton/SkeletonProduct'

export default function Home() {
  return (
    <div className='flex p-5'>
      <div className='w-[20%] p-5'>
        <Category />
      </div>
      <div className='p-5 flex flex-col gap-5 lg:w-[80%] md:w-[60%]'>
        <div className='bg-white p-5 rounded-2xl'>
          <Carousel />
        </div>

        <div className='grid grid-cols-6 gap-5'>
          {Array.from({ length: 6 }, (_, index) => (
            <SkeletonProduct key={index} type='recommend'/>
          ))}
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
          <Commercial />
        </div>

        <div className='bg-white p-5 rounded-2xl'>
          <MaybeYouLike />

        </div>
        <div className='bg-white p-5 rounded-2xl'>
          <Recommend />
        </div>
      </div>
    </div>
  );
}
