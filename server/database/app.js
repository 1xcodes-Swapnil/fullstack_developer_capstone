
const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const cors = require('cors');

const app = express();
const port = 3030;

app.use(cors());
app.use(require('body-parser').urlencoded({ extended: false }));
app.use(express.json());

const reviews_data = JSON.parse(
    fs.readFileSync('reviews.json', 'utf8')
);

const dealerships_data = JSON.parse(
    fs.readFileSync('dealerships.json', 'utf8')
);

mongoose.connect('mongodb://mongo_db:27017/', {
    dbName: 'dealershipsDB'
})
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('MongoDB connection error:', error));

const Reviews = require('./review');
const Dealerships = require('./dealership');

// Seed MongoDB collections
Reviews.deleteMany({})
    .then(() => Reviews.insertMany(reviews_data.reviews))
    .catch((error) => console.error('Review seeding error:', error));

Dealerships.deleteMany({})
    .then(() => Dealerships.insertMany(dealerships_data.dealerships))
    .catch((error) => console.error('Dealership seeding error:', error));

// Express route to home
app.get('/', (req, res) => {
    res.send('Welcome to the Mongoose API');
});

// Express route to fetch all reviews
app.get('/fetchReviews', async (req, res) => {
    try {
        const documents = await Reviews.find();
        res.json(documents);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching documents' });
    }
});

// Express route to fetch reviews by a particular dealer
app.get('/fetchReviews/dealer/:id', async (req, res) => {
    try {
        const documents = await Reviews.find({
            dealership: req.params.id
        });
        res.json(documents);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching documents' });
    }
});

// Express route to fetch all dealerships
app.get('/fetchDealers', async (req, res) => {
    try {
        const documents = await Dealerships.find();
        res.json(documents);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching documents' });
    }
});

// Express route to fetch dealers by a particular state
app.get('/fetchDealers/:state', async (req, res) => {
    try {
        const documents = await Dealerships.find({
            state: req.params.state
        });
        res.json(documents);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching documents' });
    }
});

// Express route to fetch dealer by a particular ID
app.get('/fetchDealer/:id', async (req, res) => {
    try {
        const documents = await Dealerships.find({
            id: req.params.id
        });
        res.json(documents);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching documents' });
    }
});

// Express route to insert a review
app.post('/insert_review', express.raw({ type: '*/*' }), async (req, res) => {
    try {
        const data = JSON.parse(req.body.toString());

        const documents = await Reviews.find().sort({ id: -1 });
        const new_id = documents.length > 0 ? documents[0].id + 1 : 1;

        const review = new Reviews({
            id: new_id,
            name: data.name,
            dealership: data.dealership,
            review: data.review,
            purchase: data.purchase,
            purchase_date: data.purchase_date,
            car_make: data.car_make,
            car_model: data.car_model,
            car_year: data.car_year
        });

        const savedReview = await review.save();
        res.json(savedReview);
    } catch (error) {
        console.error('Error inserting review:', error);
        res.status(500).json({ error: 'Error inserting review' });
    }
});

// Start the Express server
app.listen(port, '0.0.0.0', () => {
    console.log(`Server is running on port ${port}`);
});
