export const getWeatherData = async (city) => {
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=60041c746dd54a26ac660557252904&q=${city}&aqi=yes`)
    return await response.json()
}

export const getWeatherLocation = async (lat, lon) => {
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=60041c746dd54a26ac660557252904&q=${lat}, ${lon}&aqi=yes`)
    return await response.json()
}