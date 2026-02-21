const key = "d55b4f507f934bdc8af80232240508"

const form = document.querySelector(".pagesearch")

form.addEventListener("submit" , (evt) => {
    evt.preventDefault()
    const input = document.querySelector(".input")
    const city = input.value.trim()
    if(!city) return
    APICall(city)
    input.value = ""
})

async function APICall(city) {
    try{
        const URL = `https://api.weatherapi.com/v1/current.json?key=${key}&q=${city}`

        const data = await fetch(URL)
        const response = await data.json()

        if (!response || !response.location) return

        requestAnimationFrame(()=>{
            bindthedata(response)
        })

    }catch(err){
        console.log(err)
    }
}

window.onload = function () {
    APICall("chalisgaon")
}

function iconURL(icon){
    return icon.startsWith("http") ? icon : "https:" + icon
}

function bindthedata(res) {

            function wrapCity(name){
        if(name.length <= 12) return name
        return name.slice(0,12) + "\n" + name.slice(12)
        }

      document.querySelector(".city").textContent = wrapCity(res.location.name)
    //   document.querySelector(".city").textContent = res.location.name
      document.querySelector(".state").textContent = res.location.region + " ,"
      document.querySelector(".country").textContent = res.location.country
      document.querySelector(".tempc").textContent = Math.round(res.current.temp_c) + "°c"
      document.querySelector("img").src = iconURL(res.current.condition.icon)
      document.querySelector(".tempf").textContent = Math.round(res.current.temp_f) + "°f"
      document.querySelector(".conditiontext").textContent = res.current.condition.text
      document.querySelector(".windtxt").textContent = Math.round(res.current.wind_kph) + " km/h"
      document.querySelector(".humidity").textContent = res.current.humidity + "%"
      document.querySelector(".pressure").textContent = Math.round(res.current.pressure_mb)
      document.querySelector(".Visibility").textContent = Math.round(res.current.vis_km)
      document.querySelector(".cloud").textContent = res.current.cloud + " okta"
      document.querySelector(".Precipitation").textContent = Math.round(res.current.precip_mm) + " mm"
      document.querySelector(".wind").textContent = Math.round(res.current.gust_kph) + " km/h"
      document.querySelector(".UV").textContent = Math.round(res.current.uv)
      document.querySelector(".dew").textContent = Math.round(res.current.dewpoint_c) + "°c"
      document.querySelector(".windchill").textContent = Math.round(res.current.heatindex_c) + "°c"
}