import {
  hamtaDetaljeradInformation,
  recenseraMedia,
  revideraMedia,
  sattaBetygPaMedia,
} from "./fetch.js"

const sectionInteRecenserad = document.getElementById("merinfo-inte-recenserad")
const sectionHarRecension = document.getElementById("merinfo-recension-finns")

const notisRedanBetyg = document.getElementById("inforuta-redan-betyg")
const notisIngenVald = document.getElementById("inforuta-ingen-vald")

const betygsFormular = document.getElementById("merinfo-pub-formular")
const betygsKnappar = document.querySelectorAll(
  "#merinfo-pub-button-group > button"
)

const betygsFormularRevidering = document.getElementById("merinfo-rev-formular")
const betygsKnapparRevidering = document.querySelectorAll(
  "#merinfo-rev-button-group > button"
)

const publiceraKnapp = document.getElementById("merinfo-button-pub")
const revideraKnapp = document.getElementById("merinfo-button-rev")

const uppdateraBetygsKnapp = document.getElementById(
  "merinfo-button-revidera-betyg"
)

export function skapaStartLage() {
  sectionInteRecenserad.style.display = "none"
  sectionHarRecension.style.display = "none"

  notisIngenVald.style.display = "none"
  notisRedanBetyg.style.display = "none"
  betygsFormular.style.display = "none"
  betygsFormularRevidering.style.display = "none"

  publiceraKnapp.style.display = "none"
  revideraKnapp.style.display = "none"
}

export async function visaDetaljeradInformation() {
  const queryString = window.location.search
  const urlParams = new URLSearchParams(queryString)
  const imdbId = urlParams.get("imdb_id")

  // 1. Ingen film är vald - imdb_id === null
  if (imdbId === null) {
    // Visa information om att det inte går att hitta någon information om filmen
    notisIngenVald.style.display = "block"
    return
  }

  const info = await hamtaDetaljeradInformation(imdbId)

  // 2. Filmen finns inte i CMDb - info.status === 404 && info.title === null
  if (info.status === 404) {
    // Hämtar från query-parametrar
    const titel = urlParams.get("titel")
    const poster = urlParams.get("poster")
    // Lägger till attribut till objektet
    info.title = titel
    info.poster_path = poster
    skapaFilmInteRecenserad(info)
  }
  // 3. Filmen finns - visa information om filmen
  else {
    skapaFilmArRecenserad(info)
  }
}

// Visa när filmen inte finns i CMDb
function skapaFilmInteRecenserad(info) {
  skapaStartLage()
  betygsFormular.style.display = "block"
  publiceraKnapp.style.display = "block"

  sectionInteRecenserad.style.display = "block"
  sectionInteRecenserad.innerHTML = `
    <article id="inforuta-inte-recenserad">
      <p class="notice">
        Filmen är inte recenserad i Cineasternas filmklubb
      </p>
    </article>

    <article id="merinfo-info-inte-recenserad">
      <h2 class="titel" id="merinfo-titel">${info.title}</h2>

      <img
        class="filmposter"
        src="${info.poster_path}"
        alt=""
        height="962"
        width="641"
      />
    </article>`
}

function skapaFilmArRecenserad(info) {
  skapaStartLage()

  const betyg = info.cmdb_score.toFixed(1)
  const skadespelareHtmlLista = hamtaSkadespelare(info.cast)
  const genreLista = skapaGenreLista(info.genres)
  const recensionsLista = skapaRecensionsLista(info.reviews)
  let mediaInformation

  if (info.media_type === "TVSeries") {
    mediaInformation = skapaInformationOmTVSerie(info)
  } else {
    mediaInformation = skapaInformationOmFilm(info)
  }

  if (info.contribution === null) {
    betygsFormular.style.display = "block"
    notisRedanBetyg.style.display = "none"
    publiceraKnapp.style.display = "block"
  } else {
    betygsFormular.style.display = "none"
    notisRedanBetyg.style.display = "block"
    revideraKnapp.style.display = "block"
  }

  sectionHarRecension.style.display = "block"
  sectionHarRecension.innerHTML = `
      <article id="merinfo-ovre-halva">
        <h2 class="titel" id="merinfo-titel">${info.title}</h2>

        <p class="tagline" id="merinfo-tagline">${info.tagline}</p>
        <p class="betyg" id="merinfo-betyg">Betyg ${betyg}</p>
        <h3 class="handling" id="merinfo-handling">Handling</h3>
        <p>${info.overview}</p>
      </article>

      <article id="merinfo-mellan-halva">
        <article id="merinfo-skadespelarlista">
          <h3>Skådespelare</h3>
          <ul>${skadespelareHtmlLista}</ul>
        </article>

        <aside id="merinfo-bild">
          <div id="merinfo-mediainformation">${mediaInformation}</div>

          <img
            class="filmposter"
            src="https://image.tmdb.org/t/p/original${info.poster_path}"
            alt=""
            height="962"
            width="641"
          />
        </aside>
      </article>

      <section id="merinfo-nedre-halva">
        <article id="merinfo-genrer">
          <h3>Genrer</h3>
          <ul>${genreLista}</ul>
        </article>

        <aside id="merinfo-recensioner">
          <h3>Recensioner</h3>
          <ul>${recensionsLista}</ul>
        </aside>
      </section>`
}

