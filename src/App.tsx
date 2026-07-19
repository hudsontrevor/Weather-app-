// import MemoryGame from './Components/MemoryGame'


// import Card from "./Components/Cards/Card"
import DailyCard from "./Components/Cards/DailyCard"
import HourlyForecast from "./Components/Cards/HourlyForecast"
import CurrentWeather from "./Components/Cards/CurrentWeather"
import AdditionalInfo from "./Components/Cards/AdditionalInfo"
import Map from "./Components/Map"
import { Suspense, useState } from "react"
import type { Coords } from "./Types"
import LocationDropDown from "./Components/DropDowns/LocationDropDown"
import MapTypeDropDown from "./Components/DropDowns/MapTypes"
import WeatherTypeDropDown from "./Components/DropDowns/WeatherDropDown"
import CurrentSkeleton from "./Components/skeletons/CurrentSkeleton"
import DailySkeleton from "./Components/skeletons/DailySkeleton"
import HourlySkeleton from "./Components/skeletons/HourlySkeleton"
import AdditionalInfoSkeleton from "./Components/skeletons/AdditionalInfoSkeleton"
import SidePanel from "./Components/SidePanel"
import { Menu } from "lucide-react"

function App() {
  const [coords, setCoords] = useState<Coords>({ lat: 30, lon: 45 })
  const [mapType, setMapType] = useState("Default")
  const [weatherMapType, setWeatherMapType] = useState("")
  const [isSidepanelOpen, setIsSidePanelOpen] = useState(false)

  const onMapClick = (
    lat: number,
    lon: number
  ) => {
    setCoords({ lat, lon })
  }


  const mapAccesories = [
    {
      title: "Cities",
      Disp: <LocationDropDown loc={coords} getCoords={(coords) => { setCoords(coords) }} />
    },
    {
      title: "BaseMap",
      Disp: <MapTypeDropDown mapType={mapType} setMapType={setMapType} />
    },
    {
      title: "Weather",
      Disp: <WeatherTypeDropDown weatherMapType={weatherMapType} setweatherMapType={setWeatherMapType} />

    }


  ] as const



  return (
    <>
      <div
        className=" lg:w-(--rest-width) p-4  md:p-8 ms-0 h-600  flex flex-col text-gray-500 font-bold gap-4 "
      >
        <button
          onClick={() => { setIsSidePanelOpen(true) }}
          className={`sticky top-0 flex  w-full z-1001  h-10 bg-background/60 lg:hidden ${isSidepanelOpen && `hidden`}`}
        >
          <Menu className='size-8 white  ml-auto mb-5  ' />
        </button>
        <div className="flex gap-2 flex-col md:flex-row md:gap-4 text-center justify-between ">

          {mapAccesories.map(item => (
            <div key={item.title} className="flex md:flex-col flex-row justify-between gap-2   md:translate-x-0  ">

              {item.title}
              {item.Disp}

            </div>
          ))}



        </div>
        <div className="  h-130 w-full md:pe-1 ">
          <Map wetherMapType={weatherMapType} mapType={mapType} coords={coords} onMapClick={onMapClick} />
        </div>
        <div className=" grid  grid-cols-1 2xl:pe-1 2xl:h-209 mb-0    md:grid-cols-2 2xl:grid-rows-4 2xl:grid-cols-4 ">
          <div className="col-span-1 2xl:row-span-4  order-1 ">
            <Suspense fallback={<CurrentSkeleton />}>
              <CurrentWeather coords={coords} />
            </Suspense>
          </div>
          <div className="col-span-1  order-3 md:row-span-4  ">
            <Suspense fallback={<DailySkeleton />}>
              <DailyCard coords={coords} />
            </Suspense>
          </div>
          <div className="col-span-1 md:col-span-2 order-3 2xl:row-span-1 2xl:order-2  ">
            <Suspense fallback={<HourlySkeleton />}>
              <HourlyForecast coords={coords} />
            </Suspense>
          </div>
          <div className="col-span-1 order-4 md:col-span-2 2xl:order-4 2xl:translate-y-() 2xl:row-span-1 ">
            <Suspense fallback={<AdditionalInfoSkeleton />}>
              <AdditionalInfo coords={coords} />
            </Suspense>
          </div>
        </div>
      </div>
      <SidePanel isSidepanelOpen={isSidepanelOpen} setIsSidePanelOpen={setIsSidePanelOpen} coords={coords} />
    </>
  )
}

export default App
