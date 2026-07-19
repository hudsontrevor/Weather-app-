import React from 'react'
import { Skeleton } from '../ui/skeleton'
import { POLLUTANT_THRESHOLDS } from '@/MapDetails'
import Card from '../Cards/Card'
import { Slider } from '../ui/slider'

type Props = {}

const SidePanekSkeleton = (props: Props) => {
    return (
        <div className='flex flex-col   '>
            <h2 className='text-center text-xl mb-4 font-bold '>Air pollution </h2>
            <div className="text-xl font-semibold flex justify-between mb-5 gap-4">
                <div>
                    <Skeleton className='w-30  h-10 rounded-90 ' />   <Skeleton className='w-8 rounded' />
                </div>
                <div>
                    <Skeleton className='w-10  h-10 rounded-full ' />   <Skeleton className='w-8 rounded' />
                </div>

            </div>
            <div className="flex flex-col">
                {Array.from({ length: Object.entries(POLLUTANT_THRESHOLDS).length })
                    .map((_, index) => {
                        const pollutant = Object.keys(POLLUTANT_THRESHOLDS)
                        let grades = [
                            "Very Good",
                            "Good ",
                            "Fair",
                            "Poor",
                            "Very poor"
                        ]







                        return (
                            <Card
                                className={"hover:scale-105  my-1  from-sidebar-accent to-sidebar-accent/60 transition-transform duration-300 gap-0"}
                                childrenClassName={"flex flex-col gap-0"}
                                key={index}
                            >
                                <span className='text-center text-xl font-bold capitalize'>{pollutant[index]}</span>
                                <Skeleton className='w-full h-18 my-3 bg-sidebar/100' />





                                <Slider disabled min={0} max={100} value={Math.random() * 100} />
                                <div className="flex gap-1">
                                    {Array.from({ length: grades.length }).map((_, index) => {
                                        return (
                                            <Skeleton key={index} className='bg-sidebar w-18 h-6 mt-3 text-center shadow '>
                                                <p className="text-xs whitespace-nowrap pt-1">{grades[index]}</p>
                                            </Skeleton>
                                        )
                                    })}
                                </div>

                            </Card>
                        )
                    })}
            </div>

        </div >
    )
}

export default SidePanekSkeleton