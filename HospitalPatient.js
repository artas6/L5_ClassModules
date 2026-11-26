import { Patient } from "./Patient.js";

export class HospitalPatient extends Patient {
    constructor(name, age, isSick, isHospitalized) {
        super(name, age, isSick);
        this._isHospitalized = isHospitalized;
    }

    get isHospitalized() {
        return this._isHospitalized;
    }

    set isHospitalized(value) {
        this._isHospitalized = value;
    }

    show() {
        super.show();
        console.log("В больнице: " + this._isHospitalized);
    }

    delete() {
        super.delete();
    }

    copy() {
        return this;
    }

    static clone(patient) {
        return new HospitalPatient(patient.name, patient.age, patient.isSick, patient.isHospitalized);
    }
}
