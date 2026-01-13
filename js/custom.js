
document.addEventListener('DOMContentLoaded', function () {
    const btn = document.querySelector('.begin-hunt-btn');
    if (!btn) return;

    btn.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector('#mhw-basic-info');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// MAP BUTTON FOR ECOLOGY SECTION
const section = document.getElementById("ecology-section");
const buttons = document.querySelectorAll(".map-btn");

buttons.forEach(btn => {
  btn.addEventListener("click", function() {
    buttons.forEach(b => b.classList.remove("active"));
    this.classList.add("active");

    const bg = this.getAttribute("data-bg");
    section.style.backgroundImage = `url('${bg}')`;
  });
});

// ===== CINEMATIC SMOOTH SCROLL BEGIN HUNT =====
const beginBtn = document.querySelector(".begin-hunt-btn");

if (beginBtn) {
    beginBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.getElementById("mhw-basic-info");
        if (!target) return;

        const startPosition = window.pageYOffset;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - 0; // offset navbar
        const distance = targetPosition - startPosition;

        const duration = 900; // ms (makin besar makin cinematic)
        let start = null;

        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;

            const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);

            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function easeInOutCubic(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }

        requestAnimationFrame(animation);
    });
}

// ===== WEAPON USAGE CHART =====
document.addEventListener("DOMContentLoaded", function () {

    const weaponChartCanvas = document.getElementById("weaponChart");

    // CEK dulu canvas ada atau tidak
    if (weaponChartCanvas) {

        new Chart(weaponChartCanvas, {
            type: 'bar',
            data: {
                labels: [
                    'Long Sword',
                    'Great Sword',
                    'Bow',
                    'Charge Blade'
                ],
                datasets: [{
                    label: 'Usage (%)',
                    data: [80, 65, 50, 40],
                    backgroundColor: [
                        '#ff6600',
                        '#cc3300',
                        '#ff9933',
                        '#ff3300'
                    ],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255,255,255,0.1)'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255,255,255,0.1)'
                        }
                    }
                }
            }
        });

    }

});

// ===== BLOG CAROUSEL MULTI ITEM =====
$('#blogCarousel').on('slide.bs.carousel', function (e) {
  var $e = $(e.relatedTarget);
  var idx = $e.index();
  var itemsPerSlide = 3;
  var totalItems = $('.carousel-item').length;

  if (idx >= totalItems - (itemsPerSlide - 1)) {
    var it = itemsPerSlide - (totalItems - idx);
    for (var i = 0; i < it; i++) {
      if (e.direction == "left") {
        $('.carousel-item').eq(i).appendTo('.carousel-inner');
      } else {
        $('.carousel-item').eq(0).appendTo('.carousel-inner');
      }
    }
  }
});

// ===== NAVIGATION SMOOTH SCROLL =====
document.addEventListener("DOMContentLoaded", function () {

    function smoothScrollTo(target, duration = 1000, offset = 80) {
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function easeInOutCubic(t) {
            return t < 0.5
                ? 4 * t * t * t
                : 1 - Math.pow(-2 * t + 2, 3) / 2;
        }

        function animation(currentTime) {
            if (!startTime) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);

            window.scrollTo(
                0,
                startPosition + distance * easeInOutCubic(progress)
            );

            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }

        requestAnimationFrame(animation);
    }

    /* ===== HOME BUTTON ===== */
    const homeBtn = document.getElementById("homeBtn");
    const homeSection = document.getElementById("home");

    if (homeBtn && homeSection) {
        homeBtn.addEventListener("click", function (e) {
            e.preventDefault();
            smoothScrollTo(homeSection, 900);
        });
    }

    /* ===== BUY GAME BUTTON ===== */
    const buyBtn = document.getElementById("buyGameBtn");
    const buySection = document.getElementById("buy-mhw");

    if (buyBtn && buySection) {
        buyBtn.addEventListener("click", function (e) {
            e.preventDefault();
            smoothScrollTo(buySection, 1100);
        });
    }
    /* ===== CONTACT BUTTON ===== */
    const contactBtn = document.getElementById("contactBtn");
    const contactSection = document.getElementById("contact");

    if (contactBtn && contactSection) {
        contactBtn.addEventListener("click", function (e) {
            e.preventDefault();
            smoothScrollTo(contactSection, 1100);
        });
    }

});
