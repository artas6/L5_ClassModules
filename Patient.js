export class Patient {
    constructor(name, age, isSick) {
        this._name = name;
        this._age = age;
        this._isSick = isSick;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        this._name = value;
    }

    get age() {
        return this._age;
    }

    set age(value) {
        this._age = value;
    }

    get isSick() {
        return this._isSick;
    }

    set isSick(value) {
        this._isSick = value;
    }

    show() {
        console.log("Имя: " + this._name);
        console.log("Возраст: " + this._age);
        console.log("Болен: " + this._isSick);
    }

    delete() {
        for (let key in this) {
            delete this[key];
        }
    }

    copy() {
        return this;
    }

    #heal() {
        this._isSick = false;
    }

    treat() {
        this.#heal();
    }

    static clone(patient) {
        return new Patient(patient.name, patient.age, patient.isSick);
    }
}
