import z from "zod";


const CoordinatesSchema = z.object({
    lat: z.number(),
    lon: z.number(),
});

export const CitiesSchema = z.record(z.string(), CoordinatesSchema);

export type Cities = z.infer<typeof CitiesSchema>;