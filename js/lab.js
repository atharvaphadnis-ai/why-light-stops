// lab.js — two interactive bits:
//   1) the photon race speed lab in section 5
//   2) the quiz in section 8
// written by Atharva Phadnis

(function () {
  "use strict";

  /* =========================================================
     PART 1 — the speed lab
     ========================================================= */

  var speedSlider = document.getElementById("labSpeed");
  var speedLabel  = document.getElementById("labSpeedLabel");
  var launchBtn   = document.getElementById("labLaunch");
  var resetBtn    = document.getElementById("labReset");
  var photon      = document.getElementById("labPhoton");
  var rocket      = document.getElementById("labRocket");
  var outSlow     = document.getElementById("labSlow");
  var outDays     = document.getElementById("labDays");
  var outRace     = document.getElementById("labRace");

  if (speedSlider && photon && rocket) {

    var PHOTON_RUN_TIME = 1600; // ms for the photon to cross the lane
    var running = false;

    // beta = speed as a fraction of c, straight from the slider
    function beta() {
      return parseFloat(speedSlider.value) / 100;
    }

    // the relativity shrink factor. this IS the formula from the paper:
    // clockRate = sqrt(1 - v^2/c^2)
    function clockRate(b) {
      return Math.sqrt(1 - b * b);
    }

    function updateReadouts() {
      var b = beta();
      var rate = clockRate(b);

      speedLabel.textContent = b * 100 + "%";
      outSlow.textContent = rate.toFixed(3);
      // one earth year = 365 days; you feel that stretched? no — *shrunk*:
      outDays.textContent = Math.round(365 * rate);
      outRace.textContent = "photon wins";
    }

    function placeRunners(pctPhoton, pctRocket) {
      // translate across the lane minus a little padding for the emoji size
      var lane = photon.parentNode.getBoundingClientRect();
      var pad = 24;
      var max = lane.width - pad;
      photon.style.transform = "translateX(" + (max * pctPhoton) + "px)";
      rocket.style.transform = "translateX(" + (max * pctRocket) + "px)";
    }

    function launch() {
      if (running) return;
      running = true;
      launchBtn.disabled = true;

      var b = beta();
      placeRunners(0, 0);

      var start = null;
      var photonDoneAt = PHOTON_RUN_TIME;
      var rocketDoneAt = PHOTON_RUN_TIME / b; // slower rocket needs more time

      function tick(now) {
        if (start === null) start = now;
        var t = now - start;

        var p = Math.min(t / photonDoneAt, 1);
        var r = Math.min(t / rocketDoneAt, 1);
        placeRunners(p, r);

        if (r < 1) {
          requestAnimationFrame(tick);
        } else {
          running = false;
          launchBtn.disabled = false;
          var behind = ((1 - b) * 100).toFixed(1);
          outRace.textContent = "photon by " + behind + "%";
          // fun detail: even at 99.9% the photon still gets there first.
          // the universe turns extra energy into "harder to push", not speed.
        }
      }

      requestAnimationFrame(tick);
    }

    speedSlider.addEventListener("input", updateReadouts);
    launchBtn.addEventListener("click", launch);

    resetBtn.addEventListener("click", function () {
      if (running) return;
      speedSlider.value = 50;
      placeRunners(0, 0);
      updateReadouts();
    });

    // initial state
    placeRunners(0, 0);
    updateReadouts();
  }

  /* =========================================================
     PART 2 — the quiz
     ========================================================= */

  var quizRoot = document.getElementById("quizRoot");
  var resultBox = document.getElementById("quizResult");
  var scoreEl = document.getElementById("quizScore");
  var verdictEl = document.getElementById("quizVerdict");
  var retryBtn = document.getElementById("quizRetry");

  var QUESTIONS = [
    {
      q: "How fast does light travel in a vacuum?",
      opts: ["299,792,458 m/s", "300,000 km/h", "100,000 m/s", "it changes every day"],
      answer: 0,
      fb: "Exactly 299,792,458 m/s. Since 1983 the metre itself is defined using this number \u2014 that is how certain we are."
    },
    {
      q: "In the story, the man walks clockwise at the same speed as the sun. What does his watch keep showing?",
      opts: ["Always 12:00, he keeps setting it back", "Time runs faster for him", "Midnight, forever", "The watch stops working"],
      answer: 0,
      fb: "The sun never leaves the middle of his sky, so it is always noon. He has to set his watch back every single hour."
    },
    {
      q: "According to the paper, the best definition of time is\u2026",
      opts: ["A river that flows the same for everyone", "Whatever your phone says", "Relative motion between two objects", "A special kind of energy"],
      answer: 2,
      fb: "If nothing moves relative to you, there is nothing left to count \u2014 and counting motion is all a clock ever does."
    },
    {
      q: "You sit inside the \u201cuniverse bus\u201d riding at exactly light speed. How much time passes for you, relative to the universe?",
      opts: ["Zero \u2014 no motion, nothing to count", "Double time", "Half a second per year", "Time speeds up"],
      answer: 0,
      fb: "Your relative velocity against the universe is zero. Like sitting inside a bus: no distance, no motion, no passage of time."
    },
    {
      q: "In \u0394t = \u0394t\u2032 \u00b7 \u221a(1 \u2212 v\u00b2/c\u00b2), what happens when v = c?",
      opts: ["\u0394t becomes infinite", "\u0394t = 0 \u2014 time stops", "The formula explodes", "v drops to zero"],
      answer: 1,
      fb: "The square root becomes \u221a(1 \u2212 1) = 0, so \u0394t = 0. The math and the bus story agree perfectly."
    }
  ];

  if (quizRoot) {

    var answered;
    var score;

    function render() {
      quizRoot.innerHTML = "";
      answered = 0;
      score = 0;
      resultBox.hidden = true;

      QUESTIONS.forEach(function (item, qi) {
        var card = document.createElement("div");
        card.className = "q-card";

        var title = document.createElement("h3");
        title.innerHTML = '<span class="q-num">' + (qi + 1) + '.</span>' + item.q;
        card.appendChild(title);

        var opts = document.createElement("div");
        opts.className = "q-opts";

        var fb = document.createElement("p");
        fb.className = "q-fb";

        item.opts.forEach(function (text, oi) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "q-opt";
          btn.textContent = text;

          btn.addEventListener("click", function () {
            var buttons = opts.querySelectorAll(".q-opt");
            // lock the card after the first pick
            buttons.forEach(function (b) { b.disabled = true; });

            if (oi === item.answer) {
              btn.classList.add("correct");
              fb.textContent = "\u2713 correct \u2014 " + item.fb;
              fb.className = "q-fb show good";
              score++;
            } else {
              btn.classList.add("wrong");
              // also reveal the right one so you learn something
              buttons[item.answer].classList.add("correct");
              fb.textContent = "\u2717 not quite \u2014 " + item.fb;
              fb.className = "q-fb show bad";
            }

            answered++;
            if (answered === QUESTIONS.length) finish();
          });

          opts.appendChild(btn);
        });

        card.appendChild(opts);
        card.appendChild(fb);
        quizRoot.appendChild(card);
      });
    }

    function finish() {
      scoreEl.textContent = score;

      var verdict;
      if (score === 5) {
        verdict = "Perfect score. You officially understand the universe\u2019s speed limit better than most adults. Go tell someone about the bus.";
      } else if (score >= 3) {
        verdict = "Solid. The bus analogy is clearly doing its job. One more read and it\u2019s a 5/5.";
      } else {
        verdict = "No worries at all \u2014 scroll back up and follow the man chasing the sun again. Then come retry, it clicks fast.";
      }
      verdictEl.textContent = verdict;
      resultBox.hidden = false;
      resultBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    retryBtn.addEventListener("click", function () {
      render();
      quizRoot.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    render();
  }
})();
