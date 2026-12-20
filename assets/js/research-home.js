(function () {
  // A rectangular mesh with one half-twist: the last column joins the
  // first in reverse order, so the two apparent rims form a single edge.
  function initGraph(container) {
    const canvas = container.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const toggle = container.querySelector("button");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 980px)");
    const tau = 2 * Math.PI;
    const vertices = [];
    const edges = [];
    function buildMesh() {
      const columns = compact.matches ? 20 : 36;
      const rows = compact.matches ? 3 : 5;
      vertices.length = 0;
      edges.length = 0;
      for (let i = 0; i < columns; i++) {
        for (let j = 0; j < rows; j++) {
          const k = i * rows + j;
          const rim = j === 0 || j === rows - 1;
          vertices.push({ angle: tau * i / columns, offset: 104 * (j / (rows - 1) - 0.5), rim });
          edges.push([k, i === columns - 1 ? rows - 1 - j : k + rows, rim]);
          if (j > 0) edges.push([k - 1, k, false]);
        }
      }
      draw();
    }

    // Work in a 360-unit square independently of the display density.
    ctx.scale(2, 2);
    const ink = ctx.createLinearGradient(40, 40, 315, 285);
    ink.addColorStop(0, "#087d80");
    ink.addColorStop(0.5, "#563a88");
    ink.addColorStop(1, "#c34b37");
    let time = 0;
    let tilt = 0;
    let targetTilt = 0;
    function draw() {
      const weight = compact.matches ? 2.15 : 1;
      const pitch = 0.83 + 0.15 * Math.sin(time * 0.32) + tilt;
      const c = Math.cos(pitch);
      const s = Math.sin(pitch);
      ctx.clearRect(0, 0, 360, 360);
      for (const point of vertices) {
        const u = point.angle;
        const a = u + time * 0.21;
        const r = 112 + point.offset * Math.cos(u / 2 + 0.7);
        const x = r * Math.cos(a);
        const y = r * Math.sin(a);
        const z = point.offset * Math.sin(u / 2 + 0.7) + 15 * Math.sin(2 * u);
        const v = y * c - z * s;
        point.x = 180 + 0.94 * x + 0.34 * v;
        point.y = 180 - 0.34 * x + 0.94 * v;
        point.depth = 0.5 + (y * s + z * c) / 340;
      }
      ctx.strokeStyle = ink;
      for (const [from, to, rim] of edges) {
        const a = vertices[from];
        const b = vertices[to];
        ctx.globalAlpha = (rim ? 0.45 : 0.16) + (a.depth + b.depth) * 0.25;
        ctx.lineWidth = (rim ? 1.65 : 1.05) * weight;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.fillStyle = ink;
      ctx.strokeStyle = "white";
      ctx.lineWidth = 0.9 * weight;
      for (const p of vertices) {
        ctx.globalAlpha = 0.42 + p.depth * 0.58;
        ctx.beginPath();
        ctx.arc(p.x, p.y, ((p.rim ? 2.5 : 1.3) + 1.8 * p.depth) * weight, 0, tau);
        ctx.fill();
        ctx.stroke();
      }
    }

    let paused = motion.matches;
    let visible = true;
    let frame;
    let last;
    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.06);
      if (dt >= 1 / 32) {
        last = now;
        time += dt;
        tilt += (targetTilt - tilt) * 0.14;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function syncPlayback() {
      cancelAnimationFrame(frame);
      if (!paused && visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
      toggle.classList.toggle("is-paused", paused);
      toggle.title = paused ? "Play graph animation" : "Pause graph animation";
      toggle.setAttribute("aria-label", toggle.title);
    }
    toggle.addEventListener("click", () => {
      paused = !paused;
      syncPlayback();
    });
    canvas.addEventListener("pointermove", event => {
      if (event.pointerType === "mouse") targetTilt = (event.offsetY / canvas.clientHeight - 0.5) * 0.65;
    });
    canvas.addEventListener("pointerleave", () => { targetTilt = 0; });
    motion.addEventListener("change", () => {
      paused = motion.matches;
      syncPlayback();
    });
    document.addEventListener("visibilitychange", syncPlayback);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncPlayback();
      }).observe(container);
    }
    compact.addEventListener("change", buildMesh);
    buildMesh();
    container.hidden = false;
    syncPlayback();
  }

  var menuToggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".primary-nav");
  var navLinks = document.querySelectorAll(".primary-nav a");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open");
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              var isActive = link.getAttribute("href") === "#" + id;
              link.classList.toggle("is-active", isActive);
              if (isActive) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  var revealTargets = document.querySelectorAll(".reveal");
  if (!revealTargets.length) {
    revealTargets = [];
  }

  if ("IntersectionObserver" in window && revealTargets.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
    );

    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  var institutionLogoImages = document.querySelectorAll(".institution-logo img");
  institutionLogoImages.forEach(function (image) {
    var mark = image.parentElement;
    var useFallback = function () {
      if (mark) {
        mark.classList.add("is-unavailable");
      }
    };

    image.addEventListener("error", useFallback);
    if (image.complete && image.naturalWidth === 0) {
      useFallback();
    }
  });

  var trajectoryTree = document.querySelector("[data-trajectory-tree]");
  if (trajectoryTree) {
    var reducedMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var drawTrajectory = function () {
      trajectoryTree.classList.add("is-drawn");
    };

    trajectoryTree.addEventListener("focusin", drawTrajectory);

    if (!("IntersectionObserver" in window) || reducedMotion) {
      drawTrajectory();
    } else {
      trajectoryTree.classList.add("is-animatable");
      var trajectoryObserver = new IntersectionObserver(
        function (entries, observer) {
          var isVisible = entries.some(function (entry) {
            return entry.isIntersecting;
          });

          if (isVisible) {
            drawTrajectory();
            observer.disconnect();
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.01 }
      );

      trajectoryObserver.observe(trajectoryTree);
    }
  }

  const heroGraph = document.querySelector(".hero-graph");
  if (heroGraph) initGraph(heroGraph);
})();
