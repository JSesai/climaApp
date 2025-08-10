import type { WeatherTypeConZod } from '../../hooks/useWeather';
import { convertKelvinToCelcius } from '../../utils/helpers';
import style from './WeatherDetail.module.css'


type WeatherDetailProps = {
    weather: WeatherTypeConZod
}

export default function WeatherDetail({ weather }: WeatherDetailProps) {
    return (
        <div className={style.container}>
            <h2>Clima de: {weather.name}</h2>
         
            <p className={style.current}> {convertKelvinToCelcius(weather.main.temp)} &deg;C</p>
            <div className={style.temperatures}>
                <p>Min: <span>{convertKelvinToCelcius(weather.main.temp_min)}&deg;C</span></p>
                <p>Max: <span>{convertKelvinToCelcius(weather.main.temp_max)}&deg;C</span></p>
            </div>
        </div>
    )
}
