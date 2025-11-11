// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

// enable CORS so FCC test harness can access your api
app.use(cors({ optionsSuccessStatus: 200 }));

// serve static files (if any) from /public — optional
app.use(express.static("public"));

// root: a tiny landing page or instructions
app.get("/", (req, res) => {
  res.send(
    `<h1>Timestamp Microservice</h1>
     <p>Usage: <code>/api/:date?</code></p>
     <p>Examples:</p>
     <ul>
       <li><a href="/api/2015-12-25">/api/2015-12-25</a></li>
       <li><a href="/api/1451001600000">/api/1451001600000</a></li>
       <li><a href="/api">/api (current time)</a></li>
     </ul>`
  );
});

// API: timestamp endpoint
app.get("/api/:date?", (req, res) => {
  const { date } = req.params;

  let d;

  if (!date) {
    // no date provided — use current time
    d = new Date();
  } else if (/^\d+$/.test(date)) {
    // the date is all digits: could be seconds (10 digits) or ms (13 digits)
    // Accept both:
    if (date.length === 13) {
      d = new Date(Number(date)); // milliseconds
    } else if (date.length === 10) {
      d = new Date(Number(date) * 1000); // seconds -> convert to ms
    } else {
      // fallback: treat as milliseconds
      d = new Date(Number(date));
    }
  } else {
    // try parsing ISO or other date string
    d = new Date(date);
  }

  if (d.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  return res.json({
    unix: d.getTime(),
    utc: d.toUTCString(),
  });
});

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Timestamp Microservice listening on port ${PORT}`);
});
