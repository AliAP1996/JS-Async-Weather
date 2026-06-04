const weather = new Weather('تهران');
const ui = new UI();

document.addEventListener('DOMContentLoaded', getW);

function getW() {
    // ui.loading(true);
    weather.getWeather()
        .then((result) => {
            console.log(result);
            ui.paint(result, weather.location);
            // ui.loading(true);
        }).catch((err) => {
            console.log(err.message);
            // ui.loading(true);
        });
}

document.getElementById('changeCityBtn').addEventListener("click", changeCity);

function changeCity() {
    const changeCityInput = document.getElementById("changeCityInput").value;
    weather.changeLocation(changeCityInput);
    getW();
}