const mongoose = require('mongoose');

const showSchema = new mongoose.Schema(
  {
    movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
    theatreName: { type: String, required: true },
    screen: { type: String, required: true },
    showDate: { type: Date, required: true },
    showTime: { type: String, required: true },
    ticketPrice: { type: Number, required: true },
    totalSeats: { type: Number, required: true },
    bookedSeats: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Show', showSchema);

