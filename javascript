// Typing effect
const words = ["Frontend Developer", "Full Stack Developer", "UI/UX Designer"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;
const typing = document.querySelector(".typing");

function type() {
  if (i < words.length) {
    if (!isDeleting && j <= words[i].length) {
      currentWord = words[i].substring(0, j++);
      typing.textContent = currentWord;
    }

    if (isDeleting && j >= 0) {
      currentWord = words[i].substring(0, j--);
      typing.textContent = currentWord;
    }

    if (j == words[i].length) {
      isDeleting = true;
    }

    if (isDeleting && j === 0) {
      isDeleting = false;
      i++;
      if (i === words.length) i = 0;
    }
  }
  setTimeout(type, isDeleting ? 80 : 150);
}
type();

// Animate progress bars
window.addEventListener("scroll", () => {
  document.querySelectorAll(".progress span").forEach(span => {
    const width = span.getAttribute("data-width");
    if (span.getBoundingClientRect().top < window.innerHeight) {
      span.style.width = width;
    }
  });
});
const storedEmail = localStorage.getItem("userEmail");
const storedPassword = localStorage.getItem("userPassword");

if (email === storedEmail && password === storedPassword) {
  localStorage.setItem("loggedIn", "true");
  window.location.href = "index.html"; // portfolio
} else {
  alert("Invalid login details!");
}

// Animate circles
window.addEventListener("scroll", () => {
  document.querySelectorAll(".circle").forEach(circle => {
    const value = circle.getAttribute("data-value");
    if (circle.getBoundingClientRect().top < window.innerHeight) {
      circle.style.background = `conic-gradient(#4d5bf9 ${value * 3.6}deg, #cadcff ${value * 3.6}deg)`;
    }
  });
});
alert("Welcome " + fullname + "!");
window.location.href = "index.html";
window.location.href = "portofolio/index.html";
// Login function
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Get stored user
    let storedEmail = localStorage.getItem("userEmail");
    let storedPassword = localStorage.getItem("userPassword");
    let fullName = localStorage.getItem("fullName");

    if (email === storedEmail && password === storedPassword) {
        alert("Welcome " + fullName + "!");
        localStorage.setItem("loggedInUser", fullName);
        window.location.href = "index.html"; // ✅ go to homepage
    } else {
        alert("Invalid login details");
    }
}
// Logout function
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html"; // ✅ go to login page
    alert("You have been logged out.");
}
// Check if user is logged in
window.onload = function() {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) {
        window.location.href = "login.html"; // ✅ go to login page
    } else {
        document.getElementById("welcomeMessage").innerText = `Welcome, ${loggedInUser}!`;
    }
};
// ================= REGISTRATION =================
function registerUser(event) {
    event.preventDefault();

    let fullName = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (fullName && email && password) {
        localStorage.setItem("fullName", fullName);
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);

        alert("Registration successful! You can now login.");
        window.location.href = "login.html"; // go to login page
    } else {
        alert("Please fill in all fields!");
    }
}

// ================= LOGIN =================
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let storedEmail = localStorage.getItem("userEmail");
    let storedPassword = localStorage.getItem("userPassword");
    let fullName = localStorage.getItem("fullName");

    if (email === storedEmail && password === storedPassword) {
        alert("Welcome " + fullName + "!");
        localStorage.setItem("loggedInUser", fullName);
        window.location.href = "index.html"; // go to homepage
    } else {
        alert("Invalid login details. Try again!");
    }
}

// ================= CHECK LOGIN ON HOMEPAGE =================
window.onload = function () {
    let user = localStorage.getItem("loggedInUser");
    if (user && document.getElementById("welcomeUser")) {
        document.getElementById("welcomeUser").textContent = "Welcome, " + user + " 👋";
    }
};
// ================= REGISTER =================
document.addEventListener("DOMContentLoaded", function () {
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const fullname = document.getElementById("fullname").value;
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;

            if (fullname && email && password) {
                localStorage.setItem("fullname", fullname);
                localStorage.setItem("email", email);
                localStorage.setItem("password", password);

                alert("Registration successful! Now login.");
                window.location.href = "login.html";
            } else {
                alert("Please fill all fields");
            }
        });
    }

    // ================= LOGIN =================
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = document.getElementById("loginEmail").value;
            const password = document.getElementById("loginPassword").value;

            const storedEmail = localStorage.getItem("email");
            const storedPassword = localStorage.getItem("password");
            const fullname = localStorage.getItem("fullname");

            if (email === storedEmail && password === storedPassword) {
                alert("Welcome " + fullname + "!");
                localStorage.setItem("loggedInUser", fullname);
                window.location.href = "index.html";
            } else {
                alert("Invalid login details");
            }
        });
    }

    // ================= HOME PAGE (index.html) =================
    const userDisplay = document.getElementById("userDisplay");
    if (userDisplay) {
        const loggedInUser = localStorage.getItem("loggedInUser");
        if (!loggedInUser) {
            window.location.href = "login.html"; // If not logged in, redirect
        } else {
            userDisplay.textContent = loggedInUser; // Show user’s fullname
        }
    }
});

// ================= LOGOUT =================
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
// ================= REGISTRATION =================
function registerUser(event) {
    event.preventDefault();

    let fullName = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (fullName && email && password) {
        localStorage.setItem("fullname", fullName);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        alert("Registration successful! You can now login.");
        window.location.href = "login.html";
    } else {
        alert("Please fill in all fields!");
    }
}

// ================= LOGIN =================
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");
    let fullname = localStorage.getItem("fullname");

    if (email === storedEmail && password === storedPassword) {
        alert("Welcome " + fullname + "!");
        localStorage.setItem("loggedInUser", fullname); // save login session
        window.location.href = "index.html"; // go to portfolio
    } else {
        alert("Invalid login details. Try again!");
    }
}

// ================= CHECK LOGIN ON HOMEPAGE =================
window.addEventListener("DOMContentLoaded", () => {
    const userDisplay = document.getElementById("userDisplay");
    if (userDisplay) {
        const loggedInUser = localStorage.getItem("loggedInUser");
        if (!loggedInUser) {
            window.location.href = "login.html"; // not logged in → back to login
        } else {
            userDisplay.textContent = "Welcome, " + loggedInUser + " 👋";
        }
    }
});

// ================= LOGOUT =================
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    alert("You have been logged out.");
    window.location.href = "login.html";
}
