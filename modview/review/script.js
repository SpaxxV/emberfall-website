const params = new URLSearchParams();
const querystring = new URLSearchParams(window.location.search).toString();
let target = linkFor("modview/review/", true);
if (querystring.length > 0) target += "?" + querystring;
params.append("r", target);

if (!localStorage.getItem("key")) {
    handleRedirect(linkFor("modview/login/", true) + "?" + params.toString(), "_replace");
} else {
    postRequest("modview/v2/keystatus/", {
        hash: localStorage.getItem("key"),
    }, (res) => {
        if (!res.success) {
            handleRedirect(linkFor("modview/login/", true) + "?" + params.toString(), "_replace");
        } else {
            downloadModviewJS();
        }
    });
}

function downloadModviewJS() {
    internalGetRequest("restricted/scripts/review.html", {
        apikey: localStorage.getItem("key")
    }, (res) => {
        document.getElementById("bodyElem").innerHTML = res;

        internalGetRequest("restricted/scripts/review.js?t=" + Date.now(), {
            apikey: localStorage.getItem("key")
        }, (res) => {
            const script = document.createElement("script");
            script.type = "text/javascript";
            script.textContent = res;

            document.head.appendChild(script);
        });
    });
}