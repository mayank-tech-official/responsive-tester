const loadBtn =
document.getElementById("loadBtn");

const urlInput =
document.getElementById("urlInput");

const startupScreen =
document.getElementById("startupScreen");

const iframe =
document.querySelector("iframe");

function loadWebsite(){

    let url =
    urlInput.value.trim();

    if(!url) return;

    if(
        !url.startsWith("http://") &&
        !url.startsWith("https://")
    ){
        url = "https://" + url;
    }

    iframe.src = url;

    startupScreen.style.display =
    "none";

    localStorage.setItem(
        "lastURL",
        url
    );
}

loadBtn.addEventListener(
    "click",
    loadWebsite
);

urlInput.addEventListener(
    "keydown",
    e=>{
        if(e.key==="Enter"){
            loadWebsite();
        }
    }
);

const preview = document.getElementById("preview");

const widthThumb = document.getElementById("widthThumb");
const widthTrack = document.getElementById("widthTrack");

const heightThumb = document.getElementById("heightThumb");
const heightTrack = document.getElementById("heightTrack");

const sizeText = document.getElementById("sizeText");

let width = 1200;
let height = 700;

function updateSize() {

    preview.style.width = width + "px";
    preview.style.height = height + "px";

    sizeText.textContent =
    width + " × " + height;
}

updateSize();

let draggingWidth = false;
let draggingHeight = false;

widthThumb.addEventListener("pointerdown", (e) => {

    draggingWidth = true;

    widthThumb.setPointerCapture(e.pointerId);

});

heightThumb.addEventListener("pointerdown", (e) => {

    draggingHeight = true;

    heightThumb.setPointerCapture(e.pointerId);

});

document.addEventListener("pointermove", (e) => {

    if (draggingWidth) {

        const rect =
        widthTrack.getBoundingClientRect();

        let x =
        e.clientX - rect.left;

        x = Math.max(
            0,
            Math.min(rect.width, x)
        );

        width = Math.round(
            320 +
            (x / rect.width) *
            (2560 - 320)
        );

        widthThumb.style.left =
        x + "px";

        updateSize();
    }

    if (draggingHeight) {

        const rect =
        heightTrack.getBoundingClientRect();

        let y =
        e.clientY - rect.top;

        y = Math.max(
            0,
            Math.min(rect.height, y)
        );

        height = Math.round(
            480 +
            (y / rect.height) *
            (1600 - 480)
        );

        heightThumb.style.top =
        y + "px";

        updateSize();
    }

});

document.addEventListener("pointerup", () => {

    draggingWidth = false;
    draggingHeight = false;

});

window.addEventListener("load", () => {

    const widthPercent =
    (width - 320) /
    (2560 - 320);

    widthThumb.style.left =
    (widthPercent * widthTrack.offsetWidth)
    + "px";

    const heightPercent =
    (height - 480) /
    (1600 - 480);

    heightThumb.style.top =
    (heightPercent * heightTrack.offsetHeight)
    + "px";

});
