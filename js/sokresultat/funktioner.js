// importerar funktionen skapaMindreKort för att kunna använda den. Anger sökvägen. .. betyder
//att jag backar ur denna mapp för att kunna gå in i en annan mapp

const visaAllaKnapp = document.getElementById("sokresultat-button-alla")
// skapar handtag till listan i html-filen

const sokresultatRubrik = document.getElementById("soksida-rubrik")
const sokresultatLillaLista = document.getElementById("sokresultat-lilla-lista")
const sokresultatStoraLista = document.getElementById("sokresultat-stora-lista")

export function skapaSokresultatLista(sokresultat) {
  // tömmer eventuell gamma data från listan
  sokresultatLillaLista.innerHTML = ""
  sokresultatStoraLista.innerHTML = ""
  sokresultatRubrik.innerText = `Totalt ${sokresultat.length} träffar`

  sokresultatStoraLista.style.display = "none"
  visaAllaKnapp.style.display = "block"

  if (sokresultat.length < 10) {
    // loopa igenom listan som hämtats och skapa kort för varje film så det kan visas på sidan
    sokresultat.forEach((media) => {
      sokresultatLillaLista.innerHTML += skapaSokresultatKort(media)
    })
  } else {
    sokresultat.slice(0, 10).forEach((media) => {
      sokresultatLillaLista.innerHTML += skapaSokresultatKort(media)
    })

    sokresultat.forEach((media) => {
      sokresultatStoraLista.innerHTML += skapaSokresultatKort(media)
    })
  }
}

function skapaSokresultatKort(media) {
  let posterSrc = ""
  if (media.Poster === "N/A" || media.Poster === null) {
    posterSrc = "../../bilder/default-poster.jpg"
  } else {
    posterSrc = media.Poster
  }

  return `
  <li>
    <a class="lilla kort-media kort-media-link" href="/merinfo.html?imdb_id=${media.imdbID}&titel=${media.Title}&poster=${media.Poster}">

        <div class="kort-sokresultat-info">
          <h3 class="kort-sokresultat-titel">${media.Title}</h3>
          <p class="kort-sokresultat-ar">År: ${media.Year}</p>
        </div>

        <div class="kort-sokresultat-poster">
          <img class="filmposter" src="${posterSrc}" alt="filmposter" height="962" width="641" />
        </div>

    </a>
  </li>`
}

// funktion som ser till att det går att klicka på sökknappen i sökformuläret. Exporterar så den kan användas även på andra sidor.
export function skapaLyssnareForSokruta() {
  const sokFormular = document.getElementById("sokresultat-sokformular")
  sokFormular.addEventListener("submit", async function (event) {
    event.preventDefault()

    const sokstrang = event.target.sokord.value
    window.location.href = `?sokstrang=${sokstrang}`
  })
}

export function skapaInfoRutaTomSokning() {
  const infoRuta = document.getElementById("soksida-inforuta")

  const info = document.createElement("p")
  info.setAttribute("class", "notice")
  info.innerText = "Gör en sökning för att få en lista med media."

  infoRuta.appendChild(info)
}

export function skapaClickLyssnareForVisaAllaKnapp() {
  visaAllaKnapp.addEventListener("click", function (event) {
    visaAllaKnapp.style.display = "none"
    sokresultatLillaLista.style.display = "none"
    sokresultatStoraLista.style.display = "block"
  })
}
