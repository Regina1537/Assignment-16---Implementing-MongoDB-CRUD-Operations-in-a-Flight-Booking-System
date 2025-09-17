// Example 1: Update one passenger's booking status
db.bookings.updateOne(
  { name: "Raj Kumar" },  
  { $set: { bookingStatus: "Confirmed" } }
);

// Example 2: Update all bookings from "Chennai" to "Confirmed"
db.bookings.updateMany(
  { from: "Chennai" },
  { $set: { bookingStatus: "Confirmed" } }
);