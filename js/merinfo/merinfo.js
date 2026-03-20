"use strict"

import {
  skapaStartLage,
  visaDetaljeradInformation,
  skapaSubmitLyssnareForForm,
  skapaClickLyssnareForVisaFormKnapp,
  skapaLyssnareForSokruta,
} from "./funktioner.js"
import { hamtaAnvandarData } from "../huvudsida/fetch.js"
import { skapaMedlemsinfo } from "../huvudsida/funktioner.js"

//mainmetod som anropas direkt när sidan öppnas.
async function main() {
  // hämta användardata för den som är inloggad
  const anvandarData = await hamtaAnvandarData()
  skapaMedlemsinfo(anvandarData)

  // Lägg till form event för sökfunktionen
  skapaStartLage()
  skapaLyssnareForSokruta()

  await visaDetaljeradInformation()
  skapaSubmitLyssnareForForm()
  skapaClickLyssnareForVisaFormKnapp()
}

// FUNKTIONSANROP OCH EVENTLISTENERS
main()
