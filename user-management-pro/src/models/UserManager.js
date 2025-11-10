import { User } from './user.js';
import { NotFoundError } from '../utils/errors.js';
import { storage } from '../services/storage.js';

export class UserManager {
    #users = [];
    #nextId = 1;

    constructor() {
        this.#loadFromStorage();
    }

    async addUser(data) {
        const userData = { ...data, id: this.#nextId };
        const user = new User(userData);
        this.#users.push(user);
        this.#nextId++;
        await this.#save();
        return user;
    }

    getUser(id) {
        const user = this.#users.find(u => u.id === Number(id));
        if (!user) {
            throw new NotFoundError(`User with ID ${id} not found`);
        }
        return user;
    }

    async updateUser(id, data) {
        const user = this.getUser(id);
        user.update(data);
        await this.#save();
        return user;
    }

    async deleteUser(id) {
        const index = this.#users.findIndex(u => u.id === Number(id));
        if (index === -1) {
            throw new NotFoundError(`User with ID ${id} not found`);
        }
        this.#users.splice(index, 1);
        await this.#save();
    }

    getAll() {
        return [...this.#users];
    }

    async #save() {
        const data = {
            users: this.#users.map(u => u.toJSON()),
            nextId: this.#nextId
        };
        await storage.set('users-v1', data);
    }

    #loadFromStorage() {
        const data = storage.get('users-v1');
        if (data) {
            this.#users = data.users.map(u => new User(u));
            this.#nextId = data.nextId || (Math.max(...data.users.map(u => u.id), 0) + 1);
        }
    }

    async seedFromJSON(jsonData) {
        if (this.#users.length === 0 && jsonData.users) {
            for (const userData of jsonData.users) {
                const user = new User(userData);
                this.#users.push(user);
                this.#nextId = Math.max(this.#nextId, user.id + 1);
            }
            await this.#save();
        }
    }
}