  const form = document.getElementById('contactForm');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

   
    const errors = form.querySelectorAll('.error-message');
    errors.forEach(error => (error.style.display = 'none'));

    let valid = true;

 
    const fullname = form.fullname.value.trim();
    if (fullname === '') {
      document.getElementById('errorFullname').style.display = 'block';
      valid = false;
    }

   
    const email = form.email.value.trim();
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (email === '' || !emailPattern.test(email)) {
      document.getElementById('errorEmail').style.display = 'block';
      valid = false;
    }

    const subject = form.subject.value.trim();
    if (subject === '') {
      document.getElementById('errorSubject').style.display = 'block';
      valid = false;
    }

 
    const message = form.message.value.trim();
    if (message === '') {
      document.getElementById('errorMessage').style.display = 'block';
      valid = false;
    }

    if (valid) {
      alert('Form submitted successfully!');
      form.reset();
    }
  });
