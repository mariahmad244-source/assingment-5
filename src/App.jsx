import { useState } from 'react'


function App() {
  const [weather, setweather] = useState()
    const [city,setcity]= useState("")

    const fetchweather= async () => {
      const response= await fetch (`http://api.weatherapi.com/v1/current.json?key=ac6d623f2715450a95a72001262005&q=${city}&aqi=no`)
      const data= await response.json()
      setweather(data)
    }
      return (
        <>
           <input type='text' value={city} placeholder='enter a city name...'
           onChange={(e)=> setcity(e.target.value)} ></input>
           <h1>{weather?.location.name}</h1>
           <h2>Temperature:{weather?.current.temp_c}C</h2>
           <h2>Condition: <img src={weather?.current.condition.icon}/> {weather?.current.condition.text}</h2>
           <button onClick={fetchweather}>submit</button>
          </>
      )
}

export default App