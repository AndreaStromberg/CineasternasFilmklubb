// Use strict innebär att koden läses mer exakt och man får hjälp att skriva bättre kod, t.ex. dyker errors upp om man råkar använda en variabel utan att deklarera den.
"use strict";

// importerar metoder från andra filer så de kan användas i denna fil
import { hamtaBetygsattaMedia } from "./fetch.js";
import {
  skapaListelement,
  skapaFilterelement,
  hamtaFylligLista,
  hamtaUnikaGenrer,
  sattaBetyg,
  skapaAnvandarInformation,
} from "./funktioner.js";
import { hamtaAnvandarData } from "../huvudsida/fetch.js";
import { skapaMedlemsinfo } from "../huvudsida/funktioner.js";

//mainmetod som anropas direkt när sidan öppnas.
async function main() {
  // hämta användardata för den som är inloggad
  const anvandarData = await hamtaAnvandarData();

  // anropar metod för att skriva ut medlemsinfo i header
  skapaMedlemsinfo(anvandarData);

  // anropar metod för att visa profilbild (avatar) och namn på medlemssidan
  skapaAnvandarInformation(anvandarData);

  //läser in lista med filmer från json-fil, filmer som användaren har betygsatt
  const allaHamtadeMedia = await hamtaBetygsattaMedia();

  //anropar metod för att skapa en lista av filmer användaren betygsatt, med mer detaljerad information
  const fylligLista = await hamtaFylligLista(allaHamtadeMedia);

  //anropar funktion för att skapa listelement för varje film som hämtas
  skapaListelement(fylligLista);

  //anropar metod för att räkna ut och skriva ut medelbetyg och antal filmer respektive serier i poppebild, tevebild och filmkamerabild
  sattaBetyg(fylligLista);

  //anropar metod för att skapar filterelement för alla genrekategorier som finns representerade i filmlistan
  skapaFilterelement(fylligLista);
}

//FUNKTIONSANROP OCH EVENTLISTENERS
main();
