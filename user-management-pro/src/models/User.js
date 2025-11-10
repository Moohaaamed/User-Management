import { ValidationError } from '../utils/errors.js';

export class User {
    #id;
    #name;
    #email;
    #age;

    constructor({ id, name, email, age }) {
        this.#id = id;
        this.#name = name;
        this.#email = email;
        this.#age = age;
        this.validate();
    }

    validate() {
        // Validate name
        if (!this.#name || this.#name.trim().length < 2) {
            throw new ValidationError('Name must be at least 2 characters long');
        }

        // Validate email
        if (!this.#email || !this.#email.includes('@') || !this.#email.includes('.')) {
            throw new ValidationError('Invalid email format');
        }

        // Validate age
        const ageNum = Number(this.#age);
        if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
            throw new ValidationError('Age must be between 1 and 120');
        }

        // Validate id
        const idNum = Number(this.#id);
        if (!Number.isInteger(idNum) || idNum <= 0) {
            throw new ValidationError('ID must be a positive integer');
        }
    }

    update(data) {
        if (data.name !== undefined) this.#name = data.name;
        if (data.email !== undefined) this.#email = data.email;
        if (data.age !== undefined) this.#age = data.age;
        this.validate();
    }

    toJSON() {
        return {
            id: this.#id,
            name: this.#name,
            email: this.#email,
            age: this.#age
        };
    }

    // Getters
    get id() { return this.#id; }
    get name() { return this.#name; }
    get email() { return this.#email; }
    get age() { return this.#age; }
}