$(document).ready(function () {
    $('#registrationForm').on('submit', function (e) {
        e.preventDefault();

        // Clear previous errors
        $('.text-danger').text('');

        let isValid = true;
        const username = $('#Username').val().trim();
        const email = $('#Email').val().trim();
        const password = $('#Password').val();
        const confirmPassword = $('#ConfirmPassword').val();

        // Validate Username
        if (!username) {
            $('#usernameError').text('Username is required');
            isValid = false;
        }

        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            $('#emailError').text('Email is required');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            $('#emailError').text('Please enter a valid email address');
            isValid = false;
        }

        // Validate Password
        if (!password) {
            $('#passwordError').text('Password is required');
            isValid = false;
        } else if (password.length < 6) {
            $('#passwordError').text('Password must be at least 6 characters');
            isValid = false;
        }

        // Validate Confirm Password
        if (!confirmPassword) {
            $('#confirmPasswordError').text('Please confirm your password');
            isValid = false;
        } else if (password !== confirmPassword) {
            $('#confirmPasswordError').text('Passwords do not match');
            isValid = false;
        }

        if (isValid) {
            submitForm();
        }
    });

    function submitForm() {
        const formData = {
            Username: $('#Username').val().trim(),
            Email: $('#Email').val().trim(),
            Password: $('#Password').val(),
            ConfirmPassword: $('#ConfirmPassword').val()
        };

        $.ajax({
            url: '/Registration/Register',
            type: 'POST',
            data: formData,
            success: function (response) {
                if (response.success) {
                    // Show success message
                    $('#successMessage').text(response.message).show();
                    $('#registrationForm')[0].reset();

                    // Optionally use alert
                    alert('Registration successful!');
                } else {
                    alert('Registration failed: ' + response.message);
                }
            },
            error: function () {
                alert('An error occurred during registration');
            }
        });
    }

    // Real-time validation (optional enhancement)
    $('#Username').on('blur', function () {
        if (!$(this).val().trim()) {
            $('#usernameError').text('Username is required');
        } else {
            $('#usernameError').text('');
        }
    });

    $('#Email').on('blur', function () {
        const email = $(this).val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            $('#emailError').text('Email is required');
        } else if (!emailRegex.test(email)) {
            $('#emailError').text('Please enter a valid email address');
        } else {
            $('#emailError').text('');
        }
    });

    $('#Password').on('blur', function () {
        const password = $(this).val();

        if (!password) {
            $('#passwordError').text('Password is required');
        } else if (password.length < 6) {
            $('#passwordError').text('Password must be at least 6 characters');
        } else {
            $('#passwordError').text('');
        }
    });

    $('#ConfirmPassword').on('blur', function () {
        const confirmPassword = $(this).val();
        const password = $('#Password').val();

        if (!confirmPassword) {
            $('#confirmPasswordError').text('Please confirm your password');
        } else if (password !== confirmPassword) {
            $('#confirmPasswordError').text('Passwords do not match');
        } else {
            $('#confirmPasswordError').text('');
        }
    });
});