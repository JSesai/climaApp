import axios from "axios";
import type { SearchType, Weather } from "../types";


const isWeatherResponse = (weather: unknown): weather is Weather => {
  return (
    Boolean(weather) &&
    typeof weather === 'object' &&
    typeof (weather as Weather).name === 'string' &&
    typeof (weather as Weather).main === 'object' &&
    typeof (weather as Weather).main.temp === 'number' &&
    typeof (weather as Weather).main.temp_max === 'number' &&
    typeof (weather as Weather).main.temp_min === 'number'
  )

}


export default function useWeather() {

  const fetchWeather = async (search: SearchType) => {
    try {
      const appId = import.meta.env.VITE_API_KEY_WEATHER;
      const geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${search.city},${search.country}&appid=${appId}`;
      const { data: [info] } = await axios.get(geoUrl);
      const { lat, lon } = info;
      console.log({ lat, lon });

      const urlWeather: string = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${appId}`;
      // const { data } = await axios.get<Weather>(urlWeather);//castear el type
      const { data } = await axios.get(urlWeather);//type guards
      const result = isWeatherResponse(data);

      if (result) {
        data.main
      } else {
        console.log('la estructura es invalida');
      }

      console.log(data.main);
      console.log(data.name);


    } catch (error) {
      console.log(error);

    }

  }


  return {
    fetchWeather
  }
}
