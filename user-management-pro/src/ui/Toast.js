export class Toast {
    static success(message) {
        this.#show(message, 'success');
    }

    static error(message) {
        this.#show(message, 'error');
    }

    static info(message) {
        this.#show(message, 'info');
    }

    static #show(message, type) {
        const container = document.getElementById('toast-container');
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span>${message}</span>
            <button class="toast-close">&times;</button>
        `;

        container.appendChild(toast);

        // Close button
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            this.#remove(toast);
        });

        // Auto-remove after 3 seconds
        setTimeout(() => {
            this.#remove(toast);
        }, 3000);
    }

    static #remove(toast) {
        toast.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }
}