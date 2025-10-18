const fahrenheit = Number(prompt("Zadejte stupně Fahrenheita"));
document.body.innerHTML += fahrenheit + "°F" + " je " + (5 * (fahrenheit - 32)) / 9 + "°C";