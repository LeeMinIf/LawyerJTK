document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('consultationForm');
    const successMessage = document.getElementById('successMessage');

    // Navigation functionality
    const navItems = document.querySelectorAll('.nav-item');
    const formSections = document.querySelectorAll('.form-section');

    // Function to check section completion
    function checkSectionCompletion(sectionName) {
        const section = document.querySelector(`[data-section-content="${sectionName}"]`);
        if (!section) return false;

        const requiredFields = section.querySelectorAll('input[required], select[required], textarea[required]');
        const requiredCheckboxes = section.querySelectorAll('input[type="checkbox"][required]');

        // Check all required fields
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                return false;
            }
        }

        // Check required checkboxes
        for (let checkbox of requiredCheckboxes) {
            if (!checkbox.checked) {
                return false;
            }
        }

        return true;
    }

    // Function to update all section statuses
    function updateAllSectionStatuses() {
        navItems.forEach(navItem => {
            const sectionName = navItem.getAttribute('data-section');
            const isCompleted = checkSectionCompletion(sectionName);

            navItem.classList.remove('completed', 'incomplete');
            if (isCompleted) {
                navItem.classList.add('completed');
            } else {
                navItem.classList.add('incomplete');
            }
        });
    }

    // Update status on input change
    const allInputs = form.querySelectorAll('input, select, textarea');
    allInputs.forEach(input => {
        input.addEventListener('input', updateAllSectionStatuses);
        input.addEventListener('change', updateAllSectionStatuses);
    });

    // Initial status update
    updateAllSectionStatuses();

    navItems.forEach(navItem => {
        navItem.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');

            // Remove active class from all nav items
            navItems.forEach(item => item.classList.remove('active'));

            // Add active class to clicked nav item
            this.classList.add('active');

            // Hide all form sections
            formSections.forEach(section => section.classList.remove('active'));

            // Show target section
            const targetElement = document.querySelector(`[data-section-content="${targetSection}"]`);
            if (targetElement) {
                targetElement.classList.add('active');
            }
        });
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Check for empty required fields
        const requiredFields = form.querySelectorAll('input[required], select[required], textarea[required]');
        const emptyFields = [];

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                let fieldName = field.previousElementSibling?.textContent || field.name;
                // Remove asterisk from field name
                fieldName = fieldName.replace(/\s*\*\s*$/, '');
                emptyFields.push(fieldName);
            }
        });

        // Check required checkboxes
        const requiredCheckboxes = form.querySelectorAll('input[type="checkbox"][required]');
        requiredCheckboxes.forEach(checkbox => {
            if (!checkbox.checked) {
                let fieldName = checkbox.parentElement.querySelector('span')?.textContent || checkbox.name;
                fieldName = fieldName.replace(/\s*\*\s*$/, '');
                emptyFields.push(fieldName);
            }
        });

        // Show alert if there are empty required fields
        if (emptyFields.length > 0) {
            let alertMessage = 'Please fill in the following required fields:\n\n';
            emptyFields.forEach(field => {
                alertMessage += '• ' + field + '\n';
            });
            alert(alertMessage);

            // Scroll to first empty field
            const firstEmptyField = Array.from(requiredFields).find(field => !field.value.trim());
            if (firstEmptyField) {
                firstEmptyField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstEmptyField.focus();
            }
            return;
        }

        // Validate form
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Get form data
        const formData = new FormData(form);
        const data = {};

        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }

        // Get checkbox values
        data.hasEvidence = document.getElementById('hasEvidence').checked ? 'Yes' : 'No';
        data.hasWitnesses = document.getElementById('hasWitnesses').checked ? 'Yes' : 'No';
        data.hasReportedHR = document.getElementById('hasReportedHR').checked ? 'Yes' : 'No';
        data.hasLegalDeadline = document.getElementById('hasLegalDeadline').checked ? 'Yes' : 'No';
        data.agreeTerms = document.getElementById('agreeTerms').checked ? 'Yes' : 'No';
        data.agreeContact = document.getElementById('agreeContact').checked ? 'Yes' : 'No';

        // Add timestamp
        data.timestamp = new Date().toLocaleString('en-MY', { timeZone: 'Asia/Kuala_Lumpur' });

        // Log form data
        console.log('Form submitted with data:', data);

        // Save to localStorage for backup
        localStorage.setItem('consultationRequest', JSON.stringify(data));

        // Google Sheets Web App URL
        // REPLACE THIS URL with your Google Apps Script Web App URL
        const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz2NE0EoiS1xbCqsLg_xBEmJeF-lzl3k4kYhoXuWI8YIQx32lbf4GrM_8fSiW5V-wKcZg/exec';

        // Show loading state
        const submitBtn = form.querySelector('.submit-btn');
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;

        // Send to Google Sheets
        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(() => {
            console.log('Data sent to Google Sheets successfully');

            // Hide form and show success message
            form.style.display = 'none';
            successMessage.classList.add('show');

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Reset form
            form.reset();
        })
        .catch((error) => {
            console.error('Error sending to Google Sheets:', error);

            // Still show success message (because data is saved locally)
            // In production, you might want to show an error message instead
            alert('There was an issue submitting your form. Your data has been saved locally. Please try again or contact us directly.');

            // Reset button
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        });

        // Optional: Send to server
        // fetch('/api/consultation', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(data)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     console.log('Success:', data);
        // })
        // .catch((error) => {
        //     console.error('Error:', error);
        // });
    });

    // Auto-fill form from localStorage if exists (for testing)
    const savedData = localStorage.getItem('consultationRequest');
    if (savedData && window.location.search.includes('test')) {
        const data = JSON.parse(savedData);
        // You can auto-fill here for testing purposes
        console.log('Saved data found:', data);
    }

    // Real-time validation feedback
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.style.borderColor = '#ff4444';
            } else {
                this.style.borderColor = '#4caf50';
            }
        });

        input.addEventListener('input', function() {
            if (this.value) {
                this.style.borderColor = '#4caf50';
            }
        });
    });

    // Email validation
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('blur', function() {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailPattern.test(this.value)) {
            this.style.borderColor = '#ff4444';
            this.setCustomValidity('Please enter a valid email address');
        } else {
            this.style.borderColor = '#4caf50';
            this.setCustomValidity('');
        }
    });

    // Phone validation
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function() {
        // Remove non-numeric characters
        let value = this.value.replace(/\D/g, '');

        // Format as (XXX) XXX-XXXX
        if (value.length > 0) {
            if (value.length <= 3) {
                value = '(' + value;
            } else if (value.length <= 6) {
                value = '(' + value.slice(0, 3) + ') ' + value.slice(3);
            } else {
                value = '(' + value.slice(0, 3) + ') ' + value.slice(3, 6) + '-' + value.slice(6, 10);
            }
        }

        this.value = value;
    });

    // Disable termination date if currently employed
    const employmentStatus = document.getElementById('employmentStatus');
    const terminationDate = document.getElementById('terminationDate');

    employmentStatus.addEventListener('change', function() {
        if (this.value === 'currently-employed') {
            terminationDate.disabled = true;
            terminationDate.value = '';
            terminationDate.parentElement.style.opacity = '0.5';
        } else {
            terminationDate.disabled = false;
            terminationDate.parentElement.style.opacity = '1';
        }
    });

    // Character counter for textarea
    const caseDescription = document.getElementById('caseDescription');
    const desiredOutcome = document.getElementById('desiredOutcome');

    function addCharCounter(textarea) {
        const counter = document.createElement('div');
        counter.style.fontSize = '13px';
        counter.style.color = '#999';
        counter.style.marginTop = '5px';
        counter.style.textAlign = 'right';
        textarea.parentElement.appendChild(counter);

        function updateCounter() {
            const length = textarea.value.length;
            counter.textContent = `${length} characters`;

            if (length < 50 && textarea.required) {
                counter.style.color = '#ff4444';
            } else {
                counter.style.color = '#4caf50';
            }
        }

        textarea.addEventListener('input', updateCounter);
        updateCounter();
    }

    addCharCounter(caseDescription);

    // Prevent numbers in name fields
    const nameFields = ['firstName', 'lastName', 'city', 'state', 'jobTitle'];

    nameFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('input', function(e) {
                // Remove any numbers and special characters (except spaces, hyphens, and apostrophes)
                this.value = this.value.replace(/[0-9]/g, '');
            });

            field.addEventListener('keypress', function(e) {
                // Prevent typing numbers
                if (/[0-9]/.test(e.key)) {
                    e.preventDefault();
                }
            });

            field.addEventListener('paste', function(e) {
                // Handle paste event
                e.preventDefault();
                const pastedText = (e.clipboardData || window.clipboardData).getData('text');
                const cleanedText = pastedText.replace(/[0-9]/g, '');

                // Insert cleaned text at cursor position
                const start = this.selectionStart;
                const end = this.selectionEnd;
                const currentValue = this.value;
                this.value = currentValue.substring(0, start) + cleanedText + currentValue.substring(end);

                // Set cursor position after inserted text
                const newPosition = start + cleanedText.length;
                this.setSelectionRange(newPosition, newPosition);
            });
        }
    });
});
