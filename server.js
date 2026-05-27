import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Using the .env file
dotenv.config();

// Creates the express SERVER
const app = express();

// Declares the specific PORT = 3000
const port = process.env.PORT || 3000;

// Enables the server to use JSON
app.use(express.json());

// Using CORS for permissions for the client 
app.use(cors());

// Schema --> Model(Functionality) --> Row Table
// Creates the Schema for the document (row table)
const userSchema = new mongoose.Schema({
    name: String
    // age : number
    // height : number
});


// Connects to the DB Mongoose
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Mongo connected');
    })
    .then(() => {
        console.log('User created');
    })
    .catch(err => {
        console.error('Mongo error:', err);
    });



// Creaets the model of the Schema 
const User = mongoose.model("User", userSchema);


// Creates the first document/row in table
// First creates the Collection, then creates the first document
//  *** Deletes After First Time ***
User.create({
    name: 'Oron'
});


// Listens to request from the client, fetching all documents from the USER Collection
app.get('/users', (req, res) => {
    User.find()
        .then(users => res.json(users))
        .catch(err => res.status(500).json(err));
});

// Listens to the specific PORT
app.listen(port, () => {
    console.log(`server running on port ${port}`);
});


