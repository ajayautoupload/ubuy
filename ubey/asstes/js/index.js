 // ----- TAB SWITCH -----
    const btnLogin = document.getElementById('btnLogin');
    const btnSignup = document.getElementById('btnSignup');
    const cardTitle = document.getElementById('cardTitle');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    function showLogin() {
      btnLogin.classList.replace('btn-outline-secondary', 'btn-primary');
      btnSignup.classList.replace('btn-primary', 'btn-outline-secondary');
      loginForm.classList.add('show'); loginForm.classList.remove('d-none');
      signupForm.classList.remove('show'); signupForm.classList.add('d-none');
      cardTitle.textContent = 'Welcome back';
    }

    function showSignup() {
      btnSignup.classList.replace('btn-outline-secondary', 'btn-primary');
      btnLogin.classList.replace('btn-primary', 'btn-outline-secondary');
      signupForm.classList.add('show'); signupForm.classList.remove('d-none');
      loginForm.classList.remove('show'); loginForm.classList.add('d-none');
      cardTitle.textContent = 'Create your account';
    }

    btnLogin.addEventListener('click', showLogin);
    btnSignup.addEventListener('click', showSignup);

    // ----- TOGGLE PASSWORD / OTP -----
    function toggleRow(btnId, showRowSelector, hideRowSelector) {
      const btn = document.getElementById(btnId);
      btn.addEventListener('click', () => {
        const showRow = document.querySelector(showRowSelector);
        const hideRow = document.querySelector(hideRowSelector);
        const showing = showRow.style.display !== 'block';
        showRow.style.display = showing ? 'block' : 'none';
        hideRow.style.display = showing ? 'none' : 'block';
        btn.textContent = showing ? 'Use Password' : 'Use OTP';
      });
    }

    toggleRow('loginToggleOTP', '.login-otp-row', '.login-password-row');
    toggleRow('signupTogglePassword', '.signup-password-row', '.signup-otp-row');

    // ----- SHOW/HIDE PASSWORD -----
    function togglePassword(btnId, inputId) {
      const btn = document.getElementById(btnId);
      const input = document.getElementById(inputId);
      btn.addEventListener('click', () => {
        if (input.type === 'password') { input.type = 'text'; btn.textContent = 'Hide'; }
        else { input.type = 'password'; btn.textContent = 'Show'; }
      });
    }

    togglePassword('loginShowPassword', 'loginPassword');
    togglePassword('signupShowPassword', 'signupPassword');

    // ----- SIMULATE OTP -----
    function simulateOTP(btnId, inputId) {
      const btn = document.getElementById(btnId);
      const input = document.getElementById(inputId);
      btn.addEventListener('click', () => {
        const otp = Math.floor(100000 + Math.random() * 900000);
        input.value = otp;
        btn.textContent = 'Sent';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = 'Get OTP';
          btn.disabled = false;
        }, 5000);
        alert('OTP (simulated): ' + otp);
      });
    }

    simulateOTP('loginGetOTP', 'loginOTP');
    simulateOTP('signupGetOTP', 'signupOTP');

    // ----- FORM VALIDATION -----
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail');
      if (!email.value.includes('@')) { alert('Enter valid email'); return; }
      const passwordRowVisible = document.querySelector('.login-password-row').style.display === 'block';
      if (passwordRowVisible) {
        const pw = document.getElementById('loginPassword').value;
        if (pw.length < 6) { alert('Password must be 6+ chars'); return; }
      } else {
        const otp = document.getElementById('loginOTP').value;
        if (otp.length < 5) { alert('Enter valid OTP'); return; }
      }
      alert('Login success (demo)');
      loginForm.reset();
      showLogin();
    });

    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('signupEmail');
      if (!email.value.includes('@')) { alert('Enter valid email'); return; }
      if (!document.getElementById('signupRecaptcha').checked) { alert('Confirm reCAPTCHA'); return; }
      const passwordVisible = document.querySelector('.signup-password-row').style.display === 'block';
      if (passwordVisible) {
        const pw = document.getElementById('signupPassword').value;
        if (pw.length < 6) { alert('Password must be 6+ chars'); return; }
      } else {
        const otp = document.getElementById('signupOTP').value;
        if (otp.length < 5) { alert('Enter valid OTP'); return; }
      }
      alert('Signup success (demo)');
      signupForm.reset();
      showLogin();
    });

    // Show login by default
    showLogin();
