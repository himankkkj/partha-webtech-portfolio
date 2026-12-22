function validate_login() {
    var uname = document.getElementById("uname");
    var pass = document.getElementById("pass");

    if (validate_name(uname)) {
        if (validate_password(pass, 5, 10)) {
            document.getElementById("login").style.display = "none";
            document.getElementById("homepage").style.display = "block";
            document.getElementById("welcome").textContent = "Login successful! Welcome, " + uname.value + ".";
        }
    }
    return false; // never reload the page
}

function validate_name(uname) {
    var umatch = /^[a-zA-Z]+$/;
    if (uname.value.match(umatch)) {
        return true;
    }
    show("login_msg", "Invalid username: use letters only.");
    return false;
}

function validate_password(pass, min, max) {
    if (pass.value.length > max || pass.value.length < min) {
        show("login_msg", "Invalid password: length must be between " + min + " and " + max + " characters.");
        return false;
    }
    return true;
}

function summary() {
    var food = document.querySelector('input[name="food"]:checked');
    var net = document.querySelector('input[name="int"]:checked');
    if (!food || !net) {
        show("feedback_msg", "Please choose an option for both Food and Internet.");
        return false;
    }
    document.getElementById("feedback").style.display = "none";
    document.getElementById("feedback_summary").style.display = "block";
    document.getElementById("summary_text").textContent =
        "Food: " + food.value + ", Internet: " + net.value + ".";
    return false;
}

// shows an error message under the form (instead of alert)
function show(id, text) {
    document.getElementById(id).textContent = text;
}
