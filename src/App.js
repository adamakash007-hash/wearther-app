import axios from "axios"
import { useState } from "react"
function App() {
    let [city, setcity] = useState("")
    let [wea, setwea] = useState("")
    let [tem, settem] = useState("")
    let [dec, setdec] = useState("")
    function handelchange(evt) {
        setcity(evt.target.value)
    }
        
 function weather(){
  var weatherdata = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=e341372969fc8f6dff291ea331b83650`)
  weatherdata.then(function (msg){
   console.log(msg.data)
            setwea(msg.data.weather[0].main)
            settem(msg.data.main.temp)
            setdec(msg.data.weather[0].description)
  }).catch(function(){
    alert(" Give the correct city name")
  })
 }
        
        


    return (
        <>
            <div className="bg-black p-20">
                <div className="bg-[#4BDE81] p-20 rounded-lg  ">
                    <h1 className="text-3xl font-bold">weather reaport</h1>
                    <p>I will give you a weather report about your city ! </p>
                    <input type="text" placeholder="ENTER YOUR CITY NAME" className="p-1 mt-4 rounded-lg " onChange={handelchange}></input><br></br><br></br>
                    <button  onClick={weather} className="bg-pink-700 p-2 rounded-md mb-3 drop-shadow-md text-white">Get reaport</button>
                    <h1 className="font-mono">weather:  {wea}</h1>
                    <h1 className="font-mono">temperature:  {tem}</h1>
                    <h1 className="font-mono">Description:  {dec}</h1>
                </div>

            </div>
        </>
    )

}

export default App