const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Doctor = sequelize.define('Doctor', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('doctor', 'clinic'),
    allowNull: false,
    defaultValue: 'doctor'
  },
  specialization: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  experience: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Years of experience'
  },
  location: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  city: {
    type: DataTypes.STRING(50),
    allowNull: false,
    defaultValue: 'Bangalore'
  },
  consultationFee: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'consultation_fee'
  },
  rating: {
    type: DataTypes.DECIMAL(3, 1),
    allowNull: false,
    defaultValue: 0.0,
    validate: {
      min: 0,
      max: 100
    }
  },
  patientStories: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    field: 'patient_stories'
  },
  available: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  gender: {
    type: DataTypes.ENUM('male', 'female', 'mixed'),
    allowNull: false,
    defaultValue: 'mixed'
  },
  image: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  clinics: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'JSON array of clinic names'
  },
  phone: {
    type: DataTypes.STRING(15),
    allowNull: true
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: true,
    validate: {
      isEmail: true
    }
  },
  qualifications: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  languages: {
    type: DataTypes.STRING(200),
    allowNull: true,
    defaultValue: 'English, Hindi'
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'doctors',
  timestamps: true,
  indexes: [
    {
      fields: ['specialization']
    },
    {
      fields: ['location']
    },
    {
      fields: ['city']
    },
    {
      fields: ['rating']
    },
    {
      fields: ['consultation_fee']
    }
  ]
});

module.exports = Doctor;