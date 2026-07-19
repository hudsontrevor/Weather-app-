import clsx from 'clsx'
// import React from 'react'

type Props = {
    src: String
    className?: String
}

const WeatherIcon = ({ src, className }: Props) => {
    return (
        <img
            className={clsx('size-8 ', className)}
            src={`https://openweathermap.org/payload/api/media/file/${src}.png`}
            alt="Weathre Iicon "
        />
    )
}

export default WeatherIcon