const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/database');
const doctorRoutes = require('./routes/doctorRoutes');

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/doctors', doctorRoutes);

app.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ 
      success: true, 
      message: 'Server and database are running',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Database connection failed',
      error: error.message 
    });
  }
});

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Doctor Search API is running!',
    endpoints: {
      searchDoctors: {
        url: '/api/doctors/search',
        method: 'GET',
        description: 'Search doctors with location and specialization',
        requiredParams: ['location', 'doctorType'],
        optionalParams: ['gender', 'experience', 'sortBy', 'page', 'limit', 'minFee', 'maxFee', 'availability', 'rating'],
        example: '/api/doctors/search?location=JP%20Nagar&doctorType=Dermatologist&gender=female&sortBy=rating'
      },
      
      getFilters: {
        url: '/api/doctors/filters',
        method: 'GET',
        description: 'Get available filter options with counts',
        optionalParams: ['location', 'doctorType'],
        example: '/api/doctors/filters?location=JP%20Nagar&doctorType=Dermatologist'
      },
      
      allDoctors: '/api/doctors',
      doctorById: '/api/doctors/:id',
      addDoctor: 'POST /api/doctors',
      health: '/health'
    },
    
    examples: {
      basicSearch: '/api/doctors/search?location=Bangalore&doctorType=Cardiologist',
      advancedSearch: '/api/doctors/search?location=JP%20Nagar&doctorType=Dermatologist&gender=female&experience=10-15&sortBy=rating&minFee=500&maxFee=1500&availability=today',
      getFiltersForSearch: '/api/doctors/filters?location=Bangalore&doctorType=Dermatologist',
      getAllFilters: '/api/doctors/filters'
    }
  });
});

app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');
    
    await sequelize.sync();
    console.log('✅ Database synced successfully.');
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`🌐 Health check: http://localhost:${PORT}/health`);
      console.log(`📊 API endpoints: http://localhost:${PORT}/`);
    });
    
  } catch (error) {
    console.error('❌ Unable to start server:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;