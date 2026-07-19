import Card from './Card'
import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { getWeather } from '../../api'
import { Sunrise, Wind, Sunset, Glasses, Gauge, PillBottle, WindArrowDown, ArrowUpNarrowWideIcon } from 'lucide-react'
import type { Coords } from '../../Types'

type Props = {
    coords: Coords
}


const AdditionalInfo = ({ coords }: Props) => {
    const { data } = useSuspenseQuery({
        queryKey: ['weather ', coords],
        queryFn: () => getWeather()
    })
    console.log(coords)
    return (
        <Card
            title={"Additional CardInfo "}
            childrenClassName={"grid grid-cols-1 md:grid-cols-2 gap-10 rounded-20   "}
        >
            {rows.map(({ label, value, Icon }) => (
                <div
                    key={Math.random() + value}
                    className="flex  justify-between">
                    <div className='flex '>
                        <span className=' whitespace-nowrap' >{label}</span>
                        <Icon className='size-9 mx-2 text-gray-400   ' />
                    </div>
                    <span className='text-gray-500   '>
                        <FormatComponent
                            value={value}
                            number={data?.current[value]!!}
                        />
                    </span>


                </div>
            ))}

        </Card>
    )
}
const FormatComponent = ({ value, number }: { value: string, number: number }) => {
    if (value === "sunrise" || value === "sunset")
        return new Date(number * 1000).toLocaleTimeString(undefined,
            {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
            })

    if (value === "wind_deg")
        return <ArrowUpNarrowWideIcon
            style={{ transform: `rotate(${number}deg)` }}
            className='size-8 '
        />
    return number

}
const rows = [


    {
        label: "UVI (uvi)",
        value: "uvi",
        Icon: PillBottle
    },
    {
        label: "Wind Direction",
        value: "wind_deg",
        Icon: WindArrowDown
    },

    {
        label: "Pressure (hPA)",
        value: "pressure",
        Icon: Gauge
    },

    {
        label: "Sunrise",
        value: "sunrise",
        Icon: Sunrise
    },

    {
        label: "Sunset",
        value: "sunset",
        Icon: Sunset
    },

    {
        label: "Wind speed",
        value: "wind_speed",
        Icon: Wind
    },

    {
        label: "Visibility (range/Km) ",
        value: "visibility",
        Icon: Glasses

    },



] as const

export default AdditionalInfo