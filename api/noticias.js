import axios from "axios";

let cache = null;
let lastFetch = 0;

/* FORZANDO CAMBIOS */

export default async function handler(req, res) {
    const now = Date.now();
  
    // 1. Cache (Ten en cuenta que en Vercel esto es temporal por ser Serverless)
    if (cache && (now - lastFetch < 60 * 60 * 1000)) {
        return res.status(200).json(cache);
    }

    try {
        const response = await axios.get("https://newsapi.org/v2/top-headlines", {
            params: {
                category: "technology",
                country: "us",
                apiKey: process.env.NEWS_API_KEY
            },
            // 2. Timeout para evitar que la función se quede colgada
            timeout: 5000 
        });

        // Verificamos si response.data.articles existe antes de hacer el .map
        if (!response.data || !response.data.articles) {
            throw new Error("No se encontraron artículos en la respuesta");
        }

        const noticias = response.data.articles.map(n => ({       
            titulos: n.title || "Sin título",
            enlace: n.url || "#",
            imagen: n.urlToImage || "",
            fuente: n.source ? n.source.name : "Fuente desconocida",
            // 3. OJO: Cambié 'publishedAT' por 'publishedAt' (la 't' final es minúscula en la API)
            fecha: n.publishedAt
        }));

        cache = noticias;
        lastFetch = now;
        
        res.status(200).json(noticias);
    } catch (error) { 
        console.error("Error detallado:", error.response ? error.response.data : error.message);
        
        // Enviamos el mensaje de error real para que lo veas en el navegador
        res.status(500).json({ 
            error: "Error al obtener noticias",
            debug: error.message 
        });
    }
}