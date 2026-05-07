const express = require('express');

const router = express.Router();

const auth =
require('../middleware/authMiddleware');

const role =
require('../middleware/roleMiddleware');

const prescriptionController =
require('../controllers/prescriptionController');

router.post(
    '/',
    auth,
    role('doctor'),
    prescriptionController.createPrescription
);

router.get(
    '/doctor',
    auth,
    role('doctor'),
    prescriptionController.doctorPrescriptions
);

router.get(
    '/patient',
    auth,
    role('patient'),
    prescriptionController.patientPrescriptions
);

module.exports = router;