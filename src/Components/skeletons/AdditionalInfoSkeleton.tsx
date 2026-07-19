import Card from '../Cards/Card'
import { Skeleton } from '../ui/skeleton'

type Props = {}

const AdditionalInfoSkeleton = (props: Props) => {
    return (
        <Card
            title={"Additional CardInfo "}
            childrenClassName={"flex w-full flex-col gap-8 "}
        >
            {Array.from({ length: 6 }).map((_, index) => (
                <div
                    key={index}
                    className="flex  justify-between">
                    <div className='flex gap-4'>
                        <Skeleton className='h-8 w-20' />
                        <Skeleton className='size-8 rounded-full ' />
                    </div>
                    <span className='text-gray-500  w-20 '>
                        <Skeleton className='size-8 rounded' />
                    </span>


                </div>
            ))}

        </Card>
    )
}

export default AdditionalInfoSkeleton