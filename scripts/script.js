const cursor = document.getElementById("cursor");

let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  currentX += (mouseX - currentX) * 0.2;
  currentY += (mouseY - currentY) * 0.2;
  cursor.style.left = `${currentX}px`;
  cursor.style.top = `${currentY}px`;
  requestAnimationFrame(animate);
}

animate();

document.querySelectorAll("a, button").forEach(link => {
  link.addEventListener("mouseenter", () => {
    cursor.classList.add("hover-link");
  });
  link.addEventListener("mouseleave", () => {
    cursor.classList.remove("hover-link");
  });
});

lottie.loadAnimation({
    container: document.getElementById('mouseScroll'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: '/images/Scroll-Down.json'
  });

// Timeline

const section = document.querySelector(".career-timeline-horizontal");
const progressBar = section.querySelector(".timeline-progress");
const points = section.querySelectorAll(".timeline-point");
const detailsContainer = section.querySelector(".timeline-details");

// Cria divs de detalhe correspondentes aos pontos
points.forEach(point => {
  const detail = document.createElement("div");
  detail.classList.add("timeline-detail");
  detail.innerHTML = `<span class="year">${point.dataset.year}</span>
                      <h3>${point.dataset.title}</h3>
                      <p>${point.dataset.company}</p>`;
  detailsContainer.appendChild(detail);
});

const detailItems = detailsContainer.querySelectorAll(".timeline-detail");

// Função de animação proporcional com pontos coloridos
function animateTimeline() {
  progressBar.style.transition = "none";
  progressBar.style.width = "0%";

  let start = null;
  const duration = 2000; // duração total da animação em ms

  function step(timestamp) {
    if (!start) start = timestamp;
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1); // 0 -> 1

    // Preenche a barra proporcionalmente
    progressBar.style.width = `${progress * 100}%`;
    const filledWidth = progressBar.offsetWidth;

    // Ativa os pontos e detalhes quando a barra alcança cada ponto
    points.forEach((point, i) => {
      const pointX = point.offsetLeft;

      if (filledWidth >= pointX) {
        // Ativa detalhe
        if (!detailItems[i].classList.contains("active")) {
          detailItems[i].classList.add("active");
        }
        // Colore o ponto
        if (!point.classList.contains("active")) {
          point.classList.add("active");
          point.style.background = "#ff0055"; // cor da barra preenchida
        }
      }
    });

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

// Reset da timeline
function resetTimeline() {
  progressBar.style.transition = "none";
  progressBar.style.width = "0%";
  detailItems.forEach(item => item.classList.remove("active"));
  points.forEach(point => {
    point.classList.remove("active");
    point.style.background = "#444"; // cor original da barra base
  });
}

// Intersection Observer para trigger da animação
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateTimeline();
    } else {
      resetTimeline();
    }
  });
}, { threshold: 0.5 });

observer.observe(section);
