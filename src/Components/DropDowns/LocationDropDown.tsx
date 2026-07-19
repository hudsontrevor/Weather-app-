import { Bus } from "lucide-react"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { getCities } from "@/api"
import { useEffect, useState } from "react"
import type { Cities } from "@/schemas/CitySchemas"

type Props = {
    getCoords: ({ lat, lon }: { lat: number, lon: number }) => void
    loc: { lat: number, lon: number }
}
function LocationDropDown({ getCoords, loc }: Props) {
    const [location, setlocation] = useState<Cities | null>(null);

    useEffect(() => {
        async function loadCities() {
            const cities = await getCities();
            setlocation(cities);
        }
        loadCities();
    }, []);



    if (!location) {
        return <p>Loading cities...</p>;
    }

    return (
        <Select cl >
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Countries" />
            </SelectTrigger>

            <SelectContent className="z-[1001] ">
                <SelectGroup className={"w-full"}>
                    {Object.entries(location).map(([name, { lat, lon }]) => (

                        <SelectItem key={name} value={name} onClick={() => {
                            getCoords({ lat, lon })
                        }}>
                            <div

                                className="flex justify-between w-full">
                                <p>{name}</p>
                                <Bus />
                            </div>
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}
export default LocationDropDown;