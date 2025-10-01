export default async function handler(req, res) {
     res.setHeader('Access-Control-Allow-Origin', '*');
     res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
     
     if (req.method === 'OPTIONS') {
       res.status(200).end();
       return;
     }
     
     const API_KEY = process.env.GOOGLE_API_KEY;
     const PLACE_ID = process.env.GOOGLE_PLACE_ID;
     
     try {
       const url = `https://maps.googleapis.com/maps/api/place/details/json?` +
         `place_id=${PLACE_ID}&fields=reviews,rating,user_ratings_total&key=${API_KEY}`;
       
       const response = await fetch(url);
       const data = await response.json();
       
       res.setHeader('Cache-Control', 's-maxage=3600');
       res.status(200).json(data);
     } catch (error) {
       res.status(500).json({ error: 'Failed to fetch reviews' });
     }
   }
