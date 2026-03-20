const BASE_URL = "http://www.omdbapi.com/?apikey="
const OMDB_API_KEY = "80ae649e"

export async function sokEfterTitel() {
  const queryString = window.location.search
  const urlParams = new URLSearchParams(queryString)
  const sokstrang = urlParams.get("sokstrang")

  if (sokstrang === null || sokstrang === "") {
    return null
  }

  const URI = `${BASE_URL}${OMDB_API_KEY}&s=${sokstrang}`

  try {
    const response = await fetch(URI)

    const sokResultat = await response.json()
    console.log("--> sokResultat", sokResultat)
    return sokResultat
  } catch (err) {
    console.error("Någonting blev fel")
  }
}

export async function hamtaAllaTitlar(antalTraffar) {
  const queryString = window.location.search
  const urlParams = new URLSearchParams(queryString)
  const sokstrang = urlParams.get("sokstrang")

  if (sokstrang === null || sokstrang === "") {
    return null
  }

  let allaTraffar = []

  const varvILoopen = Math.min(5, Math.floor(antalTraffar / 10))

  for (let varv = 0; varv < varvILoopen; varv++) {
    const URI = `${BASE_URL}${OMDB_API_KEY}&s=${sokstrang}&page=${varv + 1}`
    console.log("--> URI", URI)

    try {
      const response = await fetch(URI)

      const sokResultat = await response.json()
      allaTraffar = [...allaTraffar, ...sokResultat.Search]
      console.log("--> allaTraffar", allaTraffar)
    } catch (err) {
      console.error("Någonting blev fel")
    }
  }

  return allaTraffar
}
