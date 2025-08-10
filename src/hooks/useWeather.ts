import axios from "axios";
import { z } from 'zod';
import type { SearchType } from "../types";
import { useState } from "react";

//eschema de zod 
const SchemaWeather = z.object({
  name: z.string(),
  main: z.object({
    temp: z.number(),
    temp_max: z.number(),
    temp_min: z.number()

  })
});

export type WeatherTypeConZod = z.infer<typeof SchemaWeather>


const initialStateWeather = {
  name: '',
  main: {
    temp: 0,
    temp_max: 0,
    temp_min: 0,
  }
}

//validacion de la respuesta con zod
export default function useWeather() {

  const [weather, setWeather] = useState<WeatherTypeConZod>(initialStateWeather);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const fetchWeather = async (search: SearchType) => {
    try {
      setWeather(initialStateWeather);
      setLoading(true);
      setNotFound(false);
      const appId = import.meta.env.VITE_API_KEY_WEATHER;
      const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${search.city},${search.country}&appid=${appId}`;
      const { data: [info] } = await axios.get(geoUrl);
      console.log('this is the info destructuring', info);
      if (!info) return setNotFound(true);
      const { lat, lon } = info;
      console.log({ lat, lon });

      const urlWeather: string = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${appId}`;
      const { data } = await axios.get(urlWeather);//type guards
      const result = SchemaWeather.safeParse(data)
      console.log(result);

      if (result.success) {
        setWeather(result.data);
      } else {
        console.log('la estructura de la respuesta esta mal formada');
      }

      console.log(data.main);
      console.log(data.name);


    } catch (error) {
      console.log(error);

    } finally {
      setLoading(false);
    }

  }


  return {
    fetchWeather,
    weather,
    loading,
    notFound
  }
}
