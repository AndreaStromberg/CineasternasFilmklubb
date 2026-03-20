const BASE_URL = "https://dsvkurs.miun.se/api"
const X_API_KEY = "qdcTq7sVnUiVUoQ7H1KhUA"

export async function hamtaBetygsattaMedia() {
  const URI = `${BASE_URL}/Contributions/my`

  try {
    const response = await fetch(URI, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": X_API_KEY,
      },
    })

    const data = await response.json()
    return data.value
  } catch (err) {
    console.error("Någonting blev fel")
  }
}
