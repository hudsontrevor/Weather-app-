import Card from './Card'
import { useSuspenseQuery } from '@tanstack/react-query'
import { getWeather } from '../../api'
import WeatherIcon from '../WeatherIcon'
import type { Coords } from '../../Types'

type Props = {
    coords: Coords
}

const DailyCard = ({ coords }: Props) => {
    const { data } = useSuspenseQuery({
        queryKey: ['weather ', coords],
        queryFn: () => getWeather()
    })
    console.log(coords)
    return (
        <Card title={"Daily Weather "} childrenClassName={"flex flex-col gap-4 md:pb-3.5"}>
            {data?.daily.map((day) => (
                <div key={day.dt + Math.random()} className='flex justify-between'>
                    <p className='w-9'>{new Date(day.dt * 1000).toLocaleDateString(undefined, {
                        weekday: "short"
                    })}</p>
                    <WeatherIcon
                        src={day.weather[0].icon}
                    />
                    <p>{Math.round(day.temp.day)}&deg;C</p>
                    <p className='text-gray-500/75'>{Math.round(day.temp.max)}&deg;C</p>
                    <p className='text-gray-500/75'>{Math.round(day.temp.min)}&deg;C</p>

                </div>
            )

            )}

        </Card>
    )
}
export default DailyCard