const bgLrg = document.getElementById("landingBgIMG");
setTimeout(() => {bgLrg.src = "./images/bg_" + Math.floor(Math.random() * 19) + ".png";}, 50);
bgLrg.onload = () => {bgLrg.style.visibility = "visible"};

const navbar = document.getElementById("navbar");

const landingContent = document.getElementById("landingContent");

function onScroll() {
    const scrollY = window.scrollY;

    navbar.classList.toggle("scrolled", scrollY > 60);

    landingContent.style.transform = `translateY(${scrollY * 0.22}px)`;
    landingContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.7));
}

window.addEventListener("scroll", onScroll, { passive: true });

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
    if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
    }
    });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

function toggleAbout() {
    const extra = document.getElementById("aboutExtra");
    const arrow = document.getElementById("readMoreArrow");
    const btn = document.getElementById("readMoreBtn");
    const isOpen = extra.classList.toggle("open");
    arrow.style.transform = isOpen ? "rotate(90deg)" : "";
    btn.childNodes[0].textContent = isOpen ? "Read Less " : "Read More ";
}

const carouselImages = ["./images/events/twevent.png", "./images/events/lfevent.png", "./images/events/vevent.png", "./images/events/pevent.png"];
let carouselIndex = 0;

setInterval(() => {
    for (let i = 0; i < 4; i++) {
        document.getElementById("cimgc" + i).style.animation = "trans-avis-" + i +" 1s ease-in-out forwards";
    }
    setTimeout(() => {
        carouselIndex++;
        if (carouselIndex == carouselImages.length) carouselIndex = 0;
        let ci = carouselIndex;
        for (let i = 0; i < 4; i++) {
            document.getElementById("cimgc" + i).style.animation = "none";
            document.getElementById("cimg" + i).src = carouselImages[ci];
            ci++;
            if (ci == carouselImages.length) ci = 0;
        }
    }, 1000);
}, 5000);

externalGetRequest("https://discord.com/api/v10/invites/nusrfCkHDZ?with_counts=true&with_expiration=true", (res) => {
    if (res.approximate_member_count) {
        document.getElementById("online-count").innerHTML = res.approximate_presence_count + " Online";
        document.getElementById("member-count").innerHTML = res.approximate_member_count + " Members";
    }
})

const canvas = document.getElementById("support-canvas");
const ctx = canvas.getContext("2d");
let fontSize = 20;

const canvasResize = () => {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    fontSize = Math.floor(canvas.width / 15);
}
window.addEventListener("resize", canvasResize);
canvasResize();

let supporterInfo = [];
const addedFonts = [];

internalGetRequest("supporters.json", {}, res => supporterInfo = JSON.parse(res));

function animate(dt) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = "center";
    if (supporterInfo.length == 0) {
        ctx.fillStyle = "#ffffff";
        ctx.font = fontSize + "px Bebas Neue";
        ctx.fillText("No Supporters Here Yet :(", canvas.width / 2, canvas.height / 2, canvas.width);
    } else {
        const lineGap = fontSize;
        let cur = (canvas.height / 2) - (lineGap * supporterInfo.length) / 2;
        ctx.fillStyle = "#ffffff";
        ctx.font = fontSize + "px Bebas Neue";
        ctx.fillText("Supporters:", canvas.width / 2, cur, canvas.width);
        cur += lineGap;
        for (let i = 0; i < supporterInfo.length; i++) {
            if (supporterInfo[i].color != undefined) {
                ctx.fillStyle = supporterInfo[i].color;
            } else {
                ctx.fillStyle = "#ffffff";
            }
            if (supporterInfo[i].font != undefined) {
                if (!addedFonts.includes(supporterInfo[i].font.uri)) {
                    addedFonts.push(supporterInfo[i].font.uri);
                    let link = document.createElement("link");
                    link.rel = "stylesheet";
                    link.href = supporterInfo[i].font.uri;
                    document.getElementsByTagName("head")[0].appendChild(link);
                }
                ctx.font = fontSize + "px " + supporterInfo[i].font.canon;
            } else {
                ctx.font = fontSize + "px Bebas Neue";
            }
            ctx.fillText(supporterInfo[i].name, canvas.width / 2, cur, canvas.width);
            cur += lineGap;
        }
    }
    requestAnimationFrame(animate);
}
animate();