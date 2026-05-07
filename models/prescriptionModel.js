const db = require('../config/db');

const createPrescription = (doctor_id, patient_id, medicines, notes, callback) => {

    const sql = `
        INSERT INTO prescriptions
        (doctor_id, patient_id, medicines, notes)
        VALUES(?,?,?,?)
    `;

    db.run(sql,
        [doctor_id, patient_id, medicines, notes],
        callback
    );
};

const getDoctorPrescriptions = (doctor_id, callback) => {
    db.all(
        "SELECT * FROM prescriptions WHERE doctor_id=?",
        [doctor_id],
        callback
    );
};

const getPatientPrescriptions = (patient_id, callback) => {
    db.all(
        "SELECT * FROM prescriptions WHERE patient_id=?",
        [patient_id],
        callback
    );
};

module.exports = {
    createPrescription,
    getDoctorPrescriptions,
    getPatientPrescriptions
};