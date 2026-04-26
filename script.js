// ----------------------
// 📝 SIGNUP (REGISTER)
// ----------------------
function signup(event) {
    event.preventDefault();

    let user = document.getElementById("newUsername").value;
    let pass = document.getElementById("newPassword").value;

    if (user === "" || pass === "") {
        alert("Fill all fields ✨");
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    alert("Account created 🌸 Now login!");
    window.location.href = "login.html";
}


// ----------------------
// 🔐 LOGIN
// ----------------------
function login(event) {
    event.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let savedUser = localStorage.getItem("username");
    let savedPass = localStorage.getItem("password");

    if (user === savedUser && pass === savedPass) {
        localStorage.setItem("login", "true");
        alert("Welcome 🌷");
        window.location.href = "dashboard.html";
    } else {
        alert("Wrong login 💔");
    }
}


// ----------------------
// 🔒 CHECK LOGIN
// ----------------------
function checkLogin() {
    if (localStorage.getItem("login") !== "true") {
        window.location.href = "login.html";
    }
}


// ----------------------
// 🚪 LOGOUT
// ----------------------
function logout() {
    localStorage.removeItem("login");
    window.location.href = "login.html";
}


// ----------------------
// ✍️ SAVE TEXT
// ----------------------
function saveText() {
    let text = document.getElementById("notes").value;
    localStorage.setItem("notes", text);
    alert("Saved 💾");
}


// ----------------------
// 📖 LOAD TEXT
// ----------------------
function loadText() {
    let saved = localStorage.getItem("notes");
    if (saved) {
        document.getElementById("notes").value = saved;
    }
}


// ----------------------
// 📥 DOWNLOAD
// ----------------------
function downloadText() {
    let text = document.getElementById("notes").value;
    let blob = new Blob([text], { type: "text/plain" });

    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "my_notes.txt";
    a.click();
}


// ----------------------
// ⏱️ TIMER
// ----------------------
let time = 1500;
let timer;

function startTimer() {
    timer = setInterval(() => {
        time--;

        let minutes = Math.floor(time / 60);
        let seconds = time % 60;

        document.getElementById("timer").innerText =
            minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

        if (time <= 0) {
            clearInterval(timer);
            alert("Time's up ⏰");
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timer);
    time = 1500;
    document.getElementById("timer").innerText = "25:00";
}