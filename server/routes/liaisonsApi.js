// Import dependencies
const express = require("express"),
  router = express.Router(),
  liaisonsController = require("../controllers/liaisonsController"),
  LiaisonService = liaisonsController.LiaisonService,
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

// LIST Liaisons
router.get("/", (req, res, next) => {
  LiaisonService.list().then((liaisons) => {
    res.status(200);
    res.send(JSON.stringify(liaisons));
  });
});

// FIND Liaison
router.get("/:liaison", (req, res, next) => {
  let liaisonPath = req.params.liaison.replace(/\-+/g, " ");

  // Get liaison data from the database, return as json
  LiaisonService.read(liaisonPath)
    .then((liaison) => {
      res.status(200);
      res.send(JSON.stringify(liaison));
    })
    .catch((err) => {
      res.status(404);
      res.end();
    });
});

// CREATE Liaison
router.post("/", upload.none(), (req, res, next) => {
  //   Define liaison object
  let liaisonSubmission = {
    name: req.body.name,
    role: req.body.role,
    area: req.body.area,
  };

  // Save liaison
  LiaisonService.create(liaisonSubmission)
    .then((liaison) => {
      res.status(201);
      res.send(JSON.stringify(liaison));
    })
    .catch((err) => {
      res.status(404);
      res.end();
    });
});

// UPDATE Liaison
router.put("/:liaison", (req, res, next) => {
  let liaisonPath = req.params.liaison.replace(/\-+/g, " ");

  // Define Area object
  let liaisonSubmission = {
    name: req.body.name,
    role: req.body.role,
    area: req.body.area,
  };

  // Update liaison with new submission
  LiaisonService.edit(liaisonPath, liaisonSubmission)
    .then((liaison) => {
      res.status(200);
      res.send(JSON.stringify(liaison));
    })
    .catch((err) => {
      res.status(404);
      res.end();
    });
});

// REMOVE Liaison
router.delete("/:liaison", (req, res, next) => {
  let liaisonPath = req.params.liaison.replace(/\-+/g, " ");

  LiaisonService.remove(liaisonPath)
    .then((liaison) => {
      res.status(200);
      res.send(JSON.stringify(liaison));
    })
    .catch((err) => {
      res.status(404);
      res.end();
    });
});

// Export module
module.exports = router;
