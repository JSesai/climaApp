

export type SearchType = {
    city: string,
    country: string
}

export type Country = {
    code: string;
    name: string;
}

type MainWeather = {
    temp: number;
    temp_max: number;
    temp_min: number;
}

export type Weather = {
    name: string;
    main: MainWeather
}