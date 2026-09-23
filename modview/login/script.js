const username = document.getElementById("username");
const password = document.getElementById("password");
const params = new URLSearchParams(window.location.search);
let redirect = params.get("r");
if (redirect == undefined) {
    redirect = linkFor("modview/", true)
}

function login() {
    document.getElementById("error").innerHTML = "";
    postRequest("modview/v2/login/", {
        username: username.value,
        password: password.value
    }, (res) => {
        if (res.success) {
            localStorage.setItem("key", res.data.lhash);
            handleRedirect(redirect, "_replace");
        } else {
            document.getElementById("error").innerHTML = res.message;
        }
    });
}

if (localStorage.getItem("key")) {
    postRequest("modview/v2/keystatus/", {
        hash: localStorage.getItem("key"),
    }, (res) => {
        if (res.success) {
            handleRedirect(redirect, "_replace");
        }
    });
}