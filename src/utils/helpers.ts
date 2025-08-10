

export const convertKelvinToCelcius = (temp: number): number => {

    const kelvin = 273.15;
    const celcius = parseInt((temp - kelvin).toString())
    return celcius;
}