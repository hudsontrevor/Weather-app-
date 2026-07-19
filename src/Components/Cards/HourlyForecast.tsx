import Card from './Card'
import { useSuspenseQuery } from '@tanstack/react-query'
import { getWeather } from '../../api'
import WeatherIcon from '../WeatherIcon'
import type { Coords } from '../../Types'

type Props = {
    coords: Coords
}


const HourlyForecast = ({ coords }: Props) => {
    const { data } = useSuspenseQuery({
        queryKey: ['weather ', coords],
        queryFn: () => getWeather()
    })
    console.log(coords)
    return (
        <Card
            title={"Hourly ForeCast(48hrs) "}
            childrenClassName={"flex gap-6 overflow-x-scroll"}
        >
            {data.hourly.map(hour => (
                <div
                    key={Math.random() + hour.dt}
                    className="flex flex-col gap-2 items-center p-1 ">
                    <p
                        className='whitespace-nowrap'
                    >{new Date(hour.dt * 1000)
                        .toLocaleTimeString(undefined, {
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: true

                        })
                        }</p>
                    <WeatherIcon
                        src={hour.weather[0].icon}
                    />
                    <p>{Math.round(hour.temp)}&deg;</p>
                </div>
            ))}

        </Card>
    )
}

export default HourlyForecast