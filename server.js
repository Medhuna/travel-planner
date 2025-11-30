const express = require('express');
   const cors = require('cors');
   const app = express();
   const port = 3000;

   // Middleware
   app.use(cors());
   app.use(express.json());
   app.use(express.static('public')); // Serve static files from 'public' directory

   // Redirect root to plantrip.html
   app.get('/', (req, res) => {
       res.redirect('/plantrip.html');
   });

   // Sample data store
   const placesData = [
    // Paris
    {
        name: "Eiffel Tower", city: "Paris", mood: "culture", type: "Landmark",
        description: "Iconic Parisian landmark with stunning views.",
        lat: 48.8584, lon: 2.2945, image: "https://via.placeholder.com/200?text=Eiffel+Tower"
    },
    {
        name: "Louvre Museum", city: "Paris", mood: "culture", type: "Museum",
        description: "World-famous art museum housing the Mona Lisa.",
        lat: 48.8606, lon: 2.3376, image: "https://via.placeholder.com/200?text=Louvre"
    },
    {
        name: "Seine River Cruise", city: "Paris", mood: "relaxation", type: "Activity",
        description: "Relaxing boat tour along the Seine River.",
        lat: 48.8566, lon: 2.3522, image: "https://via.placeholder.com/200?text=Seine+Cruise"
    },
    {
        name: "Montmartre Hike", city: "Paris", mood: "adventure", type: "Activity",
        description: "Explore the historic Montmartre district.",
        lat: 48.8867, lon: 2.3431, image: "https://via.placeholder.com/200?text=Montmartre"
    },
    {
        name: "Le Marais Food Tour", city: "Paris", mood: "food", type: "Food",
        description: "Taste authentic French cuisine in Le Marais.",
        lat: 48.8575, lon: 2.3588, image: "https://via.placeholder.com/200?text=Le+Marais"
    },
    {
        name: "Notre-Dame Cathedral", city: "Paris", mood: "culture", type: "Cathedral",
        description: "Historic Gothic cathedral in Paris.",
        lat: 48.8530, lon: 2.3499, image: "https://via.placeholder.com/200?text=Notre-Dame"
    },

    // New York
    {
        name: "Central Park", city: "New York", mood: "relaxation", type: "Park",
        description: "Iconic urban park for relaxation and recreation.",
        lat: 40.7829, lon: -73.9654, image: "https://via.placeholder.com/200?text=Central+Park"
    },
    {
        name: "Statue of Liberty", city: "New York", mood: "culture", type: "Landmark",
        description: "Symbol of freedom and democracy.",
        lat: 40.6892, lon: -74.0445, image: "https://via.placeholder.com/200?text=Statue+of+Liberty"
    },
    {
        name: "Brooklyn Bridge Walk", city: "New York", mood: "adventure", type: "Activity",
        description: "Scenic walk across the historic Brooklyn Bridge.",
        lat: 40.7061, lon: -73.9969, image: "https://via.placeholder.com/200?text=Brooklyn+Bridge"
    },
    {
        name: "Metropolitan Museum", city: "New York", mood: "culture", type: "Museum",
        description: "World-class art museum in NYC.",
        lat: 40.7794, lon: -73.9632, image: "https://via.placeholder.com/200?text=Met+Museum"
    },
    {
        name: "Chelsea Market", city: "New York", mood: "food", type: "Food",
        description: "Vibrant food hall with diverse cuisines.",
        lat: 40.7420, lon: -74.0048, image: "https://via.placeholder.com/200?text=Chelsea+Market"
    },

    // London
    {
        name: "London Eye", city: "London", mood: "relaxation", type: "Landmark",
        description: "Giant observation wheel offering panoramic city views.",
        lat: 51.5033, lon: -0.1195, image: "https://via.placeholder.com/200?text=London+Eye"
    },
    {
        name: "British Museum", city: "London", mood: "culture", type: "Museum",
        description: "One of the world’s greatest collections of human history.",
        lat: 51.5194, lon: -0.1269, image: "https://via.placeholder.com/200?text=British+Museum"
    },
    {
        name: "Hyde Park", city: "London", mood: "relaxation", type: "Park",
        description: "Vast royal park ideal for walking and boating.",
        lat: 51.5073, lon: -0.1657, image: "https://via.placeholder.com/200?text=Hyde+Park"
    },

    // Tokyo
    {
        name: "Shinjuku Gyoen", city: "Tokyo", mood: "relaxation", type: "Park",
        description: "Beautiful blend of Japanese and French garden styles.",
        lat: 35.6852, lon: 139.7100, image: "https://via.placeholder.com/200?text=Shinjuku+Gyoen"
    },
    {
        name: "Senso-ji Temple", city: "Tokyo", mood: "culture", type: "Temple",
        description: "Tokyo’s oldest and most visited temple.",
        lat: 35.7148, lon: 139.7967, image: "https://via.placeholder.com/200?text=Senso-ji"
    },
    {
        name: "Shibuya Crossing", city: "Tokyo", mood: "adventure", type: "Activity",
        description: "World-famous scramble crossing in Shibuya.",
        lat: 35.6595, lon: 139.7005, image: "https://via.placeholder.com/200?text=Shibuya"
    },

    // Dubai
    {
        name: "Burj Khalifa", city: "Dubai", mood: "culture", type: "Landmark",
        description: "Tallest building in the world with viewing decks.",
        lat: 25.1972, lon: 55.2744, image: "https://via.placeholder.com/200?text=Burj+Khalifa"
    },
    {
        name: "Dubai Marina Walk", city: "Dubai", mood: "relaxation", type: "Activity",
        description: "Scenic walkway with restaurants and waterfront views.",
        lat: 25.0800, lon: 55.1400, image: "https://via.placeholder.com/200?text=Marina+Walk"
    },
    {
        name: "Desert Safari", city: "Dubai", mood: "adventure", type: "Activity",
        description: "Thrilling dune bashing and sunset desert views.",
        lat: 25.276987, lon: 55.296249, image: "https://via.placeholder.com/200?text=Desert+Safari"
    },

    // Rome
    {
        name: "Colosseum", city: "Rome", mood: "culture", type: "Landmark",
        description: "Ancient Roman amphitheater and iconic symbol of Rome.",
        lat: 41.8902, lon: 12.4922, image: "https://via.placeholder.com/200?text=Colosseum"
    },
    {
        name: "Trevi Fountain", city: "Rome", mood: "relaxation", type: "Landmark",
        description: "Famous Baroque fountain where visitors toss coins.",
        lat: 41.9009, lon: 12.4833, image: "https://via.placeholder.com/200?text=Trevi+Fountain"
    },
    {
        name: "Vatican Museums", city: "Rome", mood: "culture", type: "Museum",
        description: "Historic museums housing masterpieces like Sistine Chapel.",
        lat: 41.9065, lon: 12.4536, image: "https://via.placeholder.com/200?text=Vatican"
    },

    // Sydney
    {
        name: "Sydney Opera House", city: "Sydney", mood: "culture", type: "Landmark",
        description: "Architectural masterpiece and iconic performing arts venue.",
        lat: -33.8568, lon: 151.2153, image: "https://via.placeholder.com/200?text=Opera+House"
    },
    {
        name: "Bondi Beach", city: "Sydney", mood: "relaxation", type: "Beach",
        description: "Popular sandy beach known for surfing.",
        lat: -33.8908, lon: 151.2743, image: "https://via.placeholder.com/200?text=Bondi+Beach"
    },
    {
        name: "Sydney Harbour Bridge Climb", city: "Sydney", mood: "adventure", type: "Activity",
        description: "Climb the bridge for stunning skyline views.",
        lat: -33.8523, lon: 151.2108, image: "https://via.placeholder.com/200?text=Harbour+Climb"
    },

    // Singapore
    {
        name: "Marina Bay Sands", city: "Singapore", mood: "culture", type: "Landmark",
        description: "Famous hotel with rooftop infinity pool.",
        lat: 1.2834, lon: 103.8607, image: "https://via.placeholder.com/200?text=MBS"
    },
    {
        name: "Gardens by the Bay", city: "Singapore", mood: "relaxation", type: "Park",
        description: "Nature park known for futuristic Supertrees.",
        lat: 1.2816, lon: 103.8636, image: "https://via.placeholder.com/200?text=Gardens+Bay"
    },
    {
        name: "Sentosa Adventure Cove", city: "Singapore", mood: "adventure", type: "Activity",
        description: "Water park with slides and snorkeling lagoon.",
        lat: 1.2494, lon: 103.8303, image: "https://via.placeholder.com/200?text=Adventure+Cove"
    },

    // Los Angeles
    {
        name: "Hollywood Sign Hike", city: "Los Angeles", mood: "adventure", type: "Activity",
        description: "Hike to viewpoints overlooking the famous sign.",
        lat: 34.1341, lon: -118.3215, image: "https://via.placeholder.com/200?text=Hollywood+Hike"
    },
    {
        name: "Santa Monica Pier", city: "Los Angeles", mood: "relaxation", type: "Activity",
        description: "Classic pier with rides, food, and ocean views.",
        lat: 34.0086, lon: -118.4973, image: "https://via.placeholder.com/200?text=Santa+Monica"
    },
    {
        name: "Getty Center", city: "Los Angeles", mood: "culture", type: "Museum",
        description: "Renowned art museum with beautiful gardens.",
        lat: 34.0780, lon: -118.4741, image: "https://via.placeholder.com/200?text=Getty+Center"
    },

    // Bangkok
    {
        name: "Grand Palace", city: "Bangkok", mood: "culture", type: "Landmark",
        description: "Former royal residence with stunning architecture.",
        lat: 13.7500, lon: 100.4913, image: "https://via.placeholder.com/200?text=Grand+Palace"
    },
    {
        name: "Chatuchak Market", city: "Bangkok", mood: "adventure", type: "Market",
        description: "Massive weekend market with thousands of stalls.",
        lat: 13.7995, lon: 100.5504, image: "https://via.placeholder.com/200?text=Chatuchak"
    },
    {
        name: "Lumphini Park", city: "Bangkok", mood: "relaxation", type: "Park",
        description: "Peaceful green space in the heart of the city.",
        lat: 13.7300, lon: 100.5410, image: "https://via.placeholder.com/200?text=Lumphini"
    },

    // Barcelona
    {
        name: "Sagrada Familia", city: "Barcelona", mood: "culture", type: "Landmark",
        description: "Gaudí’s unfinished basilica and city icon.",
        lat: 41.4036, lon: 2.1744, image: "https://via.placeholder.com/200?text=Sagrada"
    },
    {
        name: "Park Güell", city: "Barcelona", mood: "relaxation", type: "Park",
        description: "Colorful park with mosaics and city views.",
        lat: 41.4145, lon: 2.1527, image: "https://via.placeholder.com/200?text=Park+Guell"
    },
    {
        name: "La Rambla Street Walk", city: "Barcelona", mood: "adventure", type: "Activity",
        description: "Famous boulevard filled with shops and cafes.",
        lat: 41.3809, lon: 2.1730, image: "https://via.placeholder.com/200?text=La+Rambla"
    },

    // Istanbul
    {
        name: "Hagia Sophia", city: "Istanbul", mood: "culture", type: "Landmark",
        description: "Historic architectural marvel in Istanbul.",
        lat: 41.0086, lon: 28.9802, image: "https://via.placeholder.com/200?text=Hagia+Sophia"
    },
    {
        name: "Grand Bazaar", city: "Istanbul", mood: "adventure", type: "Market",
        description: "Huge indoor marketplace with thousands of shops.",
        lat: 41.0107, lon: 28.9680, image: "https://via.placeholder.com/200?text=Grand+Bazaar"
    },
    {
        name: "Bosphorus Cruise", city: "Istanbul", mood: "relaxation", type: "Activity",
        description: "Scenic cruise between Europe and Asia.",
        lat: 41.0410, lon: 29.0010, image: "https://via.placeholder.com/200?text=Bosphorus"
    }
];


   // API endpoint to extract places
   app.post('/api/extract-places', (req, res) => {
       const { query, mood, limit = 5, sameArea = true } = req.body;

       if (!query || !mood) {
           return res.status(400).json({ error: 'Query and mood are required' });
       }

       // Normalize query to handle case sensitivity
       const normalizedQuery = query.toLowerCase().trim();

       // Filter places by city and mood
       let filteredPlaces = placesData.filter(place =>
           place.city.toLowerCase() === normalizedQuery &&
           place.mood.toLowerCase() === mood.toLowerCase()
       );

       // If fewer than limit places, supplement with other moods in the same city
       if (filteredPlaces.length < limit && sameArea) {
           const additionalPlaces = placesData
               .filter(place => 
                   place.city.toLowerCase() === normalizedQuery && 
                   place.mood.toLowerCase() !== mood.toLowerCase()
               )
               .slice(0, limit - filteredPlaces.length);
           filteredPlaces = [...filteredPlaces, ...additionalPlaces];
       }

       // Validate and filter out invalid places
       const validPlaces = filteredPlaces
           .filter(place => place.lat && place.lon && place.image)
           .slice(0, limit);

       if (validPlaces.length === 0) {
           return res.status(404).json({ places: [], message: `No places found for ${query} with mood ${mood}` });
       }

       res.json({ places: validPlaces });
   });

   // Basic route to check server status
   app.get('/health', (req, res) => {
       res.json({ status: 'Server is running' });
   });

   app.listen(port, () => {
       console.log(`Server running at http://localhost:${port}`);
   });