const urlLoc = "https://solarflareciv.com/"
// const urlLoc = "H:/Emberfall/Client/";
const appendIndex = false;
function linkFor(page, index) {
    return urlLoc + page + ((appendIndex && index) ? "index.html" : "");
}
function handleRedirect(url, target) {
    if (target == "_replace") {
        window.location.replace(url);
    } else {
        window.open(url, target);
    }
}
function footerBuilder(columns) {
    const footer = document.getElementById("footer");
    if (footer != undefined) {
        let str = 
            `<div class="footer-inner">
              <div class="footer-top">
                <div>
                  <div class="footer-brand-name">
                  <img src="` + linkFor("images/logo_ext.png", false) + `" style="width:250px; margin: -7px;">
                  </div>
                  <p class="footer-tagline">Solarflare Events:<br>Dedicated to the experience.</p>
                  <a href="#">Privacy Policy</a>
                </div>`;
        for (let i = 0; i < columns.length; i++) {
            const column = columns[i];
            str += 
            `<div class="footer-col">
                <h4>` + column.header + `</h4>
                <ul class="footer-links">`;
            for (let n = 0; n < column.entries.length; n++) {
                str += 
                `<li><a href="` + column.entries[n].url + `" ` + (column.entries[n].disabled ? `style="opacity:0.4;" ` : ``) + (column.entries[n].newtab ? `target="_blank"` : ``) + `>` + column.entries[n].display + `</a></li>`;
            }
            str += 
                `</ul>
            </div>`;
        }
        str += 
            `</div>
            <div class="footer-bottom">
            <p>© 2026 <span>Solarflare Events</span>. All rights reserved.</p>
            <p>Website made by SpaxxV</p>
            </div>
        </div>`;
        footer.innerHTML = str;
    }
}

footerBuilder([
    {   
        header: "Navigate", 
        entries: [
            {display: "Events", url: linkFor("applications/", true)},
            {display: "About Us", url: linkFor("", true) + "#about"},
            {display: "Support Us", url: linkFor("", true) + "#support"},
            {display: "Staff", url: linkFor("", true) + "#staff"},
            {display: "Discord", url: "https://discord.gg/solarflareciv", newtab: true}
        ]
    },
    {
        header: "Follow Us", 
        entries: [
            {display: "Youtube (Coming Soon)", url: "", disabled: true, newtab: true},
            {display: "Patreon (Coming Soon)", url: "", disabled: true, newtab: true},
            {display: "Twitter (Coming Soon)", url: "", disabled: true, newtab: true},
            {display: "Instagram (Coming Soon)", url: "", disabled: true, newtab: true},
            {display: "Tiktok (Coming Soon)", url: "", disabled: true, newtab: true}
        ]
    }
]);