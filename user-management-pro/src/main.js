import { UserManager } from './models/userManager.js';
import { UIManager } from './ui/UIManager.js';
import { Toast } from './ui/Toast.js';
import { api } from './services/api.js';
import { ValidationError } from './utils/errors.js';

// Initialize managers
const userManager = new UserManager();
const uiManager = new UIManager(userManager);

// App initialization
async function init() {
    try {
        // Try to load data from data.json if no localStorage data exists
        if (userManager.getAll().length === 0) {
            try {
                const data = await api.get('data.json');
                await userManager.seedFromJSON(data);
                Toast.success('Data loaded successfully');
            } catch (error) {
                Toast.info('No initial data found. You can start adding users!');
            }
        } else {
            Toast.info('Loaded data from storage');
        }

        // Render initial UI
        uiManager.render();
    } catch (error) {
        Toast.error('Failed to initialize app');
        console.error(error);
    }
}

// Form submit handler
document.getElementById('user-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    try {
        const formData = uiManager.getFormData();

        if (uiManager.isEditing()) {
            // Update existing user
            const id = uiManager.getEditingId();
            await userManager.updateUser(id, formData);
            Toast.success('User updated successfully');
        } else {
            // Add new user
            await userManager.addUser(formData);
            Toast.success('User added successfully');
        }

        uiManager.clearForm();
        uiManager.render();
    } catch (error) {
        if (error instanceof ValidationError) {
            Toast.error(error.message);
        } else {
            Toast.error('An error occurred');
            console.error(error);
        }
    }
});

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}