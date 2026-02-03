const express = require('express');

const router = express.Router();

const locationStorage = {
  locations: [],
};

// Handle the root URL
router.get('/', (req, res, next) => {
  res.setHeader('Content-type', 'text/html');
  res.send('<h1>Welcome to the Location API</h1>');
});

router.post('/add-location', (req, res, next) => {
  const id = Math.random();

  locationStorage.locations.push({
    //
    id: id,
    address: req.body.address,
    coords: {
      //
      lat: req.body.lat,
      lng: req.body.lng,
    },
  });

  res.json({ message: 'stored location!', locId: id });
});

router.get('/location/:lid', (req, res, next) => {
  const locationId = +req.params.lid;

  const location = locationStorage.locations.find((loc) => {
    return loc.id === locationId;
  });

  console.log(location);

  if (!location) {
    return res.status(404).json({ message: 'Not Found!' });
  }

  res.json({
    address: location.address,
    coordinates: location.coords,
  });
});

module.exports = router;
