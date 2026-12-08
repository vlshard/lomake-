
function tallennaLomake(event) {
    event.preventDefault();

    let nimi = document.getElementById("nimi").value;
    let sahkoposti = document.getElementById("sahkoposti").value;
    let puhelinnumero = document.getElementById("puhelinnumero").value;
    let viesti = document.getElementById("viesti").value;

    let arviointi = document.querySelector("input[name='arviointi']:checked");

    let valinta = document.getElementById("valinta").value;

    document.getElementById("vastaus").textContent =
        "Hei " + nimi + "! Kiitos palautteestasi. " +
        "Sähköposti: " + sahkoposti +
        ". Puhelinnumero: " + puhelinnumero +
        ". Arviointi: " + (arviointi ? arviointi.value : "Ei valittu") +
        ". Valitsemasi vaihtoehto: " + valinta +
        ". Viestisi: " + viesti;
}

document.getElementById("lomake").addEventListener("submit", tallennaLomake);
