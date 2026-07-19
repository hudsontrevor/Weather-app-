import { CloudCheck, CloudRain, CloudSnow, Gauge, Map, Snowflake, ThermometerIcon, Wind } from "lucide-react"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { type Dispatch, type SetStateAction } from "react"
import { WEATHER_LAYERS } from "@/MapDetails"


type Props = {
    weatherMapType: String,
    setweatherMapType: Dispatch<SetStateAction<string>>
}
function WeatherTypeDropDown({ weatherMapType, setweatherMapType }: Props) {

    return (
        <Select value={weatherMapType}  >
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Weather" />
            </SelectTrigger>

            <SelectContent className=" w-60 ">
                <SelectGroup >
                    <SelectItem value={""} onClick={() => {
                        setweatherMapType("")
                    }}>
                        <p className="text-white ">None</p>
                    </SelectItem>
                    {WEATHER_LAYERS.map(layer => (
                        <SelectItem value={layer.name} key={layer.name}
                            onClick={() => { setweatherMapType(layer.name) }}
                        >
                            <p className="font-semibold">
                                {layer.name.slice(0, 23)}
                            </p>

                            {layer.name == WEATHER_LAYERS[0].name ? (<CloudCheck />) :
                                layer.name == WEATHER_LAYERS[1].name ? (<CloudRain />) :
                                    layer.name == WEATHER_LAYERS[2].name ? (<ThermometerIcon />) :
                                        layer.name == WEATHER_LAYERS[3].name ? (<Wind />) :
                                            layer.name == WEATHER_LAYERS[4].name ? (<Gauge />) :
                                                (<Snowflake />)
                            }


                        </SelectItem>
                    ))
                    }






                </SelectGroup>
            </SelectContent>
        </Select>
    );
}



export default WeatherTypeDropDown;