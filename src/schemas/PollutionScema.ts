import { z } from "zod";

export const OpenMeteoAirQualitySchema = z.object({
    latitude: z.number(),
    longitude: z.number(),
    generationtime_ms: z.number(),
    utc_offset_seconds: z.number(),
    timezone: z.string(),
    timezone_abbreviation: z.string(),
    elevation: z.number(),
    hourly_units: z.object({
        time: z.string(),
        pm2_5: z.string(),
        pm10: z.string(),
        carbon_monoxide: z.string(),
        nitrogen_dioxide: z.string(),
        sulphur_dioxide: z.string(),
        ozone: z.string(),
        european_aqi: z.string().optional(),
        us_aqi: z.string().optional(),
    }),
    hourly: z.object({
        time: z.array(z.string()), // Kept as pure string since API returns local ISO formats like '2026-07-13T00:00'
        carbon_monoxide: z.array(z.number().nullable()),
        european_aqi: z.array(z.number().nullable()),
        nitrogen_dioxide: z.array(z.number().nullable()),
        ozone: z.array(z.number().nullable()),
        pm2_5: z.array(z.number().nullable()),
        pm10: z.array(z.number().nullable()),
        sulphur_dioxide: z.array(z.number().nullable()),
        us_aqi: z.array(z.number().nullable()),
    }),
});

export type OpenMeteoAirQuality = z.infer<typeof OpenMeteoAirQualitySchema>;
