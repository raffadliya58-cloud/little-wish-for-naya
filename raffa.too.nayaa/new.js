
/* =================================
   PENGATURAN LAYER
================================= */

let currentLayer = 1;
let previousMainLayer = 3;

const totalLayers = 6;


// Menyembunyikan semua halaman
function hideAllLayers() {

    document.querySelectorAll(".layer").forEach(layer => {
        layer.classList.remove("active");
    });

}


// Mengatur progress bar
function updateProgress(number) {

    const progressBar = document.getElementById("progressBar");

    if (progressBar) {
        progressBar.style.width =
            (number / totalLayers * 100) + "%";
    }

}


// Berpindah halaman
function showLayer(number) {

    const selectedLayer =
        document.getElementById("layer" + number);

    if (!selectedLayer) return;

    hideAllLayers();

    selectedLayer.classList.add("active");

    currentLayer = number;

    updateProgress(number);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (number === 6) {
        createFirework();
        createFirework();
        createFirework();
    }

}


/* =================================
   NAVIGASI KARTU WISH
================================= */

// Membuka halaman khusus setiap kartu
function openWish(wishName) {

    const detailPage =
        document.getElementById("wish-" + wishName);

    if (!detailPage) return;

    previousMainLayer = currentLayer;

    hideAllLayers();

    detailPage.classList.add("active");

    // Progress tetap berada di bagian Wishes
    updateProgress(3);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createFirework();

}


// Kembali ke halaman empat kartu
function closeWish() {

    showLayer(previousMainLayer || 3);

}


/* =================================
   SECRET MESSAGE
================================= */

// Menampilkan pesan rahasia
function revealSecret() {

    const secret =
        document.getElementById("secretCard");

    if (!secret) return;

    secret.classList.toggle("show");

    if (secret.classList.contains("show")) {

        secret.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        createFirework();
        createFirework();

    }

}


/* =================================
   MENGULANG WEBSITE
================================= */

function restartWebsite() {

    const secret =
        document.getElementById("secretCard");

    if (secret) {
        secret.classList.remove("show");
    }

    showLayer(1);

}


/* =================================
   BACKGROUND MUSIC
================================= */

const music =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");

let musicPlaying = false;
let youtubePlayer = null;
let youtubePlayerReady = false;
let youtubePlayerPending = false;
let youtubeApiLoading = false;
let localMusicAvailable = null;


// Mengaktifkan dan menghentikan musik
async function toggleMusic() {

    if (!musicButton) return;

    if (!musicPlaying) {

        const hasLocalMusic = await checkLocalMusic();

        if (hasLocalMusic && music) {
            try {
                await music.play();
                musicPlaying = true;
                musicButton.textContent = "♫";
                musicButton.classList.add("playing");
            } catch (error) {
                alert("Browser lagi ngeblokir musiknya. Coba klik tombolnya sekali lagi ya.");
            }
            return;
        }

        startYouTubeMusic();

    } else {

        if (music) music.pause();
        if (youtubePlayerReady) youtubePlayer.pauseVideo();

        musicPlaying = false;

        musicButton.textContent = "♪";
        musicButton.classList.remove("playing");

    }

}


async function checkLocalMusic() {

    if (localMusicAvailable !== null) return localMusicAvailable;

    for (const fileName of ["perfect-ed-sheeran.mp3", "music.mp3"]) {
        try {
            const response = await fetch(fileName, { method: "HEAD" });
            if (response.ok) {
                if (music) music.querySelectorAll("source").forEach(() => {});
                localMusicAvailable = true;
                return true;
            }
        } catch (error) {
            continue;
        }
    }

    localMusicAvailable = false;
    return false;

}


function startYouTubeMusic() {

    youtubePlayerPending = true;

    if (youtubePlayerReady) {
        youtubePlayer.playVideo();
        musicPlaying = true;
        musicButton.textContent = "♫";
        musicButton.classList.add("playing");
        return;
    }

    if (!youtubeApiLoading) {
        youtubeApiLoading = true;
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(script);
    }

}


window.onYouTubeIframeAPIReady = function () {

    youtubePlayer = new YT.Player("youtubeMusicPlayer", {
        height: "1",
        width: "1",
        videoId: "2Vv-BfVoq4g",
        playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            modestbranding: 1,
            playlist: "2Vv-BfVoq4g",
            rel: 0
        },
        events: {
            onReady(event) {
                youtubePlayerReady = true;
                if (youtubePlayerPending) {
                    event.target.playVideo();
                    musicPlaying = true;
                    musicButton.textContent = "♫";
                    musicButton.classList.add("playing");
                }
            }
        }
    });

};


/* =================================
   FIREWORKS ANIMATION
================================= */

const canvas =
    document.getElementById("fireworks");

const ctx = canvas ?
    canvas.getContext("2d") : null;

let particles = [];


// Menyesuaikan ukuran canvas
function resizeCanvas() {

    if (!canvas || !ctx) return;

    const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width =
        window.innerWidth * ratio;

    canvas.height =
        window.innerHeight * ratio;

    canvas.style.width =
        window.innerWidth + "px";

    canvas.style.height =
        window.innerHeight + "px";

    ctx.setTransform(
        ratio, 0, 0, ratio, 0, 0
    );

}


// Membuat efek kembang api
function createFirework() {

    if (!canvas || !ctx) return;

    const x =
        Math.random() * window.innerWidth;

    const y =
        Math.random() * window.innerHeight * 0.65;

    const colors = [
        "#E8CB91",
        "#E9AFC4",
        "#C7A5F5",
        "#FFFFFF",
        "#A77BBE"
    ];

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 40; i++) {

        const angle =
            Math.random() * Math.PI * 2;

        const speed =
            Math.random() * 3 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            alpha: 1,

            color: color

        });

    }

}


// Animasi kembang api
function animateFireworks() {

    if (!canvas || !ctx) return;

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach((particle, index) => {

        particle.x += particle.vx;

        particle.y += particle.vy;

        particle.alpha -= 0.012;

        particle.vy += 0.025;

        ctx.globalAlpha =
            Math.max(particle.alpha, 0);

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            2,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (particle.alpha <= 0) {

            particles.splice(index, 1);

        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}


/* =================================
   MENJALANKAN ANIMASI
================================= */

if (canvas && ctx) {

    resizeCanvas();

    window.addEventListener(
        "resize",
        resizeCanvas
    );

    animateFireworks();

    createFirework();

    // Kembang api muncul secara berkala
    setInterval(() => {

        if (Math.random() > 0.3) {
            createFirework();
        }

    }, 2500);

}
