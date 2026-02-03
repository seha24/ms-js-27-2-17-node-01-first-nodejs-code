const express = require('express');

const mongodb = require('mongodb');
const MongoClient = mongodb.MongoClient;
const ObjectId = mongodb.ObjectId; // You need this for the GET route!

// To Construct the URL using environment variables
const dbUser = process.env.DB_USER;
const dbPass = process.env.DB_PASSWORD;
const dbName = process.env.DB_NAME;

const url = `mongodb+srv://${dbUser}:${dbPass}@cluster0.1bzfu3x.mongodb.net/${dbName}?retryWrites=true&w=majority`;

const client = new MongoClient(url);

const router = express.Router();

// Handle the root URL
router.get('/', (req, res, next) => {
  res.setHeader('Content-type', 'text/html');
  res.send('<h1>Welcome to the Location API</h1>');
});

// Endpoint: /add-location
router.post('/add-location', async (req, res, next) => {
  try {
    // 1. Connect
    await client.connect();
    const db = client.db('locations');

    // 2. Insert (NO CALLBACK)
    // We "await" the result directly into a variable
    const result = await db.collection('user-locations').insertOne({
      address: req.body.address,
      coords: { lat: req.body.lat, lng: req.body.lng },
    });

    // 3. THIS WILL NOW LOG
    console.log('SUCCESS! Database returned:', result);

    // 4. Send response
    res.json({
      message: 'Stored location!',
      locId: result.insertedId,
    });
  } catch (error) {
    console.error('ERROR:', error);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// Endpoint: //location/Something
router.get('/location/:lid', async (req, res, next) => {
  const locationId = req.params.lid;

  try {
    await client.connect();
    const db = client.db('locations');

    const doc = await db.collection('user-locations').findOne({
      _id: new ObjectId(locationId),
    });

    // --- ADD THIS CHECK ---
    if (!doc) {
      return res.status(404).json({ message: 'Location not found in database!' });
    }

    res.json({
      address: doc.address,
      coordinates: doc.coords, // This is where it was crashing because doc was null
    });
  } catch (error) {
    res.status(500).json({ message: 'Invalid ID format or Server Error' });
  }
});

module.exports = router;
