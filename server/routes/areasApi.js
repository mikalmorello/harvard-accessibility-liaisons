// Import dependencies
const express = require("express"),
  router = express.Router(),
  areasController = require("../controllers/areasController"),
  AreaService = areasController.AreaService,
  multer = require("multer"),
  upload = multer();

// Set Headers
router.use((req, res, next) => {
  res.set({
    // allow any domain, allow REST methods we've implemented
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Access-Control-Allow-Headers",
    // Set content-type for all api requests
    "Content-type": "application/json",
  });
  // if this is a preflight, we're done and can send the response with our headers
  if (req.method == "OPTIONS") {
    return res.status(200).end();
  }
  next();
});

// LIST Areas
router.get("/", (req, res, next) => {
  AreaService.list().then((areas) => {
    res.status(200);
    res.send(JSON.stringify(areas));
  });
});

// FIND Area
router.get("/:area", (req, res, next) => {
  let areaPath = req.params.area;

  // Get area data from the database, return as json
  AreaService.read(areaPath)
    .then((area) => {
      res.status(200);
      res.send(JSON.stringify(area));
    })
    .catch((err) => {
      res.status(404);
      res.end();
    });
});

// CREATE Area
router.post("/", upload.none(), (req, res, next) => {
  //   Define Area object
  let areaSubmission = {
    area: req.body.area.toLowerCase(),
    name: req.body.name,
  };

  // Save area
  AreaService.create(areaSubmission)
    .then((area) => {
      res.status(201);
      res.send(JSON.stringify(area));
    })
    .catch((err) => {
      res.status(404);
      res.end();
    });
});

// UPDATE Area
router.put("/:area", (req, res, next) => {
  let areaPath = req.params.area;

  // Define Area object
  let areaSubmission = {
    area: req.body.area.toLowerCase(),
    name: req.body.name,
  };

  // Update area with new submission
  AreaService.edit(areaPath, areaSubmission)
    .then((area) => {
      res.status(200);
      res.send(JSON.stringify(area));
    })
    .catch((err) => {
      res.status(404);
      res.end();
    });
});

// REMOVE Area
router.delete("/:area", (req, res, next) => {
  let areaPath = req.params.area;

  AreaService.remove(areaPath)
    .then((area) => {
      res.status(200);
      res.send(JSON.stringify(area));
    })
    .catch((err) => {
      res.status(404);
      res.end();
    });
});

// Export module
module.exports = router;
