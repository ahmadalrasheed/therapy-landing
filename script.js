// DOM Elements
const modal = document.getElementById('modal');
const ctaButton = document.getElementById('ctaButton');
const closeModal = document.getElementById('closeModal');
const trialForm = document.getElementById('trialForm');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

// Modal Functions
function openModal() {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    // Focus on first input
    setTimeout(() => {
        document.getElementById('firstName').focus();
    }, 100);
}

function closeModalFunc() {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    // Reset form
    trialForm.reset();
}

// Event Listeners
ctaButton.addEventListener('click', openModal);
closeModal.addEventListener('click', closeModalFunc);

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalFunc();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModalFunc();
    }
});

// Form Submission
trialForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(trialForm);
    const formObject = {
        first_name: formData.get('first_name'),
        last_name: formData.get('last_name'),
        email: formData.get('email'),
        mobile: formData.get('mobile'),
        organization_name: formData.get('organization_name'),
        company_size: formData.get('company_size')
    };
    
    // Validate form data
    if (!validateForm(formObject)) {
        return;
    }
    
    // Show loading state
    const submitButton = trialForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'جاري الإرسال...';
    submitButton.disabled = true;
    
    try {
        // Send POST request to API
        const response = await fetch('https://stg.arabtherapy.com/api/v1/forms/submit/9', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formObject)
        });
        
        if (response.ok) {
            // Success
            showMessage(successMessage);
            closeModalFunc();
            // Reset form
            trialForm.reset();
        } else {
            // API error
            const errorData = await response.json().catch(() => ({}));
            console.error('API Error:', errorData);
            showMessage(errorMessage);
        }
    } catch (error) {
        // Network error
        console.error('Network Error:', error);
        showMessage(errorMessage);
    } finally {
        // Reset button state
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
});

// Form Validation
function validateForm(data) {
    const errors = [];
    
    if (!data.first_name || data.first_name.trim().length < 2) {
        errors.push('الاسم الأول مطلوب ويجب أن يكون أكثر من حرفين');
    }
    
    if (!data.last_name || data.last_name.trim().length < 2) {
        errors.push('الاسم الأخير مطلوب ويجب أن يكون أكثر من حرفين');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('البريد الإلكتروني غير صحيح');
    }
    
    if (!data.mobile || data.mobile.trim().length < 8) {
        errors.push('رقم الهاتف مطلوب ويجب أن يكون صحيحاً');
    }
    
    if (!data.organization_name || data.organization_name.trim().length < 2) {
        errors.push('اسم المؤسسة مطلوب');
    }
    
    if (!data.company_size) {
        errors.push('يرجى اختيار حجم المؤسسة');
    }
    
    if (errors.length > 0) {
        // Show first error
        showMessage(errorMessage, errors[0]);
        return false;
    }
    
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show message function
function showMessage(messageElement, customText = null) {
    if (customText) {
        messageElement.textContent = customText;
    }
    
    messageElement.classList.remove('hidden');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        messageElement.classList.add('hidden');
    }, 5000);
}

// Mobile number formatting
document.getElementById('mobile').addEventListener('input', function(e) {
    // Remove non-numeric characters except +
    let value = e.target.value.replace(/[^\d+]/g, '');
    
    // Ensure it starts with +
    if (!value.startsWith('+')) {
        value = '+' + value;
    }
    
    e.target.value = value;
});

// Country code selection
document.querySelector('select').addEventListener('change', function(e) {
    const mobileInput = document.getElementById('mobile');
    const currentValue = mobileInput.value;
    
    // If mobile input already has a country code, update it
    if (currentValue.startsWith('+')) {
        const numberPart = currentValue.substring(currentValue.indexOf('+') + 1);
        if (numberPart.length > 0) {
            mobileInput.value = e.target.value + numberPart;
        }
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('footer a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation to CTA button
ctaButton.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.05)';
});

ctaButton.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});

// Add form field focus effects
document.querySelectorAll('input, select').forEach(field => {
    field.addEventListener('focus', function() {
        this.parentElement.classList.add('ring-2', 'ring-arab-blue');
    });
    
    field.addEventListener('blur', function() {
        this.parentElement.classList.remove('ring-2', 'ring-arab-blue');
    });
});

// Responsive adjustments
function handleResize() {
    if (window.innerWidth < 768) {
        // Mobile adjustments
        modal.classList.add('p-2');
    } else {
        modal.classList.remove('p-2');
    }
}

window.addEventListener('resize', handleResize);
handleResize(); // Initial call

// Add loading state to form submission
let isSubmitting = false;

trialForm.addEventListener('submit', function(e) {
    if (isSubmitting) {
        e.preventDefault();
        return;
    }
    
    isSubmitting = true;
    
    // Reset after a delay to prevent double submission
    setTimeout(() => {
        isSubmitting = false;
    }, 2000);
});

// Accessibility improvements
document.addEventListener('DOMContentLoaded', function() {
    // Add ARIA labels
    modal.setAttribute('aria-labelledby', 'modal-title');
    modal.setAttribute('aria-describedby', 'modal-description');
    
    // Add role attributes
    modal.setAttribute('role', 'dialog');
    
    // Focus management
    const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstFocusableElement = focusableElements[0];
    const lastFocusableElement = focusableElements[focusableElements.length - 1];
    
    // Trap focus within modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab' && !modal.classList.contains('hidden')) {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusableElement) {
                    e.preventDefault();
                    lastFocusableElement.focus();
                }
            } else {
                if (document.activeElement === lastFocusableElement) {
                    e.preventDefault();
                    firstFocusableElement.focus();
                }
            }
        }
    });
});
