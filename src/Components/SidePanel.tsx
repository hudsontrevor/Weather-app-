import { getPolluton } from '@/api'
import { useSuspenseQuery } from '@tanstack/react-query'
import { Suspense, type Dispatch, type SetStateAction } from 'react'
import Card from './Cards/Card'
import { Slider } from './ui/slider'
import { POLLUTANT_THRESHOLDS } from '@/MapDetails'
import clsx from 'clsx'
import { ChevronLeftCircle } from 'lucide-react'
import SidePanekSkeleton from './skeletons/SidePanekSkeleton'

type Props = {
    coords: { lat: number, lon: number }
    isSidepanelOpen: boolean,
    setIsSidePanelOpen: Dispatch<SetStateAction<boolean>>
}

const SidePanel = (props: Props) => {
    const { isSidepanelOpen, setIsSidePanelOpen } = props


    return (
        <div className={clsx("fixed top-0 min-w-80 2xl:w-100%   right-0 md:h-screen w-(--sidebar-width)  py-8 px-4 bg-sidebar shadow-md  overflow-y-scroll transition-ransform duration-300 lg:translate-x-0!",

            isSidepanelOpen ? 'translate-x-0' :
                'translate-x-full'
        )}>
            <button
                onClick={() => { setIsSidePanelOpen(false) }}
                className='text-gray-300 lg:hidden'
            >
                <ChevronLeftCircle className='size-8  -ml-2' />
            </button>
            <Suspense fallback={<SidePanekSkeleton />}>
                <AirPolution {...props} />

            </Suspense>
        </div>
    )
}
const AirPolution = ({ coords }: Props) => {
    const { data } = useSuspenseQuery({
        queryKey: ["pollution", coords],
        queryFn: () => getPolluton(coords)
    })







    return (
        <div className='flex flex-col gap-4  '>
            <h2 className='text-center text-xl font-bold my-2'>Air pollution </h2>
            <div className="text-xl font-semibold flex justify-between gap-4">
                <div>
                    {data.hourly_units.european_aqi} : {data.hourly.european_aqi[1]} <br />
                </div>
                <div>
                    {data.hourly_units.us_aqi} :  {data.hourly.us_aqi[1]}
                </div>

            </div>
            <div className="flex flex-col">
                {Object.entries(data.hourly)
                    .filter(([key]) => {
                        return key !== "time" && key !== "european_aqi" && key !== "us_aqi"
                    })
                    .map(([key, value]) => {
                        const pollutant = POLLUTANT_THRESHOLDS[key]
                        const max = Math.max(pollutant[pollutant.length - 2].max, Math.max(...value as number[]))
                        let units = " "
                        units = key == "pm2_5" ? data.hourly_units.pm2_5
                            : key == "pm10" ? data.hourly_units.pm10 : key == "nitrogen_dioxide" ? data.hourly_units.nitrogen_dioxide :
                                key == "ozone" ? data.hourly_units.ozone
                                    : key == "sulphur_dioxide" ? data.hourly_units.sulphur_dioxide :
                                        key == "carbon_monoxide" ? data.hourly_units.carbon_monoxide : " "

                        const currentLevel = (() => {
                            const val = Math.max(...value as number[])
                            for (const i in pollutant) {
                                if (Number(i) == pollutant.length - 1) {
                                    return pollutant[i].grade
                                }
                                if (val <= pollutant[0].max) {
                                    return pollutant[0].grade
                                }
                                if (pollutant[i].max <= val && pollutant[Number(i) + 1].max >= val) {
                                    return pollutant[i].grade
                                }
                            }
                            return ""
                        })()
                        const quailityColor = (() => {
                            switch (currentLevel) {
                                case "Good":
                                    return "bg-blue-500"
                                case "Very Good":
                                    return "bg-green-500"
                                case "Fair":
                                    return "bg-orange-500"
                                case "Poor":
                                    return "bg-red-500"
                                case "Very Poor":
                                    return "bg-purple-500"
                                default:
                                    return "bg-zinc-500"
                            }
                        })()






                        return (
                            <Card
                                className={"hover:scale-105  my-1  from-sidebar-accent to-sidebar-accent/60 transition-transform duration-300 gap-0"} key={key}
                                childrenClassName={"flex flex-col gap-0"}
                            >


                                <div className="flex  pb-2 justify-between">
                                    <span className='text-lg font-bold capitalize'>
                                        {key}
                                    </span>
                                    <span className='text-lg font-semibold'>
                                        {Math.max(...value as number[])} <span className='text-sm'>{units}</span>
                                    </span>
                                </div>


                                <Slider disabled min={0} max={max} value={Math.max(...value as number[])} />
                                <div className="flex justify-between">
                                    <p className='text-sm p-1'>min : 0 {units}</p>
                                    <p className='text-sm p-1 '>max : {max} {units} </p>
                                </div>
                                <div className="flex justify-between">
                                    {pollutant.map(({ grade, max }) => (
                                        <span className={clsx('text-xs rounded-md font-medium px-2 py-1',
                                            grade === currentLevel ?
                                                quailityColor :
                                                'bg-muted text-muted-foreground')}>
                                            {grade}
                                        </span>))}

                                </div>
                            </Card>
                        )
                    })}
            </div>

        </div >
    )


}
export default SidePanel