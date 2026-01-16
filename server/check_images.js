const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

const checkImages = async () => {
    try {
        await connectDB();
        const products = await Product.find({});

        console.log(`Found ${products.length} products.`);

        const productsWithIssues = products.filter(p => !p.image || p.image === '');
        const productsWithImage = products.filter(p => p.image);

        if (productsWithIssues.length > 0) {
            console.log('--- Products with NO Image ---');
            productsWithIssues.forEach(p => {
                console.log(`ID: ${p._id}, Name: ${p.name}`);
            });
        } else {
            console.log('All products have an image field populated.');
        }

        console.log('--- Sample Image URLs ---');
        productsWithImage.slice(0, 5).forEach(p => {
            console.log(`Name: ${p.name}, Image: ${p.image}`);
        });

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkImages();
