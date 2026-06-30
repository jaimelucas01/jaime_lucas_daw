const ciudad = document.getElementById("ciudad");
const boton = document.getElementById("btnClima");
const estado = document.getElementById("estado");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function () {

    let nombreCiudad = ciudad.value.trim();

    if (nombreCiudad == "") {

        estado.textContent = "Ingrese una ciudad.";

        resultado.innerHTML = "";

        return;

    }

    estado.textContent = "Consultando...";

    resultado.innerHTML = "";

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${nombreCiudad}&count=1`)

        .then(function (respuesta) {

            if (!respuesta.ok) {

                throw new Error("Error al consultar la ciudad.");

            }

            return respuesta.json();

        })

        .then(function (datosCiudad) {

            if (!datosCiudad.results || datosCiudad.results.length === 0) {

                estado.textContent = "Ciudad no encontrada.";

                return;

            }

            let latitud = datosCiudad.results[0].latitude;

            let longitud = datosCiudad.results[0].longitude;

            let nombre = datosCiudad.results[0].name;

            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitud}&longitude=${longitud}&current_weather=true`)

                .then(function (respuesta) {

                    if (!respuesta.ok) {

                        throw new Error("Error al consultar el clima.");

                    }

                    return respuesta.json();

                })

                .then(function (datosClima) {

                    estado.textContent = "Consulta realizada.";

                    resultado.innerHTML = `

                        <h3>${nombre}</h3>

                        <p><strong>Temperatura:</strong> ${datosClima.current_weather.temperature} °C</p>

                        <p><strong>Velocidad del viento:</strong> ${datosClima.current_weather.windspeed} km/h</p>

                        <p><strong>Código del clima:</strong> ${datosClima.current_weather.weathercode}</p>

                    `;

                })

                .catch(function (error) {

                    estado.textContent = error.message;

                });

        })

        .catch(function (error) {

            estado.textContent = error.message;

        });

});