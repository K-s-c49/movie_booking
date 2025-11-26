const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const connectDB = require('../config/db');
const User = require('../models/User');
const Movie = require('../models/Movie');
const Show = require('../models/Show');
const Booking = require('../models/Booking');

const addDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

const seed = async () => {
  try {
    await connectDB();
    console.log('Seeding demo data...');

    await Booking.deleteMany();
    await Show.deleteMany();
    await Movie.deleteMany();
    await User.deleteMany();

    const hashedPassword = await bcrypt.hash('password123', 10);

    const usersData = [
      { name: 'Ava Carter', email: 'ava@example.com', password: hashedPassword, role: 'user' },
      { name: 'Noah Patel', email: 'noah@example.com', password: hashedPassword, role: 'user' },
      { name: 'Mia Fernandez', email: 'mia@example.com', password: hashedPassword, role: 'user' },
      { name: 'Liam Brooks', email: 'liam@example.com', password: hashedPassword, role: 'user' },
      { name: 'Admin Nolan', email: 'admin@example.com', password: hashedPassword, role: 'admin' },
    ];

    const users = await User.insertMany(usersData);
    console.log('Users created');

    const moviesData = [
      {
        title: 'Galactic Odyssey',
        description: 'A crew travels beyond the solar system and finds a new threat.',
        genre: 'Sci-Fi',
        language: 'English',
        duration: 142,
        releaseDate: new Date('2024-11-15'),
        posterUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
        trailerUrl: 'https://youtu.be/scifi01',
        rating: 4.5,
      },
      {
        title: 'Echoes of Jaipur',
        description: 'A heartwarming family drama set against the backdrop of Rajasthan.',
        genre: 'Drama',
        language: 'Hindi',
        duration: 128,
        releaseDate: new Date('2024-10-01'),
        posterUrl: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78',
        trailerUrl: 'https://youtu.be/drama02',
        rating: 4.2,
      },
      {
        title: 'Neon Streets',
        description: 'A detective hunts for answers in a cyberpunk megacity.',
        genre: 'Thriller',
        language: 'English',
        duration: 118,
        releaseDate: new Date('2024-09-20'),
        posterUrl: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef',
        trailerUrl: 'https://youtu.be/thriller03',
        rating: 4.0,
      },
      {
        title: 'Legends Reborn',
        description: 'Animated heroes reunite to save their realm from darkness.',
        genre: 'Animation',
        language: 'English',
        duration: 104,
        releaseDate: new Date('2024-12-05'),
        posterUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
        trailerUrl: 'https://youtu.be/animation04',
        rating: 4.8,
      },
      {
        title: 'Skyline Serenade',
        description: 'A musical romance featuring artists chasing dreams in Mumbai.',
        genre: 'Musical',
        language: 'Hindi',
        duration: 136,
        releaseDate: new Date('2024-08-12'),
        posterUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
        trailerUrl: 'https://youtu.be/musical05',
        rating: 4.1,
      },
    ];

    const movies = await Movie.insertMany(moviesData);
    console.log('Movies created');

    const showsData = [
      {
        movie: movies[0]._id,
        theatreName: 'Cityplex Downtown',
        screen: 'Screen 1',
        showDate: addDays(1),
        showTime: '18:30',
        ticketPrice: 320,
        totalSeats: 90,
        bookedSeats: [],
      },
      {
        movie: movies[1]._id,
        theatreName: 'Heritage Cinemas',
        screen: 'Royal Hall',
        showDate: addDays(2),
        showTime: '21:00',
        ticketPrice: 250,
        totalSeats: 120,
        bookedSeats: [],
      },
      {
        movie: movies[2]._id,
        theatreName: 'Neon IMAX',
        screen: 'Laser A',
        showDate: addDays(3),
        showTime: '20:15',
        ticketPrice: 400,
        totalSeats: 100,
        bookedSeats: [],
      },
      {
        movie: movies[3]._id,
        theatreName: 'Grand Kids Arena',
        screen: 'Family 2',
        showDate: addDays(4),
        showTime: '11:00',
        ticketPrice: 220,
        totalSeats: 110,
        bookedSeats: [],
      },
      {
        movie: movies[4]._id,
        theatreName: 'Skyline Plaza',
        screen: 'Sky Deck',
        showDate: addDays(5),
        showTime: '19:45',
        ticketPrice: 280,
        totalSeats: 95,
        bookedSeats: [],
      },
    ];

    const shows = await Show.insertMany(showsData);
    console.log('Shows created');

    const seatUsage = new Map();
    const trackSeats = (showId, seats) => {
      const existing = seatUsage.get(showId.toString()) || [];
      seatUsage.set(showId.toString(), [...existing, ...seats]);
    };

    const bookingTemplates = [
      { userIndex: 0, showIndex: 0, seats: ['S01', 'S02'], status: 'booked' },
      { userIndex: 1, showIndex: 1, seats: ['S10', 'S11', 'S12'], status: 'booked' },
      { userIndex: 2, showIndex: 2, seats: ['S05'], status: 'booked' },
      { userIndex: 3, showIndex: 3, seats: ['S08', 'S09'], status: 'cancelled' },
      { userIndex: 0, showIndex: 4, seats: ['S15', 'S16'], status: 'booked' },
    ];

    const bookingData = bookingTemplates.map(({ userIndex, showIndex, seats, status }) => {
      const show = shows[showIndex];
      trackSeats(show._id, seats);
      return {
        user: users[userIndex]._id,
        show: show._id,
        seats,
        totalAmount: seats.length * show.ticketPrice,
        status,
      };
    });

    await Booking.insertMany(bookingData);

    await Promise.all(
      shows.map((show) => {
        const seatList = seatUsage.get(show._id.toString()) || [];
        return Show.findByIdAndUpdate(show._id, { $addToSet: { bookedSeats: { $each: seatList } } });
      })
    );

    console.log('Bookings created and seats synced');
    console.log('Demo data ready ✔');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  } finally {
    mongoose.connection.close();
  }
};

seed();

