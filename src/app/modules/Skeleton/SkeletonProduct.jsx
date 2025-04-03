import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const SkeletonProduct = ({ type = "card" }) => {
    const renderSkeleton = () => {
        switch (type) {
            case 'card':
                return (
                    <div className='flex flex-col rounded-2xl border-2 border-gray-300 gap-3 h-80 w-full p-5'>
                        <Skeleton height={150} />
                        <Skeleton count={3} />
                        <div className='flex'>
                            <Skeleton width={82} height={20} />
                            <Skeleton width={38} height={20} style={{ marginLeft: 10 }} />
                        </div>
                    </div>
                )
            case 'sale':
                return (
                    <div className='flex flex-col rounded-2xl border-2 border-gray-300 gap-3 h-80 w-full p-5'>
                        <Skeleton height={150} />
                        <div className='flex justify-center'>
                            <Skeleton count={1} height={20} width={100} />
                        </div>
                        <div className='flex flex-col gap-3'>
                            <Skeleton width="100%" height={20} />
                            <Skeleton width="100%" height={20} />
                        </div>
                    </div>
                )
            case 'carousel':
                return (
                    <div>
                        <Skeleton height={270} width="100%" />
                    </div>
                )
            case 'quick':
                return (
                    <div>
                        <Skeleton height={50} width={50} />
                    </div>
                )
            case 'trend':
                return (
                    <div>
                        <Skeleton height={220} width="100%" />
                    </div>
                )
            case 'recommend':
                return (
                    <div className='flex flex-col gap-5'>
                        <div className='flex justify-center'>
                            <Skeleton height={50} width={50}/>
                        </div>
                        <div className='flex flex-col rounded-2xl border-2 border-gray-300 gap-3 h-80 w-full p-5'>
                            <Skeleton height={150} />
                            <Skeleton count={3} />
                            <div className='flex'>
                                <Skeleton width={82} height={20} />
                                <Skeleton width={38} height={20} style={{ marginLeft: 10 }} />
                            </div>
                        </div>
                    </div>
                )
        }
    }
    return (
        <div className='flex flex-col'>
            {renderSkeleton()}
        </div>
    );
};

export default SkeletonProduct;
