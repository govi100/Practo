const { Op } = require('sequelize');
const Doctor = require('../models/Doctor');

class DoctorController {
  
  static async searchDoctors(req, res) {
    try {
      const {
        location,
        doctorType,
        gender,
        experience,
        sortBy = 'rating',
        page = 1,
        limit = 10,
        minFee,
        maxFee,
        availability,
        rating
      } = req.query;

      if (!location || !doctorType) {
        return res.status(400).json({
          success: false,
          message: 'Location and doctor type are required parameters'
        });
      }

      const whereConditions = {};

      whereConditions[Op.or] = [
        { location: { [Op.like]: `%${location}%` } },
        { city: { [Op.like]: `%${location}%` } }
      ];

      whereConditions.specialization = { [Op.like]: `%${doctorType}%` };

      if (gender && gender !== 'all') {
        whereConditions[Op.or] = [
          ...(whereConditions[Op.or] || []),
          { gender: gender },
          { gender: 'mixed' }
        ];
      }

      if (experience) {
        const [min, max] = experience.split('-').map(Number);
        if (max) {
          whereConditions.experience = { [Op.between]: [min, max] };
        } else {
          whereConditions.experience = { [Op.gte]: min };
        }
      }

      if (minFee || maxFee) {
        whereConditions.consultationFee = {};
        if (minFee) whereConditions.consultationFee[Op.gte] = parseInt(minFee);
        if (maxFee) whereConditions.consultationFee[Op.lte] = parseInt(maxFee);
      }

      if (availability === 'today') {
        whereConditions.available = true;
      }

      if (rating) {
        whereConditions.rating = { [Op.gte]: parseInt(rating) };
      }

      let order = [];
      switch (sortBy) {
        case 'rating':
          order = [['rating', 'DESC']];
          break;
        case 'experience':
          order = [['experience', 'DESC']];
          break;
        case 'fee_low_to_high':
          order = [['consultationFee', 'ASC']];
          break;
        case 'fee_high_to_low':
          order = [['consultationFee', 'DESC']];
          break;
        case 'patient_stories':
          order = [['patientStories', 'DESC']];
          break;
        case 'name':
          order = [['name', 'ASC']];
          break;
        default:
          order = [['rating', 'DESC'], ['patientStories', 'DESC']];
      }

      const offset = (parseInt(page) - 1) * parseInt(limit);

      const { count, rows } = await Doctor.findAndCountAll({
        where: whereConditions,
        order: order,
        limit: parseInt(limit),
        offset: offset
      });

      res.json({
        success: true,
        data: {
          doctors: rows,
          totalCount: count,
          currentPage: parseInt(page),
          totalPages: Math.ceil(count / parseInt(limit)),
          hasMore: offset + parseInt(limit) < count,
          filters: {
            location,
            doctorType,
            gender,
            experience,
            sortBy,
            minFee,
            maxFee,
            availability,
            rating
          }
        }
      });

    } catch (error) {
      console.error('Search error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  static async getDoctorById(req, res) {
    try {
      const { id } = req.params;
      
      const doctor = await Doctor.findByPk(id);
      
      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: 'Doctor not found'
        });
      }

      res.json({
        success: true,
        data: doctor
      });

    } catch (error) {
      console.error('Get doctor error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  static async getAllDoctors(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const offset = (parseInt(page) - 1) * parseInt(limit);

      const { count, rows } = await Doctor.findAndCountAll({
        order: [['rating', 'DESC'], ['patientStories', 'DESC']],
        limit: parseInt(limit),
        offset: offset
      });

      res.json({
        success: true,
        data: {
          doctors: rows,
          totalCount: count,
          currentPage: parseInt(page),
          totalPages: Math.ceil(count / parseInt(limit))
        }
      });

    } catch (error) {
      console.error('Get all doctors error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  static async getFilters(req, res) {
    try {
      const { location, doctorType } = req.query;
      
      let baseWhere = {};
      if (location) {
        baseWhere[Op.or] = [
          { location: { [Op.like]: `%${location}%` } },
          { city: { [Op.like]: `%${location}%` } }
        ];
      }
      if (doctorType) {
        baseWhere.specialization = { [Op.like]: `%${doctorType}%` };
      }

      const specializationsQuery = await Doctor.findAll({
        attributes: [
          'specialization',
          [Doctor.sequelize.fn('COUNT', Doctor.sequelize.col('id')), 'count']
        ],
        group: ['specialization'],
        order: [[Doctor.sequelize.fn('COUNT', Doctor.sequelize.col('id')), 'DESC']],
        raw: true
      });

      const locationsQuery = await Doctor.findAll({
        attributes: [
          'location',
          [Doctor.sequelize.fn('COUNT', Doctor.sequelize.col('id')), 'count']
        ],
        group: ['location'],
        order: [[Doctor.sequelize.fn('COUNT', Doctor.sequelize.col('id')), 'DESC']],
        raw: true
      });

      const feeStats = await Doctor.findOne({
        where: baseWhere,
        attributes: [
          [Doctor.sequelize.fn('MIN', Doctor.sequelize.col('consultationFee')), 'minFee'],
          [Doctor.sequelize.fn('MAX', Doctor.sequelize.col('consultationFee')), 'maxFee'],
          [Doctor.sequelize.fn('AVG', Doctor.sequelize.col('consultationFee')), 'avgFee']
        ],
        raw: true
      });

      const genderStats = await Doctor.findAll({
        where: baseWhere,
        attributes: [
          'gender',
          [Doctor.sequelize.fn('COUNT', Doctor.sequelize.col('id')), 'count']
        ],
        group: ['gender'],
        raw: true
      });

      const experienceStats = await Doctor.findAll({
        where: baseWhere,
        attributes: [
          [Doctor.sequelize.literal('CASE WHEN experience <= 5 THEN "0-5" WHEN experience <= 10 THEN "6-10" WHEN experience <= 15 THEN "11-15" ELSE "15+" END'), 'experienceRange'],
          [Doctor.sequelize.fn('COUNT', Doctor.sequelize.col('id')), 'count']
        ],
        group: ['experienceRange'],
        raw: true
      });

      const availabilityStats = await Doctor.findAll({
        where: baseWhere,
        attributes: [
          'available',
          [Doctor.sequelize.fn('COUNT', Doctor.sequelize.col('id')), 'count']
        ],
        group: ['available'],
        raw: true
      });

      const filterOptions = {
        searchContext: {
          location: location || null,
          doctorType: doctorType || null,
          totalDoctorsInContext: baseWhere ? await Doctor.count({ where: baseWhere }) : await Doctor.count()
        },
        specializations: specializationsQuery.map(s => ({
          value: s.specialization,
          label: s.specialization,
          count: parseInt(s.count)
        })),
        locations: locationsQuery.map(l => ({
          value: l.location,
          label: l.location,
          count: parseInt(l.count)
        })),
        experienceRanges: [
          {
            value: '0-5',
            label: '0-5 years',
            count: experienceStats.find(e => e.experienceRange === '0-5')?.count || 0
          },
          {
            value: '6-10',
            label: '6-10 years',
            count: experienceStats.find(e => e.experienceRange === '6-10')?.count || 0
          },
          {
            value: '11-15',
            label: '11-15 years',
            count: experienceStats.find(e => e.experienceRange === '11-15')?.count || 0
          },
          {
            value: '15-50',
            label: '15+ years',
            count: experienceStats.find(e => e.experienceRange === '15+')?.count || 0
          }
        ],
        genderOptions: [
          {
            value: 'male',
            label: 'Male Doctors',
            count: genderStats.find(g => g.gender === 'male')?.count || 0
          },
          {
            value: 'female',
            label: 'Female Doctors',
            count: genderStats.find(g => g.gender === 'female')?.count || 0
          },
          {
            value: 'mixed',
            label: 'Mixed/Clinic',
            count: genderStats.find(g => g.gender === 'mixed')?.count || 0
          }
        ],
        feeRange: {
          min: Math.floor(feeStats?.minFee || 0),
          max: Math.ceil(feeStats?.maxFee || 5000),
          average: Math.round(feeStats?.avgFee || 1000),
          suggestedRanges: [
            { label: '₹0 - ₹500', min: 0, max: 500 },
            { label: '₹500 - ₹1000', min: 500, max: 1000 },
            { label: '₹1000 - ₹2000', min: 1000, max: 2000 },
            { label: '₹2000+', min: 2000, max: 10000 }
          ]
        },
        sortOptions: [
          { value: 'relevance', label: 'Most Relevant' },
          { value: 'rating', label: 'Highest Rated' },
          { value: 'experience', label: 'Most Experienced' },
          { value: 'fee_low_to_high', label: 'Fee: Low to High' },
          { value: 'fee_high_to_low', label: 'Fee: High to Low' },
          { value: 'patient_stories', label: 'Most Reviewed' },
          { value: 'name', label: 'Name A-Z' }
        ],
        availabilityOptions: [
          {
            value: 'all',
            label: 'All Doctors',
            count: availabilityStats.reduce((sum, a) => sum + parseInt(a.count), 0)
          },
          {
            value: 'today',
            label: 'Available Today',
            count: availabilityStats.find(a => a.available === true)?.count || 0
          }
        ],
        ratingOptions: [
          { value: 90, label: '90+ Rating', description: 'Excellent' },
          { value: 85, label: '85+ Rating', description: 'Very Good' },
          { value: 80, label: '80+ Rating', description: 'Good' },
          { value: 75, label: '75+ Rating', description: 'Above Average' }
        ]
      };

      res.json({
        success: true,
        message: 'Filter options retrieved successfully',
        data: filterOptions
      });

    } catch (error) {
      console.error('Get filters error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve filter options',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  static async addDoctor(req, res) {
    try {
      const doctorData = req.body;
      const newDoctor = await Doctor.create(doctorData);
      
      res.status(201).json({
        success: true,
        message: 'Doctor added successfully',
        data: newDoctor
      });

    } catch (error) {
      console.error('Add doctor error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to add doctor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
}

module.exports = DoctorController;