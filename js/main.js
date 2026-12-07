let athkar = [
  "استغفر الله العظيم واتوب اليه",
  "سبحان الله وبحمده, سبحان الله العظيم",
  "لا اله ال الله وحده لا شريك له, له الملك وله الحمد وهو على كل شيء",
  "لا حول ولا قوة الا بالله",
];

let athkarCounter = 0;
let thikr = document.querySelector(".athkar .content .text");
thikr.textContent = athkar[Math.floor(Math.random() * (athkar.length - 1))];

let next = document.querySelector(
  ".athkar .content .choose .choose-button.right",
);
let prev = document.querySelector(
  ".athkar .content .choose .choose-button.left",
);

next.addEventListener("click", () => {
  if (athkarCounter < athkar.length - 1) {
    athkarCounter++;
    thikr.textContent = athkar[athkarCounter];
  }
});

prev.addEventListener("click", () => {
  if (athkarCounter > 0) {
    athkarCounter--;
    thikr.textContent = athkar[athkarCounter];
  }
});

let chooseThikr = document.querySelector(".athkar .content .choose .button-1");
chooseThikr.addEventListener("click", () => {
  thikr.textContent = athkar[Math.floor(Math.random() * (athkar.length - 1))];
});

let add = document.querySelector(".mesbaha .content .button-1");
let count = document.querySelector(".mesbaha .content .count");
let zeroing = document.querySelector(".mesbaha .content .button-2:last-child");
let mesbaha = document.querySelector(".mesbaha .content img");

// chosing how to count

let howToCountElement = document.querySelectorAll(
  ".mesbaha .content .how-to-count p:not(p:first-child)",
);

var howToCount = 33;

howToCountElement[0].style.setProperty(
  "background-color",
  `var(--section-background-2-color)`,
);

howToCountElement[0].addEventListener("click", () => {
  howToCount = parseInt(howToCountElement[0].textContent);

  howToCountElement[1].style.setProperty(
    "background-color",
    `var(--section-background-color)`,
  );

  howToCountElement[0].style.setProperty(
    "background-color",
    `var(--section-background-2-color)`,
  );
});

howToCountElement[1].addEventListener("click", () => {
  howToCount = parseInt(howToCountElement[1].textContent);

  howToCountElement[0].style.setProperty(
    "background-color",
    `var(--section-background-color)`,
  );

  howToCountElement[1].style.setProperty(
    "background-color",
    `var(--section-background-2-color)`,
  );
});

// rotating the mesbaha

let increaseingDeg;
let deg = 0;
add.addEventListener("click", () => {
  increaseingDeg = 360 / howToCount;
  if (count.textContent == howToCount) {
    count.textContent = 0;
  } else {
    count.textContent++;
    deg += increaseingDeg;
    document.styleSheets[2].cssRules[38].style.setProperty(
      "transform",
      `rotate(${deg}deg)`,
    );
  }
});

zeroing.addEventListener("click", () => {
  count.textContent = 0;
  document.styleSheets[2].cssRules[38].style.setProperty(
    "transform",
    `rotate(${deg - (deg % 360)}deg)`,
  );
  deg = deg - (deg % 360);
});

let wird = [
  { thikr: "أستغفر الله واتوب اليه", times: 3 },
  { thikr: "سبحان الله وبحمده", times: 100 },
  { thikr: "لا حول ولا قوة الا بالله", times: 10 },
  { thikr: "الحمد لله", times: 33 },
];

let wirdCount = 0;
let wirdyThikr = document.querySelector(".wirdy .content .text .thikr");
let wirdyTimes = document.querySelector(".wirdy .content .text .times");
wirdyThikr.textContent = wird[0].thikr;

if (wird[0].times == 1) wirdyTimes.textContent = "مرة";
else if (wird[0].times == 2) wirdyTimes.textContent = "مرتين";
else wirdyTimes.textContent = wird[0].times + " مرات";

let done = document.querySelector(".wirdy .progress .done");
let outOf = document.querySelector(".wirdy .progress .out-of");
let progressBar = document.querySelector(
  ".wirdy .progress .completed .bar-container .progress-bar",
);
let completed = document.querySelector(".wirdy .progress .completed i");

let increaseingWidth = 100 / wird.length;
let width = 0;
document.styleSheets[2].cssRules[52].style.setProperty("width", `${width}%`);

outOf.textContent = `${0}/${wird.length}`;

done.addEventListener("click", () => {
  wirdCount++;
  if (wirdCount < wird.length) {
    wirdyThikr.textContent = wird[wirdCount].thikr;
    if (wird[wirdCount].times == 1) wirdyTimes.textContent = "مرة";
    else if (wird[wirdCount].times == 2) wirdyTimes.textContent = "مرتين";
    else wirdyTimes.textContent = wird[wirdCount].times + " مرات";

    outOf.textContent = `${wirdCount}/${wird.length}`;
    width += increaseingWidth;
    document.styleSheets[2].cssRules[52].style.setProperty(
      "width",
      `${width}%`,
    );
  }

  if (wirdCount == wird.length) {
    completed.style.setProperty("opacity", "1");
    outOf.textContent = `${wirdCount}/${wird.length}`;
    width += increaseingWidth;
    document.styleSheets[2].cssRules[52].style.setProperty(
      "width",
      `${width}%`,
    );
    wirdyThikr.textContent = "تم إكمال الورد";
    wirdyTimes.textContent = "";
  }
});