function hamtaSkadespelare(skadespelare) {
  let skadespelareHtmlLista = ""

  skadespelare.forEach((element, index) => {
    if (index < skadespelare.length && index < 10) {
      skadespelareHtmlLista += `<li>${element.name}</li>`
    }
  })

  return skadespelareHtmlLista
}

function skapaGenreLista(genres) {
  let genreHtmlLista = ""

  genres.forEach((genre) => (genreHtmlLista += `<li>${genre.name}</li>`))

  return genreHtmlLista
}

function skapaRecensionsLista(recensioner) {
  let recensionsLista = ""

  recensioner.forEach(
    (recension) =>
      (recensionsLista += `
    <li>
      <div>
        <h4>${recension.title}</h4>
        <p>${recension.content}</p>
        <p>Betyg: ${recension.cmdb_score}</p>
        <div class="recension-datum-username"><p>${recension.reviewed_at}</p><p>${recension.username}</p></div>
      </div>
    </li>`)
  )

  return recensionsLista
}

function skapaInformationOmTVSerie(info) {
  return `<div class="media-datum-avsnitt">
            <p>Säsonger: ${info.number_of_seasons}</p>
            <p>Avsnitt: ${info.number_of_episodes}</p>
          </div>
          `
}

function skapaInformationOmFilm(info) {
  return `<p>Premiär ${info.release_date}</p>`
}

function hanteraPublicering(event) {
  event.preventDefault(event)

  const queryString = window.location.search
  const urlParams = new URLSearchParams(queryString)
  const imdbId = urlParams.get("imdb_id")

  const titel = document.getElementById("pub-titel")
  const recension = document.getElementById("pub-recension")
  const betyg = Number(hamtaBetygRec().innerText)
  const varningsMeddelande = document.getElementById("pub-varnings-meddelande")

  if (titel.value !== "" && recension.value === "") {
    recension.classList.add("danger")
    varningsMeddelande.style.visibility = "visible"
    return
  }

  if (titel.value === "" && recension.value !== "") {
    titel.classList.add("danger")
    varningsMeddelande.style.visibility = "visible"
    return
  }

  // Om titel och recension är ifyllda - skicka recension
  if (titel.value !== "" && recension.value !== "") {
    const data = {
      imdb_id: imdbId,
      cmdb_score: betyg,
      title: titel.value,
      content: recension.value,
    }

    // Anropa CMDB-API för att recensera filmen
    recenseraMedia(data)
  }

  // Annars skicka bara betygsättning
  else {
    titel.classList.remove("danger")
    recension.classList.remove("danger")

    // Anropa CMDB-API för att bara betygsätta filmen
    sattaBetygPaMedia(imdbId, betyg)
  }

  titel.value = ""
  recension.value = ""

  aterstallPubliceringsFormularet()
}

// hanteraRevidering
function hanteraRevidering(event) {
  event.preventDefault(event)

  const queryString = window.location.search
  const urlParams = new URLSearchParams(queryString)
  const imdbId = urlParams.get("imdb_id")

  const titel = document.getElementById("rev-titel")
  const recension = document.getElementById("rev-recension")
  const betyg = Number(hamtaBetygRev().innerText)
  const varningsMeddelande = document.getElementById("rev-varnings-meddelande")

  if (titel.value !== "" && recension.value === "") {
    recension.classList.add("danger")
    varningsMeddelande.style.visibility = "visible"
    return
  }

  if (titel.value === "" && recension.value !== "") {
    titel.classList.add("danger")
    varningsMeddelande.style.visibility = "visible"
    return
  }

  let data = {}

  // Om titel och recension är ifyllda - skicka recension
  if (titel.value !== "" && recension.value !== "") {
    data = {
      cmdbScore: betyg,
      title: titel.value,
      content: recension.value,
    }

    // Anropa CMDB-API för att recensera filmen
    revideraMedia(imdbId, data)
  }

  // Annars skicka bara betygsättning
  else {
    titel.classList.remove("danger")
    recension.classList.remove("danger")

    data = {
      cmdbScore: betyg,
    }

    // Anropa CMDB-API för att bara betygsätta filmen
    revideraMedia(imdbId, data)
  }

  titel.value = ""
  recension.value = ""
  aterstallRevideringsFormularet()
}

