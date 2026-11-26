import { HospitalPatient } from "./HospitalPatient.js";

const patients = [
    new HospitalPatient("Иван", 30, true, true),
    new HospitalPatient("Мария", 25, false, false)
];

patients[0].show();
patients[1].show();
