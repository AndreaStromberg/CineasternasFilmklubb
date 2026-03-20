"use strict"

import { sokEfterTitel, hamtaAllaTitlar } from "./fetch.js"
import {
  skapaSokresultatLista,
  skapaLyssnareForSokruta,
  skapaInfoRutaTomSokning,
  skapaClickLyssnareForVisaAllaKnapp,
} from "./funktioner.js"
import { hamtaAnvandarData } from "../huvudsida/fetch.js"
import { skapaMedlemsinfo } from "../huvudsida/funktioner.js"

//mainmetod som anropas direkt när sidan öppnas.
async function main() {
  // hämta användardata för den som är inloggad
  const anvandarData = await hamtaAnvandarData()
  skapaMedlemsinfo(anvandarData)

  // Lägg till form event för sökfunktionen
  skapaLyssnareForSokruta()

  const sokresultatObjekt = await sokEfterTitel()
  let allaSokresultat = []

  if (sokresultatObjekt === null) {
    skapaInfoRutaTomSokning()
    return
  } else {
    allaSokresultat = await hamtaAllaTitlar(sokresultatObjekt.totalResults)
  }

  skapaClickLyssnareForVisaAllaKnapp()

  // skapa en lista med alla sökresultat
  skapaSokresultatLista(allaSokresultat)
}

//FUNKTIONSANROP OCH EVENTLISTENERS
main()
