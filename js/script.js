document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Get form values
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        const rememberMe = document.getElementById('remember').checked;
        
        // Simple validation
        if (username === '' || password === '') {
            showError('Please fill in all fields');
            return;
        }
        
        // Here you would typically send the data to a server for authentication
        // For this example, we'll just simulate a successful login
        
        // Simulate API call with a timeout
        showLoading();
        
        setTimeout(() => {
            // For demo purposes, let's consider a successful login
            // In a real application, you would check the server response
            
            // If login is successful
            hideLoading();
            showSuccess('Login successful! Redirecting...');
            
            // Store in localStorage if remember me is checked
            if (rememberMe) {
                localStorage.setItem('username', username);
                // Note: In a real application, never store passwords in localStorage
                // This is just for demonstration
            }
            
            // Redirect after successful login (simulated)
            setTimeout(() => {
                // Redirect to dashboard or home page
                // window.location.href = 'dashboard.html';
                alert('Login successful! In a real app, you would be redirected to a dashboard.');
            }, 1500);
            
        }, 1000);
    });
    
    // Check if username is stored in localStorage (for remember me functionality)
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
        document.getElementById('username').value = storedUsername;
        document.getElementById('remember').checked = true;
    }
    
    // Helper functions
    function showError(message) {
        // Remove any existing error message
        removeMessages();
        
        // Create error message element
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.display = 'block';
        errorDiv.textContent = message;
        
        // Insert after the login button
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.parentNode.insertAdjacentElement('afterend', errorDiv);
        
        // Shake the form to indicate error
        const form = document.querySelector('.login-form');
        form.classList.add('shake');
        setTimeout(() => {
            form.classList.remove('shake');
        }, 500);
    }
    
    function showSuccess(message) {
        // Remove any existing messages
        removeMessages();
        
        // Create success message element
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.display = 'block';
        successDiv.textContent = message;
        
        // Insert after the login button
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.parentNode.insertAdjacentElement('afterend', successDiv);
    }
    
    function removeMessages() {
        // Remove any existing error or success messages
        const errorMessage = document.querySelector('.error-message');
        const successMessage = document.querySelector('.success-message');
        
        if (errorMessage) errorMessage.remove();
        if (successMessage) successMessage.remove();
    }
    
    function showLoading() {
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.textContent = 'Logging in...';
        loginBtn.disabled = true;
    }
    
    function hideLoading() {
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.textContent = 'Login';
        loginBtn.disabled = false;
    }
    
    // Add CSS for shake animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .shake {
            animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
    `;
    document.head.appendChild(style);
});

