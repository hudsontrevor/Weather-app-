// import { OneCallSchema } from "./schemas/WeatherSchema"

import { CitiesSchema } from "./schemas/CitySchemas"
import { OpenMeteoAirQualitySchema } from "./schemas/PollutionScema"
import { WeatherSchema } from "./schemas/WeatherSchema"

// const API_KEY = import.meta.env.VITE_API_KEY

export const getWeather = async () => {
    const data = await fetch('https://hudson.alwaysdata.net/api/weather')
    const r = await data.json()
    console.log(r)
    return WeatherSchema.parse(r)
}

export const getCities = async () => {
    const cities = await fetch('https://hudson.alwaysdata.net/api/getCities')
    const results = await cities.json()
    return CitiesSchema.parse(results)
}
export const cities = await getCities()


export const getPolluton = async (
    { lat, lon }: { lat: number, lon: number }
) => {
    let res = await fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,ozone,sulphur_dioxide,us_aqi,european_aqi`
    )
    const data = await res.json()
    return OpenMeteoAirQualitySchema.parse(data)
}
