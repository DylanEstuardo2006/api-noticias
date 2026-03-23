import axios from "axios";

let cache = null;

let lastFetch = 0;

export default async function handler(req,res) {
    const now = Date.now();

    // * Cache 1 hora 

    if(cache && (now - lastFetch < 60 * 60 * 1000)) { 
        return res.status(200).json(cache);
    }

    try { 
        const response = await axios.get("https://newsapi.org/v2/top-headlines", { 
            params: { 
                category: "technology",
                country: "us",
                apiKey: 
            }
        })
    }
}