export function skapaSubmitLyssnareForForm() {
  betygsKnappar.forEach((knapp) => {
    knapp.addEventListener("click", (event) => hanteraKlickaPaBetygRec(event))
  })

  betygsFormular.addEventListener("submit", function (event) {
    hanteraPublicering(event)
  })

  betygsKnapparRevidering.forEach((knapp) => {
    knapp.addEventListener("click", (event) => hanteraKlickaPaBetygRev(event))
  })

  betygsFormularRevidering.addEventListener("submit", function (event) {
    hanteraRevidering(event)
  })
}

export function skapaClickLyssnareForVisaFormKnapp() {
  uppdateraBetygsKnapp.addEventListener("click", function (event) {
    notisRedanBetyg.style.display = "none"
    betygsFormularRevidering.style.display = "block"
  })
}

function hanteraKlickaPaBetygRec(e) {
  betygsKnappar.forEach((knapp) => {
    if (knapp.classList.contains("active")) {
      knapp.classList.remove("active")
    } else {
      if (knapp === e.target) {
        knapp.classList.add("active")
      }
    }
  })

  let arNagonBetygsKnappAktiv = false

  betygsKnappar.forEach((knapp) => {
    if (knapp.classList.contains("active")) {
      arNagonBetygsKnappAktiv = true
    }
  })
  arNagonBetygsKnappAktiv
    ? publiceraKnapp.removeAttribute("disabled")
    : publiceraKnapp.setAttribute("disabled", "true")
}

function hanteraKlickaPaBetygRev(e) {
  betygsKnapparRevidering.forEach((knapp) => {
    if (knapp.classList.contains("active")) {
      knapp.classList.remove("active")
    } else {
      if (knapp === e.target) {
        knapp.classList.add("active")
      }
    }
  })

  let arNagonBetygsKnappAktiv = false

  betygsKnapparRevidering.forEach((knapp) => {
    if (knapp.classList.contains("active")) {
      arNagonBetygsKnappAktiv = true
    }
  })

  arNagonBetygsKnappAktiv
    ? revideraKnapp.removeAttribute("disabled")
    : revideraKnapp.setAttribute("disabled", "true")
}

function hamtaBetygRec() {
  let betygsKnapp = null

  betygsKnappar.forEach((knapp) => {
    if (knapp.classList.contains("active")) {
      betygsKnapp = knapp
    }
  })

  return betygsKnapp
}

function hamtaBetygRev() {
  let betygsKnapp = null

  betygsKnapparRevidering.forEach((knapp) => {
    if (knapp.classList.contains("active")) {
      betygsKnapp = knapp
    }
  })

  return betygsKnapp
}

function aterstallPubliceringsFormularet() {
  betygsKnappar.forEach((knapp) => knapp.classList.remove("active"))

  const varningsMeddelande = document.getElementById(
    "varnings-meddelande-recension"
  )
  varningsMeddelande.style.visibility = "hidden"

  publiceraKnapp.setAttribute("disabled", "true")
}

function aterstallRevideringsFormularet() {
  betygsKnapparRevidering.forEach((knapp) => knapp.classList.remove("active"))

  const varningsMeddelande = document.getElementById(
    "varnings-meddelande-revidering"
  )
  varningsMeddelande.style.visibility = "hidden"

  revideraKnapp.setAttribute("disabled", "true")
}

// funktion som ser till att det går att klicka på sökknappen i sökformuläret. Exporterar så den kan användas även på andra sidor.
export function skapaLyssnareForSokruta() {
  const sokFormular = document.getElementById("merinfo-sokformular")
  sokFormular.addEventListener("submit", async function (event) {
    event.preventDefault()

    const sokstrang = event.target.sokord.value
    window.location.href = `/sokresultat.html?sokstrang=${sokstrang}`
  })
}
