// // Login Form Handler
// const loginForm = document.getElementById('loginForm');
// const usernameInput = document.getElementById('username');
// const passwordInput = document.getElementById('password');
// const forgotPasswordLink = document.querySelector('.forgot-password-link');

// // Handle Form Submission
// loginForm.addEventListener('submit', function (e) {
//     e.preventDefault();

//     const username = usernameInput.value.trim();
//     const password = passwordInput.value;

//     // Validation
//     if (!username || !password) {
//         alert('Please enter both username and password');
//         return;
//     }

//     if (username.length < 3) {
//         alert('Username must be at least 3 characters long');
//         return;
//     }

//     if (password.length < 6) {
//         alert('Password must be at least 6 characters long');
//         return;
//     }

//     // Simulate Login (In a real application, this would send data to a server)
//     console.log('[v0] Login attempt with username:', username);
//     alert(`Login successful! Welcome, ${username}!`);

//     // Redirect to dashboard
//     window.location.href = 'index.html';
// });

// // Handle Forgot Password Link
// forgotPasswordLink.addEventListener('click', function (e) {
//     e.preventDefault();
//     console.log('[v0] Forgot password link clicked');
//     alert('Password recovery functionality would be implemented here. An email would be sent to your registered email address.');
// });

// // Clear error states on input
// usernameInput.addEventListener('focus', function () {
//     this.style.borderColor = '#e0e0e0';
// });

// passwordInput.addEventListener('focus', function () {
//     this.style.borderColor = '#e0e0e0';
// });

// // Optional: Add Enter key support for login
// passwordInput.addEventListener('keypress', function (e) {
//     if (e.key === 'Enter') {
//         loginForm.dispatchEvent(new Event('submit'));
//     }
// });


const TOKEN_URL = "https://edu-api.havirkesht.ir/token";

document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Please enter username and password");
    return;
  }

  try {
    const formData = new URLSearchParams();
    formData.append("grant_type", "password");
    formData.append("username", username);
    formData.append("password", password);
    formData.append("scope", "");
    formData.append("client_id", "string");
    formData.append("client_secret", "string");

    const response = await fetch(TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: formData
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Server response:", errorText);
      throw new Error("Authentication failed");
    }

    const data = await response.json();

    if (data.access_token) {
      localStorage.setItem("authToken", data.access_token);
      window.location.href = "index.html";
    } else {
      throw new Error("خطا در برقراری ارتباط.");
    }

  } catch (error) {
    console.error("Login error:", error);
    alert("رمز عبور یا نام کاربری اشتباه است.");
  }
});
