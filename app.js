const express = require("express");
const redis = require("redis");

const app = express();
app.use(express.json());


const client = redis.createClient({
  url: "redis://default:NBeAE9utXNb0BDRc4zwvUzN5QJJM4Z0l@redis-17047.crce292.ap-south-1-2.ec2.cloud.redislabs.com:17047",
});

client.on("error", (err) => console.log("Redis Error:", err));

(async () => {
  await client.connect();
  console.log(" Redis Connected");
})();

let totalSeats = 100;

app.post("/api/book", async (req, res) => {
  const seatId = "seat-1"; 

  try {
    const lock = await client.set(seatId, "locked", {
      NX: true,
      EX: 5
    });

    if (!lock) {
      return res.json({
        success: false,
        message: "Seat already booked"
      });
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    totalSeats--;

    await client.del(seatId);

    res.json({
      success: true,
      bookingId: Date.now(),
      remaining: totalSeats
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal error" });
  }
});


app.get("/", (req, res) => {
  res.send("Server running ");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});