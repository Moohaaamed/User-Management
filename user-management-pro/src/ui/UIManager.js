import { Toast } from './Toast.js';

export class UIManager {
    constructor(userManager) {
        this.userManager = userManager;
        this.form = document.getElementById('user-form');
        this.table = document.getElementById('users-table').querySelector('tbody');
        this.nameInput = document.getElementById('name');
        this.emailInput = document.getElementById('email');
        this.ageInput = document.getElementById('age');
        this.userIdInput = document.getElementById('user-id');
        this.submitBtn = document.getElementById('submit-btn');
    }

    render() {
        const users = this.userManager.getAll();
        
        if (users.length === 0) {
            this.table.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 40px; color: #999;">
                        No users found. Add your first user above!
                    </td>
                </tr>
            `;
            return;
        }

        this.table.innerHTML = users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.age}</td>
                <td>
                    <button class="action-btn edit-btn" data-id="${user.id}">Edit</button>
                    <button class="action-btn delete-btn" data-id="${user.id}">Delete</button>
                </td>
            </tr>
        `).join('');

        this.#attachTableEvents();
    }

    #attachTableEvents() {
        // Event delegation for edit and delete buttons
        this.table.addEventListener('click', (e) => {
            if (e.target.classList.contains('edit-btn')) {
                const id = e.target.dataset.id;
                this.editUser(id);
            } else if (e.target.classList.contains('delete-btn')) {
                const id = e.target.dataset.id;
                this.confirmDelete(id);
            }
        });
    }

    editUser(id) {
        try {
            const user = this.userManager.getUser(id);
            this.nameInput.value = user.name;
            this.emailInput.value = user.email;
            this.ageInput.value = user.age;
            this.userIdInput.value = user.id;
            this.submitBtn.textContent = 'Update User';
            
            // Scroll to form
            this.form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } catch (error) {
            Toast.error(error.message);
        }
    }

    async confirmDelete(id) {
        if (confirm('Are you sure you want to delete this user?')) {
            try {
                await this.userManager.deleteUser(id);
                Toast.success('User deleted successfully');
                this.render();
            } catch (error) {
                Toast.error(error.message);
            }
        }
    }

    clearForm() {
        this.form.reset();
        this.userIdInput.value = '';
        this.submitBtn.textContent = 'Add User';
    }

    getFormData() {
        return {
            name: this.nameInput.value.trim(),
            email: this.emailInput.value.trim(),
            age: this.ageInput.value.trim()
        };
    }

    isEditing() {
        return this.userIdInput.value !== '';
    }

    getEditingId() {
        return this.userIdInput.value;
    }
}