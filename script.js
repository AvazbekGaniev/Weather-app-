var header = document.querySelector('header');
var section = document.querySelector('section');

function loadWeather() {
    header.innerHTML = "";
    section.innerHTML = "";
    var city = document.getElementById("cityInput").value.trim();
    if (!city) return;

    var requestURL = `http://api.weatherapi.com/v1/current.xml?key=e511a13169c149a187e80707230310&q=${city}&aqi=yes`;

    var request = new XMLHttpRequest();
    request.open('GET', requestURL);
    request.responseType = 'document';
    request.overrideMimeType("text/xml");

    request.onload = () => {
        if (request.readyState === request.DONE && request.status === 200) {
            var xml = request.response;
            populatePage(xml);
        } else {
            section.innerHTML = "Could not load weather.";
        }
    };

    request.send();
}

function populatePage(xmlObj) {
    var myH1 = document.createElement('h1');
    var cityName = xmlObj.getElementsByTagName("name")[0].childNodes[0].nodeValue;
    myH1.textContent = "Weather in " + cityName;
    header.appendChild(myH1);

    var temp = xmlObj.getElementsByTagName("temp_c")[0].childNodes[0].nodeValue;
    var condition = xmlObj.getElementsByTagName("text")[0].childNodes[0].nodeValue;
    var pm25 = xmlObj.getElementsByTagName("pm2_5")[0].childNodes[0].nodeValue;
    var pm10 = xmlObj.getElementsByTagName("pm10")[0].childNodes[0].nodeValue;

    var p = document.createElement('p');
    p.innerHTML =
        "<strong>Temperature:</strong> " + temp + "°C<br>" +
        "<strong>Condition:</strong> " + condition + "<br><br>" +
        "<strong>Air Quality:</strong><br>" +
        "PM2.5: " + pm25 + "<br>" +
        "PM10: " + pm10;

    section.appendChild(p);
}
