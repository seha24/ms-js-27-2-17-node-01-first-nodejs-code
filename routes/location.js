const express = require('express');

const router = express.Router();

const locationStorage = {
  locations: [],
};

// Add this to handle the root URL
router.get('/', (req, res, next) => {
  res.setHeader('Content-type', 'text/html');
  res.send('<h1>Welcome to the Location API</h1>');
});

router.post('/add-location', (req, res, next) => {
  locationStorage.locations.push({
    //
    id: Math.random(),
    address: req.body.address,
    coords: {
      //
      lat: req.body.lat,
      lng: req.body.lng,
    },
  });

  res.json({ message: 'stored location!' });
});

router.get('/location', (req, res, next) => {});

module.exports = router;
