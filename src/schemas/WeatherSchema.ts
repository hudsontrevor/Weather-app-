import { z } from "zod";

const WeatherConditionSchema = z.object({
    id: z.number(),
    main: z.string(),
    description: z.string(),
    icon: z.string(),
});

const CurrentWeatherSchema = z.object({
    dt: z.number(),
    sunrise: z.number(),
    sunset: z.number(),

    temp: z.number(),
    feels_like: z.number(),

    pressure: z.number(),
    humidity: z.number(),
    uvi: z.number(),

    visibility: z.number(),

    wind_speed: z.number(),
    wind_deg: z.number(),

    weather: z.array(WeatherConditionSchema),
});

const HourlyWeatherSchema = z.object({
    dt: z.number(),

    temp: z.number(),
    feels_like: z.number(),

    pressure: z.number(),
    humidity: z.number(),
    clouds: z.number(),

    wind_speed: z.number(),
    pop: z.number(),

    weather: z.array(WeatherConditionSchema),
});

const DailyTemperatureSchema = z.object({
    day: z.number(),
    min: z.number(),
    max: z.number(),
    night: z.number(),
});

const DailyWeatherSchema = z.object({
    dt: z.number(),
    sunrise: z.number(),
    sunset: z.number(),

    temp: DailyTemperatureSchema,

    humidity: z.number(),
    wind_speed: z.number(),
    pop: z.number(),

    weather: z.array(WeatherConditionSchema),
});

const AlertSchema = z.object({
    sender_name: z.string(),
    event: z.string(),
    start: z.number(),
    end: z.number(),
    description: z.string(),
});

export const WeatherSchema = z.object({
    lat: z.number(),
    lon: z.number(),

    timezone: z.string(),
    timezone_offset: z.number(),

    current: CurrentWeatherSchema,

    hourly: z.array(HourlyWeatherSchema),

    daily: z.array(DailyWeatherSchema),

    alerts: z.array(AlertSchema).default([]),
});

export type Weather = z.infer<typeof WeatherSchema>;