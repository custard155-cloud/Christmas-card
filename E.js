function nextPage() {
  const pages = document.querySelectorAll(".page");
  const current = [...pages].findIndex(p => p.classList.contains("active"));

  if (current < pages.length - 1) {
    pages[current].classList.remove("active");
    pages[current + 1].classList.add("active");

    // Fireworks on Slide 4 only
    if (current + 1 === 3) {
      const fw = document.querySelector(".fireworks");
      fw.querySelectorAll("span").forEach(s => {
        s.style.animation = "none";
        s.offsetHeight;
        s.style.animation = "";
      });
    }
  }
}

const giftWords = ["You", "Are", "My", "Cutest", "Gift"];
let opened = 0;

function flipFinal(el) {
  if (el.classList.contains("open")) return;
  el.querySelector(".back").textContent = giftWords[opened];
  el.classList.add("open");
  opened++;
  if (opened === 5) setTimeout(nextPage, 1000);
}

function openBook(book) {
  book.classList.toggle("open");
}

/* snow */
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

const flakes = Array.from({length: 60}, () => ({
  x: Math.random()*canvas.width,
  y: Math.random()*canvas.height,
  r: Math.random()*3+1,
  s: Math.random()+0.5
}));

function snow() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "#dbefff";
  flakes.forEach(f=>{
    ctx.beginPath();
    ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
    ctx.fill();
    f.y += f.s;
    if (f.y > canvas.height) {
      f.y = -10;
      f.x = Math.random()*canvas.width;
    }
  });
  requestAnimationFrame(snow);
}
snow();
