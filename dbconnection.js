db.bookings.insertMany([
  {
    name: "Alice Johnson",
    from: "Delhi",
    destination: "London",
    bookedDate: ISODate("2025-09-15"),
    bookingStatus: "Confirmed"
  },
  {
    name: "Raj Kumar",
    from: "Mumbai",
    destination: "Dubai",
    bookedDate: ISODate("2025-09-17"),
    bookingStatus: "Not confirmed"
  },
  {
    name: "Sophia Lee",
    from: "Bangalore",
    destination: "Singapore",
    bookedDate: ISODate("2025-09-18"),
    bookingStatus: "Completed"
  },
  {
    name: "John Smith",
    from: "Chennai",
    destination: "New York",
    bookedDate: ISODate("2025-09-20"),
    bookingStatus: "Not confirmed"
  }
]);
