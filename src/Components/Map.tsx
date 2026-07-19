// import React from 'react'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet'
import type { Coords } from '../Types'
import { useEffect, useState } from 'react'
import { BASE_MAPS, WEATHER_LAYERS } from '@/MapDetails'
import { getCities } from '@/api'
import { MaptilerLayer } from '@maptiler/leaflet-maptilersdk'
import { ur } from 'zod/locales'

type Props = {
    coords: Coords
    onMapClick: (lat: number, lon: number) => void
    mapType: string,
    wetherMapType: String

}
function Map({ coords, onMapClick, mapType, wetherMapType }: Props) {
    const { lat, lon } = coords

    const [url, setUrl] = useState("")
    const [attribution, setAttribution] = useState('&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors')




    useEffect(() => {
        BASE_MAPS.map(bMap => {
            if (bMap.name === mapType) {
                setUrl(bMap.url)
                setAttribution(bMap.attribution)
            }
            if (mapType == "") {
                setUrl("")
            }
        })
    }, [mapType])


    const [weatherLayer, setWeatherayer] = useState({
        url: "",
        attribution: ""
    })
    useEffect(() => {
        WEATHER_LAYERS.map(layer => {

            if (layer.name == wetherMapType) {
                setWeatherayer({
                    url: layer.url,
                    attribution: layer.attribution
                })
            }
            if (wetherMapType == "") {
                setWeatherayer({
                    url: "",
                    attribution: " "
                })
            }
        })
    }, [wetherMapType])




    return (

        <MapContainer
            center={[lat, lon]}
            // className='w-full h-125 zIndex-o'
            zoom={8}
            style={{ width: `100%`, height: `100% `, zIndex: 0 }}
        >
            <MapClick onMapClick={onMapClick} coords={coords} />
            <MapTileLayer />
            <TileLayer
                attribution={attribution}
                url={url}
            />
            <TileLayer
                className='text-red-500'
                attribution={weatherLayer.attribution}
                url={weatherLayer.url}

            />

            <Marker position={[lat, lon]} />






        </MapContainer>
    )
}

function MapClick({
    onMapClick, coords
}: {
    onMapClick: (lat: number, lon: number) => void, coords: Coords
}
) {
    const map = useMap()

    map.panTo([coords.lat, coords.lon])

    map.on('click', (e) => {
        const { lat, lng } = e.latlng
        onMapClick(lat, lng)
    })
    return null
}

const MapTileLayer = () => {

    const map = useMap()
    useEffect(() => {
        const tilelayer = new MaptilerLayer({
            style: 'basic-dark',
            apiKey: "987WCOsrvLQlXz4jk3Mt"
        })
        tilelayer.addTo(map)
        return () => { map.removeLayer(tilelayer) }
    }, [map])
    return null
}




export default Map