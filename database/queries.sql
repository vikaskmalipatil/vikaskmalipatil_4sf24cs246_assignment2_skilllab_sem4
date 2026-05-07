-- Get all doctors
SELECT * FROM users WHERE role='doctor';

-- Get all patients
SELECT * FROM users WHERE role='patient';

-- Doctor prescriptions
SELECT * FROM prescriptions WHERE doctor_id=1;

-- Patient prescriptions
SELECT * FROM prescriptions WHERE patient_id=2;

-- Update prescription
UPDATE prescriptions
SET medicines='Paracetamol, Vitamin C'
WHERE id=1;