// importerar metoder från andra filer i projektet för att kunna använda dem i den här filen
import { hamtaToppRankadMedia } from "../../data/top-rated-media.js";
import {
  skapaToppLista,
  skapaLyssnareForSokruta,
  skapaMedlemsinfo,
} from "./funktioner.js";
import { hamtaAnvandarData } from "./fetch.js";

// MAIN-METOD SOM ANROPAS NÄR MAN FÖRST KOMMER TILL SIDAN
async function main() {
  // hämta användardata för den som är inloggad
  const anvandarData = await hamtaAnvandarData();

  //anropar metod för att skriva ut användarinfo i header
  skapaMedlemsinfo(anvandarData);

  // läser in lista med filmer från js-fil
  const toppRankadMedia = await hamtaToppRankadMedia().data;

  await skapaToppLista(toppRankadMedia);

  // Lägg till form event för sökfunktionen
  skapaLyssnareForSokruta();
}

// FUNKTIONSANROP OCH EVENTLISTENERS
main();
