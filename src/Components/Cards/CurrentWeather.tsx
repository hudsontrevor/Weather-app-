import { useSuspenseQuery } from '@tanstack/react-query'
import { getWeather } from '../../api'
import Card from './Card'
import WeatherIcon from '../WeatherIcon'
import type { Coords } from '../../Types'

type Props = {
    coords: Coords
}

const CurrentWeather = ({ coords }: Props) => {
    const { data } = useSuspenseQuery({
        queryKey: ['weather ', coords],
        // your api return random values just follow up 
        queryFn: () => getWeather()
    })
    console.log(coords)
    return (
        <Card title={"Current Weather "}
            className={`md:pb-9`}
            childrenClassName={"flex flex-col items-center  gap-6"}
        >
            <div className="flex flex-col items-center  gap-2">
                <h2
                    className='text-6xl font-semibold text-center '
                >{Math.round(data.current.temp)}&deg;F
                </h2>
                <WeatherIcon src={data.current.weather[0].icon}
                    className={"size-16"}
                />
                <h3 className='capitalize text-xl'>
                    {data.current.weather[0].description}
                </h3>
            </div>
            <div className="flex flex-col gap-2">
                <p className='text-xl text-center '>Local Time : </p>
                <h3 className='text-4xl font-semibold'>{new Intl.DateTimeFormat('en-US', {
                    hour: '2-digit',
                    minute: "2-digit",
                    hour12: true,
                    timeZone: data.timezone
                }).format(new Date(data.current.dt * 1000))}</h3>
            </div>
            <div className="flex justify-between w-full">
                <div className="flex flex-col items-center gap-2">
                    <p className='text-gray-300 h-10'>Feels Like </p>
                    <p>{Math.round(data.current.feels_like)}&deg;F</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <p className='text-gray-300 h-10'>Humidity</p>
                    <p>{Math.round(data.current.humidity)}%</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <p className='text-gray-300 h-10'>Wind speed</p>
                    <p>{Math.round(data.current.wind_speed)}Knots</p>
                </div>

            </div>




        </Card>
    )
}

export default CurrentWeather