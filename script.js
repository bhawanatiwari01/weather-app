let city = document.getElementById("city");
let type = document.getElementById("type");
let temp = document.getElementById("temp");
let image = document.getElementById("img");
let input = document.getElementById("inp");
let API_key = "b9a48b82f2e27e3331bea9fc360b760e";

const data = async function(search){
    let getData = await fetch (`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_key}&units=metric`);
  console.log(getData);
    let jsonData =await getData.json();
    console.log(jsonData);
    console.log(jsonData.name);
    
    if(jsonData.cod ==400){
        alert("Please Enter Location")
        image.src="error1.png";
          city.innerHTML="";
   temp.innerHTML ="";
   type.innerHTML="";
   
    }
    if(jsonData.cod ==404){
        alert("Please Enter Right Location")
        image.src="error2.png";
          city.innerHTML="search";
   temp.innerHTML ="";
   type.innerHTML="";
   
    }


    city.innerHTML=search;
   temp.innerHTML =Math.floor(jsonData.main.temp)+"°C";
   type.innerHTML=jsonData.weather[0].main;

//    console.log("API Weather:",jsonData.weather[0].main);

   
   
if(type.innerHTML == "Clouds"){
    image.src="cloud1.png";

}else if(type.innerHTML == "Clear"){
    image.src="clear1.png";

// }else if(type.innerHTML == "Rain"){
//     image.src="rain1.png";

}else if(type.innerHTML == "Drizzle"){
    image.src="rain1.png";

// }else if(type.innerHTML == "Mist"){
//     image.src="mist1.png";

}else if(type.innerHTML == "Fog"){
    image.src="mist1.png";

}else if(type.innerHTML == "Snow"){
    image.src="snow1.png";

}else if(type.innerHTML == "Haze"){
    image.src="haze.png";

}else if(type.innerHTML == "ThunderStorm"){
    image.src="strom.png";
}
input.value=""
}







function myFun(){
    search=input.value;
    data(search)
}

   