import React from 'react'
import Card from '../Cards/Card'
import WeatherIcon from '../WeatherIcon'
import { Skeleton } from '../ui/skeleton'

type Props = {}

const DailySkeleton = (props: Props) => {
    return (
        <Card title={"Daily Weather "} childrenClassName={"flex flex-col gap-4"}>
            {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className='flex justify-between'>
                    <Skeleton className='w-9 h-8 ' />
                    <Skeleton className='size-8 rounded-full' />
                    <Skeleton className='size-8 ' />
                    <Skeleton className='size-8' />
                    <Skeleton className='size-8' />

                </div>
            )

            )}

        </Card>
    )
}

export default DailySkeleton