const express = require("express");
const twilio = require("twilio");
require("dotenv").config();

const app = express();
const port = 3000;

// Parse JSON requests
app.use(express.json());

// Setup Twilio client
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// POST /call { "to": "+91xxxxxxxxxx" }
app.post("/call", async (req, res) => {
  const { to, message } = req.body;

  if (!to || typeof to !== "string" || !message || typeof message !== "string") {
    return res.status(400).json({ error: "Missing or invalid 'to' or 'message'" });
  }

  try {
    const call = await client.calls.create({
      to,
      from: process.env.TWILIO_PHONE_NUMBER,
      twiml: `<Response><Say voice="Polly.Joanna">${message}</Say></Response>`,
    });

    console.log("Call initiated: ", call.sid);
    res.status(200).json({ success: true, sid: call.sid });
  } catch (err) {
    console.error("Error initiating call:", err);
    res.status(500).json({ error: err.message });
  }
});


const path = require("path");
app.use(express.static(path.join(__dirname, "public")));


app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
