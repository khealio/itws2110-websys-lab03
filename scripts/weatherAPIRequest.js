var xhttp = new XMLHttpRequest();
var weatherJSON;
xhttp.onreadystatechange = function () {
	/* readyState 4 means the request is completed, 200 means OK */
	if (this.readyState == 4 && this.status == 200) {
		weatherJSON = JSON.parse(this.responseText);

		/* set description to current weather */
		document.getElementById("description").innerHTML = weatherJSON.name + ", " + weatherJSON.sys.country 
														 + ": " + weatherJSON.weather[0].description + ", " 
														 + (Math.round( (weatherJSON.main.temp * 1.8 - 459.67) * 10 ) / 10) + " &degF";
		/* set weather icon */
		if (weatherJSON.weather[0].description.includes("rain") || weatherJSON.weather[0].description.includes("drizzle")) {
			document.getElementById("icon-container").innerHTML = "<img id='weather-icon' src='icons/drop.png' alt='raindrop pixel art'></img>";
		}
		else if (weatherJSON.weather[0].description.includes("cloud")) {
			document.getElementById("icon-container").innerHTML = "<img id='weather-icon' src='icons/cloud.png' alt='cloud pixel art'></img>";
		}
		else {
			document.getElementById("icon-container").innerHTML = "<img id='weather-icon' src='icons/sun.png' alt='sun pixel art'></img>";
		}

		/* set verbose weather description */
		document.getElementById("verbose-description").innerHTML = "It feels like " + (Math.round( (weatherJSON.main.feels_like * 1.8 - 459.67) * 10 ) / 10) + " &degF"
																 + "<br>The humidity is " + weatherJSON.main.humidity + "%";

		/* add rain chance if it exists - need to test whether this works */
		if (weatherJSON.rain) {
			rain_in = weatherJSON.rain["1h"] * (1/25.4);

			if (rain_in <= 0.5) {
				rainstring = "up to half an inch";
			} else if (rain_in <= 1) {
				rainstring = "up to an inch";
			} else if (rain_in <= 1.5) {
				rainstring = "up to an inch and a half";
			} else {
				rain_rounded = Math.round(rain_in);
				rainstring = "about " + rain_rounded + " inches";
			}

			document.getElementById("verbose-description").innerHTML += "<br>Expect " + rainstring + " of rain in the next hour.";
		}
	}
};
xhttp.open("GET", "https://api.openweathermap.org/data/2.5/weather?lat=42.73&lon=-73.68&appid=API_KEY", true);
xhttp.send();