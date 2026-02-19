const canvas = document.getElementById("scratch");
const ctx = canvas.getContext("2d");

const heart = document.querySelector(".heart");

window.onload = () => {

    canvas.width = heart.offsetWidth;
    canvas.height = heart.offsetHeight;

    // heart-shaped scratch image load
    const img = new Image();
    img.src = "assets/scratch.png";

    img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "destination-out";
        autoScratch70(); // ✅ replaced
    };

};

/* ===== AUTO SCRATCH 70% ===== */

let scratched = 0;
const targetScratch = 0.7; // 70%

function autoScratch70(){

    const totalSpots = 120; // total scratch density
    const spotsPerFrame = 6;

    function scratchFrame(){

        for(let i=0;i<spotsPerFrame;i++){
            let x = Math.random() * canvas.width;
            let y = Math.random() * canvas.height;
            let r = 18 + Math.random() * 22;

            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        scratched += spotsPerFrame / totalSpots;

        if(scratched < targetScratch){
            requestAnimationFrame(scratchFrame);
        }else{
            startConfetti(); // keep your original trigger
        }
    }

    scratchFrame();
}


/* ===== CONFETTI ===== */

const confetti = document.getElementById("confetti");
const cctx = confetti.getContext("2d");

confetti.width = window.innerWidth;
confetti.height = window.innerHeight;

let pieces=[];

function startConfetti(){

    confetti.style.opacity=1;

    for(let i=0;i<150;i++){
        pieces.push({
            x:Math.random()*confetti.width,
            y:-10,
            s:Math.random()*6+3,
            v:Math.random()*3+2
        });
    }

    animate();

    setTimeout(()=>{
        confetti.style.opacity=0;
    },4000);
}

function animate(){

    cctx.clearRect(0,0,confetti.width,confetti.height);

    pieces.forEach(p=>{
        p.y+=p.v;
        cctx.fillStyle="gold";
        cctx.fillRect(p.x,p.y,p.s,p.s);
    });

    requestAnimationFrame(animate);
}
