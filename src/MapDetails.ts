export const BASE_MAPS = [
    {
        name: "OpenStreetMap",
        url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        attribution: "&copy; OpenStreetMap contributors",
    },
    {
        name: "CartoDB Positron",
        url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        attribution: "&copy; CARTO",
    },
    {
        name: "CartoDB Dark Matter",
        url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        attribution: "&copy; CARTO",
    },
    {
        name: "OpenTopoMap",
        url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
        attribution: "&copy; OpenTopoMap",
    },
    {
        name: "Esri World Street",
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        attribution: "Tiles © Esri",
    },
    {
        name: "Esri Terrain",
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}",
        attribution: "Tiles © Esri",
    },
    {
        name: "Esri Satellite",
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        attribution: "Tiles © Esri",
    },
    {
        name: "Esri NatGeo",
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}",
        attribution: "Tiles © Esri",
    },
] as const

export type AirQualityGrade = 'Very Good' | 'Good' | 'Fair' | 'Poor' | 'Very Poor';

export interface ThresholdRange {
    max: number;
    grade: AirQualityGrade;
}

export const POLLUTANT_THRESHOLDS: Record<string, ThresholdRange[]> = {
    pm2_5: [
        { max: 10, grade: 'Very Good' },
        { max: 20, grade: 'Good' },
        { max: 25, grade: 'Fair' },
        { max: 50, grade: 'Poor' },
        { max: Infinity, grade: 'Very Poor' }
    ],
    pm10: [
        { max: 20, grade: 'Very Good' },
        { max: 40, grade: 'Good' },
        { max: 50, grade: 'Fair' },
        { max: 100, grade: 'Poor' },
        { max: Infinity, grade: 'Very Poor' }
    ],
    nitrogen_dioxide: [
        { max: 40, grade: 'Very Good' },
        { max: 90, grade: 'Good' },
        { max: 120, grade: 'Fair' },
        { max: 230, grade: 'Poor' },
        { max: Infinity, grade: 'Very Poor' }
    ],
    ozone: [
        { max: 50, grade: 'Very Good' },
        { max: 100, grade: 'Good' },
        { max: 130, grade: 'Fair' },
        { max: 240, grade: 'Poor' },
        { max: Infinity, grade: 'Very Poor' }
    ],
    sulphur_dioxide: [
        { max: 100, grade: 'Very Good' },
        { max: 200, grade: 'Good' },
        { max: 350, grade: 'Fair' },
        { max: 500, grade: 'Poor' },
        { max: Infinity, grade: 'Very Poor' }
    ],
    carbon_monoxide: [
        { max: 5000, grade: 'Very Good' },
        { max: 7500, grade: 'Good' },
        { max: 10000, grade: 'Fair' },
        { max: 10000, grade: 'Poor' },
        { max: Infinity, grade: 'Very Poor' }
    ]
};




export const WEATHER_LAYERS = [


    {
        name: "OpenSeaMap",
        type: "tile",
        url: "https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png",
        attribution: "&copy; OpenSeaMap contributors",
    },

    {
        name: "NASA GIBS True Color",
        type: "tile",
        url: `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${new Date().toISOString().split("T")[0]}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`,
        attribution: "NASA GIBS",
        note: "Replace {date} with YYYY-MM-DD.",
    },
    {
        name: "NASA GIBS Land Surface Temperature",
        type: "tile",
        url: `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_Land_Surface_Temp_Day/default/${new Date().toISOString().split("T")[0]}/GoogleMapsCompatible_Level7/{z}/{y}/{x}.png`,
        attribution: "NASA GIBS",
        note: "Replace {date} with YYYY-MM-DD.",
    },
    {
        name: "NASA GIBS Aerosol",
        type: "tile",
        url: `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_Aerosol/default/${new Date().toISOString().split("T")[0]}/GoogleMapsCompatible_Level6/{z}/{y}/{x}.png`,
        attribution: "NASA GIBS",
        note: "Replace {date} with YYYY-MM-DD.",
    },
    {
        name: "NASA GIBS Snow Cover",
        type: "tile",
        url: `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_Snow_Cover/default/${new Date().toISOString().split("T")[0]}/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png`,
        attribution: "NASA GIBS",
        note: "Replace {date} with YYYY-MM-DD.",
    },
];