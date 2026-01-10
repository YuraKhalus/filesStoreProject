const mongoose = require('mongoose');

const connectDB = async () => {
   try{
      await mongoose.connect(process.env.URL_DB);
      console.log('Database connected');
   } catch(err){
      console.error('Database connection error', err);
      process.exit(1);
   }
};

module.exports = connectDB;

