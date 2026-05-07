const prescriptionModel =
require('../models/prescriptionModel');

exports.createPrescription = (req,res) => {

    const doctor_id = req.user.id;

    const {
        patient_id,
        medicines,
        notes
    } = req.body;

    prescriptionModel.createPrescription(
        doctor_id,
        patient_id,
        medicines,
        notes,
        (err) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Prescription Added"
            });
        }
    );
};

exports.doctorPrescriptions = (req,res) => {

    prescriptionModel.getDoctorPrescriptions(
        req.user.id,
        (err,data) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json(data);
        }
    );
};

exports.patientPrescriptions = (req,res) => {

    prescriptionModel.getPatientPrescriptions(
        req.user.id,
        (err,data) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json(data);
        }
    );
};
