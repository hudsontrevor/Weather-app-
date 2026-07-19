import { Bus, Cloud, Map } from "lucide-react"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { type Dispatch, type SetStateAction } from "react"
import { BASE_MAPS } from "@/MapDetails"


type Props = {
    mapType: String,
    setMapType: Dispatch<SetStateAction<string>>
}
function MapTypeDropDown({ mapType, setMapType }: Props) {

    return (
        <Select  >
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={mapType} />
            </SelectTrigger>

            <SelectContent className="z-[1001] w-55">
                <SelectGroup >
                    <SelectItem value={"Default"} onClick={() => { setMapType("") }}>
                        Default
                    </SelectItem>
                    {BASE_MAPS.map(bMap => (
                        <SelectItem key={bMap.name} value={bMap.name} onClick={() => { setMapType(bMap.name) }}>
                            <p className=" font-bold">{bMap.name.split(" ")}</p>
                            <Map className="size-5 text-gray-300" />
                        </SelectItem>
                    ))}




                </SelectGroup>
            </SelectContent>
        </Select>
    );
}



export default MapTypeDropDown;