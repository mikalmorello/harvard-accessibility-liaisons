// Import modules dependencies
const createError = require("http-errors"),
  express = require("express"),
  path = require("path"),
  cookieParser = require("cookie-parser"),
  logger = require("morgan"),
  mongoose = require("mongoose");

// Set Local Variables
require("dotenv").config();

// Connect to MondoDB
mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PWD}@cluster0.v1y41.mongodb.net/digitalAccessibilityLiaisons?retryWrites=true&w=majority`, { useNewUrlParser: true, useUnifiedTopology: true });

// Import Routes
const liaisonsApi = require("./routes/liaisonsApi"),
  areasApi = require("./routes/areasApi");

// Initialize express
const app = express();

// Serve up views, if they exist
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "../client/dist/app/")));

// Routing Liaisons API
app.use("/api/liaisons", liaisonsApi);

// Routing Areas API
app.use("/api/areas", areasApi);

// Angular UI
app.use("/", (req, res) => {
  // filter for actual files we want to deliver from disk
  var pattern = new RegExp("(.css|.html|.js|.ico|.jpg|.png)+/?$", "gi");
  if (pattern.test(req.url)) {
    // in cases where the Angular app is mounted at the root url, we may need to strip a trailing slash from the redirected request
    let url = req.url.replace(/\/$/, "");
    // deliver the requested file
    res.sendFile(path.resolve(__dirname, `../client/dist/app/${url}`));
  } else {
    // in this case, the request should be handled by Angular, which is index.html
    res.sendFile(path.resolve(__dirname, "../client/dist/app/index.html"));
  }
});

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("missing", {
    title: "Missing - 404",
  });
});

// Export module
module.exports = app;
