const express = require('express');
const router = express.Router();
const DoctorController = require('../controllers/doctorController');


router.get('/search', DoctorController.searchDoctors);


router.get('/', DoctorController.getAllDoctors);


router.get('/filters', DoctorController.getFilters);


router.get('/:id', DoctorController.getDoctorById);


router.post('/', DoctorController.addDoctor);

module.exports = router;