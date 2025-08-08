const sequelize = require('../config/database');
const Doctor = require('../models/Doctor');

const specializations = [
  'Dermatologist', 'Cardiologist', 'Neurologist', 'Orthopedist', 
  'Gynecologist', 'Pediatrician', 'General Physician', 'ENT Specialist',
  'Ophthalmologist', 'Psychiatrist', 'Urologist', 'Gastroenterologist'
];

const locations = [
  'JP Nagar', 'Jayanagar', 'Koramangala', 'Whitefield', 'Electronic City',
  'Marathahalli', 'Indiranagar', 'BTM Layout', 'HSR Layout', 'Banashankari',
  'Rajajinagar', 'Malleswaram', 'Hebbal', 'Yelahanka', 'Sarjapur Road'
];

const clinicNames = [
  'Apollo Hospital', 'Fortis Hospital', 'Manipal Hospital', 'Columbia Asia',
  'Narayana Health', 'Sakra Hospital', 'BGS Gleneagles', 'Aster CMI',
  'Rainbow Children Hospital', 'Cloudnine Hospital'
];

const qualifications = [
  'MBBS, MD', 'MBBS, MS', 'MBBS, DNB', 'MBBS, DM', 'MBBS, MCh',
  'MBBS, MD, DM', 'MBBS, MS, MCh', 'BDS, MDS', 'BAMS, MD'
];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateDoctorName(gender) {
  const maleNames = [
    'Dr. Rajesh Kumar', 'Dr. Amit Sharma', 'Dr. Suresh Reddy', 'Dr. Vikram Singh',
    'Dr. Arun Gupta', 'Dr. Sanjay Patel', 'Dr. Ravi Krishnan', 'Dr. Manoj Agarwal',
    'Dr. Deepak Jain', 'Dr. Ashok Verma', 'Dr. Pradeep Nair', 'Dr. Ramesh Chandra',
    'Dr. Kiran Kumar', 'Dr. Santosh Rao', 'Dr. Vinod Mehta', 'Dr. Ajay Kapoor'
  ];
  
  const femaleNames = [
    'Dr. Priya Sharma', 'Dr. Kavitha Reddy', 'Dr. Shweta Gupta', 'Dr. Meera Patel',
    'Dr. Sunita Singh', 'Dr. Rekha Agarwal', 'Dr. Pooja Jain', 'Dr. Anita Verma',
    'Dr. Deepika Nair', 'Dr. Shalini Kumar', 'Dr. Archana Rao', 'Dr. Neetha Mehta',
    'Dr. Sheelavathi Natraj', 'Dr. Sowmya Krishna', 'Dr. Lakshmi Devi', 'Dr. Usha Kumari'
  ];

  return gender === 'male' ? getRandomElement(maleNames) : getRandomElement(femaleNames);
}

async function seedDoctors() {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');

    await sequelize.sync({ force: true });
    console.log('Database synced.');

    const doctors = [];

    for (let i = 0; i < 50; i++) {
      const gender = getRandomElement(['male', 'female']);
      const specialization = getRandomElement(specializations);
      const location = getRandomElement(locations);
      const experience = getRandomNumber(1, 25);
      const rating = (Math.random() * 20 + 80).toFixed(1); 
      const type = Math.random() > 0.8 ? 'clinic' : 'doctor';
      
      const doctor = {
        name: type === 'clinic' ? 
          `${getRandomElement(['Apollo', 'Fortis', 'Manipal', 'Columbia', 'Narayana'])} ${specialization} Center` :
          generateDoctorName(gender),
        type: type,
        specialization: specialization,
        experience: experience,
        location: location,
        city: 'Bangalore',
        consultationFee: getRandomNumber(300, 2000),
        rating: parseFloat(rating),
        patientStories: getRandomNumber(50, 2000),
        available: Math.random() > 0.2, 
        gender: type === 'clinic' ? 'mixed' : gender,
        image: type === 'clinic' ? 'clinic_logo.jpg' : `doctor_${i + 1}.jpg`,
        clinics: type === 'doctor' ? 
          JSON.stringify([getRandomElement(clinicNames), getRandomElement(clinicNames)]) : 
          null,
        phone: `+91 ${getRandomNumber(7000000000, 9999999999)}`,
        email: `doctor${i + 1}@example.com`,
        qualifications: getRandomElement(qualifications),
        languages: getRandomElement([
          'English, Hindi, Kannada',
          'English, Hindi',
          'English, Kannada, Tamil',
          'English, Hindi, Telugu'
        ]),
        address: `${getRandomNumber(1, 999)}, ${location}, Bangalore - ${getRandomNumber(560001, 560100)}`
      };

      doctors.push(doctor);
    }

    await Doctor.bulkCreate(doctors);
    console.log(`✅ Successfully inserted ${doctors.length} doctors into the database!`);

    const totalDoctors = await Doctor.count();
    const availableDoctors = await Doctor.count({ where: { available: true } });
    const clinics = await Doctor.count({ where: { type: 'clinic' } });
    
    console.log('\n📊 Database Statistics:');
    console.log(`Total Doctors: ${totalDoctors}`);
    console.log(`Available Today: ${availableDoctors}`);
    console.log(`Clinics: ${clinics}`);
    console.log(`Individual Doctors: ${totalDoctors - clinics}`);

  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    await sequelize.close();
  }
}

if (require.main === module) {
  seedDoctors();
}

module.exports = seedDoctors;