/* import axios from "axios";

let cache = null;

let lastFetch = 0;

export default async function handler(req, res) {
    const now = Date.now();

    // ! Cache 1 hora 

    if (cache && (now - lastFetch < 60 * 60 * 1000)) {
        return res.status(200).json(cache);
    }

    try {
        const response = await axios.get("https://newsapi.org/v2/top-headlines", {
            params: {
                category: "technology",
                country: "us",
                apiKey: process.env.NEWS_API_KEY
            }
        });
        const noticias = response.data.articles.map(n => ({       
            titulos: n.title,
            enlace: n.url,
            imagen: n.urlToImage,
            fuente: n.source.name,
            fecha: n.publishedAT
        }));

        cache = noticias;
        lastFetch = now;
        res.status(200).json(noticias);
    } catch (error) { 
        console.error(error);
        res.status(500).json({ error: "Error al obtener noticias"});
    }
}
    */
export default function handler(req, res) {
  res.status(200).json({ mensaje: "¡La API funciona!" });
}