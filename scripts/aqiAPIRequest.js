var xhttp = new XMLHttpRequest();
var weatherJSON;
xhttp.onreadystatechange = function () {
	/* readyState 4 means the request is completed, 200 means OK */
	if (this.readyState == 4 && this.status == 200) {
		aqiJSON = JSON.parse(this.responseText);

		aqi = aqiJSON.data.aqi;

		if (aqi < 0) {
			quality_string = "error reading data";
		} else if (aqi <= 50) {
			quality_string = "good";
		} else if (aqi <= 100) {
			quality_string = "moderate";
		} else if (aqi <= 150) {
			quality_string = "unhealthy for sensitive groups";
		} else if (aqi <= 200) {
			quality_string = "unhealthy";
		} else if (aqi < 300) {
			quality_string = "very unhealthy";
		} else if (300 <= aqi) {
			quality_string = "hazardous";
		} else {
			quality_string = "error reading data";
		}

		document.getElementById("verbose-description").innerHTML += "<br>The air quality index (AQI) is " + aqi + " (" + quality_string + ").";
	}
};
xhttp.open("GET", "https://api.waqi.info/feed/albany/?token=API_KEY", true);
xhttp.send();