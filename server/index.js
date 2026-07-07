const dns = require("dns");

dns.setServers([
  "8.8.8.8",
  "1.1.1.1"
]);
const express = require('express');
const dotenv= require('dotenv');
const cors = require('cors');
const mongoose =require('mongoose')
const authRoutes=require('./routes/auth.js');
const eventRoutes=require('./routes/events.js');
const bookingRoutes=require('./routes/booking.js');

dotenv.config();

const app =express();
app.use(cors());
app.use(express.json());

//routes
app.use('/api/auth',authRoutes);
app.use('/api/events',eventRoutes);
app.use('/api/bookings',bookingRoutes);

// connect to mongoose
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((error) => {
    console.log("Error connecting to MongoDB", error);
});

const PORT =process.env.PORT || 5000;
app.listen(PORT,() => {
    console.log(`server is running on port ${PORT}`);
}); 