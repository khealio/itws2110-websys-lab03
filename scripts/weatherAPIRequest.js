var xhttp = new XMLHttpRequest();
var weatherJSON;
xhttp.onreadystatechange = function () {
	/* readyState 4 means the request is completed, 200 means OK */
	if (this.readyState == 4 && this.status == 200) {
		weatherJSON = JSON.parse(this.responseText);
		/* Perform your logic here. */
		document.getElementById("description").innerHTML = weatherJSON.name + ", " + weatherJSON.sys.country + ": " + weatherJSON.weather[0].description;
	}
};
xhttp.open("GET", "https://api.openweathermap.org/data/2.5/weather?lat=42.73&lon=-73.68&appid=8ea67f4c6001182b35058aa960551565", true);
xhttp.send();