const LONDON_LATITUDE = 51.5072;
const LONDON_LONGITUDE = -0.1276;
const SUNRISE_ZENITH = 90.833;
const themeToggle = document.querySelector("#theme-toggle");
const exitButton = document.querySelector("#exit-button");
const startScreen = document.querySelector("#start-screen");
const casualModeButton = document.querySelector("#casual-mode");
const hardModeButton = document.querySelector("#hard-mode");
const instructionsScreen = document.querySelector("#instructions-screen");
const instructionsTitle = document.querySelector("#instructions-title");
const instructionsMessage = document.querySelector("#instructions-message");
const continueGameButton = document.querySelector("#continue-game");
const spyGame = document.querySelector("#spy-game");
const spyRiddle = document.querySelector("#spy-riddle");
const spyHint = document.querySelector("#spy-hint");
const answerForm = document.querySelector("#answer-form");
const answerBubble = document.querySelector("#answer-bubble");
const answerInput = document.querySelector("#spy-answer");
const guessButton = document.querySelector("#guess-answer");
const nextRiddleButton = document.querySelector("#next-riddle");
const restartGameButton = document.querySelector("#restart-game");
const gameOverScreen = document.querySelector("#game-over-screen");
const gameOverTitle = document.querySelector("#game-over-title");
const gameOverMessage = document.querySelector("#game-over-message");
const livesReadout = document.querySelector("#lives-readout");
const timerReadout = document.querySelector("#timer-readout");
const progressReadout = document.querySelector("#progress-readout");
const GAME_MODES = {
  casual: { startingLives: 3, durationSeconds: 60, riddlesToWin: 12 },
  hard: { startingLives: 2, durationSeconds: 35, riddlesToWin: 15 },
};
const TIMEOUT_REVEAL_DELAY_MS = 2500;
const spyRiddles = [
  {
    riddle:
      "I spy a clear wall that shows the world outside, but won't let the wind ride in.",
    hint: "It can show a reflection and still let a view pass through.",
    answer: "a window",
    acceptedAnswers: ["window", "windows", "bus window"],
  },
  {
    riddle:
      "I spy rows of soft places where passengers sit, each with a back but no legs to walk.",
    hint: "A long journey feels shorter when it is comfortable.",
    answer: "a seat",
    acceptedAnswers: ["seat", "seats", "bus seat"],
  },
  {
    riddle:
      "I spy a long green path between the seats. Passengers walk it, though it never moves.",
    hint: "It gives busy feet a clear route between resting places.",
    answer: "the aisle",
    acceptedAnswers: ["aisle", "the aisle", "bus aisle", "corridor"],
  },
  {
    riddle:
      "I spy two dark cups resting over the driver's ears, keeping sounds close while he drives.",
    hint: "They can turn a noisy journey into a private soundtrack.",
    answer: "headphones",
    acceptedAnswers: ["headphones", "headphone", "headset", "head phones"],
  },
  {
    riddle:
      "I spy a bright yellow garment the driver wears so he stands out.",
    hint: "It makes its wearer easier to notice in a crowd.",
    answer: "a hi-vis vest",
    acceptedAnswers: [
      "vest",
      "hi vis vest",
      "high visibility vest",
      "yellow vest",
    ],
  },
  {
    riddle:
      "I spy a fluffy traveller in the sky. It has no wings, but it can drift all day.",
    hint: "It may change shape without ever changing direction.",
    answer: "a cloud",
    acceptedAnswers: ["cloud", "clouds"],
  },
  {
    riddle:
      "I spy a tall roadside friend with a wooden trunk and a leafy green crown.",
    hint: "It wears its seasons in changing colours.",
    answer: "a tree",
    acceptedAnswers: ["tree", "trees"],
  },
  {
    riddle:
      "I spy a bright-eyed guide with three colours that tells traffic when to stop or go.",
    hint: "Its colours take turns being in charge.",
    answer: "a traffic light",
    acceptedAnswers: ["traffic light", "traffic lights", "traffic signal"],
  },
  {
    riddle:
      "I spy a roadside messenger covered in symbols or words that point travellers the right way.",
    hint: "A simple symbol can say more than a long sentence.",
    answer: "a road sign",
    acceptedAnswers: ["road sign", "sign", "traffic sign", "road signs"],
  },
  {
    riddle:
      "I spy a feathered neighbour that can flap past the bus without needing a road.",
    hint: "Its coat grows in patterns and never needs a wash.",
    answer: "a bird",
    acceptedAnswers: ["bird", "birds"],
  },
  {
    riddle:
      "I spy a two-wheeled traveller powered by pedals instead of an engine.",
    hint: "The rider supplies the power one turn at a time.",
    answer: "a bicycle",
    acceptedAnswers: ["bicycle", "bike", "bicycles", "bikes"],
  },
  {
    riddle:
      "I spy a cosy place with a roof and windows where people can live.",
    hint: "It is a place where a day can begin and end.",
    answer: "a house",
    acceptedAnswers: ["house", "houses", "home"],
  },
  {
    riddle:
      "I spy a bright golden face that sends daylight across the land without needing a lamp.",
    hint: "Even far away, it decides when shadows appear.",
    answer: "the sun",
    acceptedAnswers: ["sun", "the sun"],
  },
  {
    riddle:
      "I spy a pale shape that changes from a round coin to a thin crescent as nights pass.",
    hint: "Its borrowed glow changes shape through the month.",
    answer: "the moon",
    acceptedAnswers: ["moon", "the moon"],
  },
  {
    riddle:
      "I spy a colourful arch that can appear when sunshine shines through raindrops.",
    hint: "It often waits for both rain and sunshine.",
    answer: "a rainbow",
    acceptedAnswers: ["rainbow", "rainbows"],
  },
  {
    riddle:
      "I spy a gentle rise in the land, not as tall or steep as its rocky cousin.",
    hint: "A small climb can still give you a better view.",
    answer: "a hill",
    acceptedAnswers: ["hill", "hills"],
  },
  {
    riddle:
      "I spy a giant rocky peak that reaches up toward the clouds.",
    hint: "Its highest point has a special name: the summit.",
    answer: "a mountain",
    acceptedAnswers: ["mountain", "mountains"],
  },
  {
    riddle:
      "I spy a long ribbon of water that flows past fields and carries boats toward the sea.",
    hint: "It always has somewhere to go.",
    answer: "a river",
    acceptedAnswers: ["river", "rivers"],
  },
  {
    riddle:
      "I spy a strong path held above water or traffic, letting travellers cross without swimming.",
    hint: "It connects two sides that might otherwise stay apart.",
    answer: "a bridge",
    acceptedAnswers: ["bridge", "bridges"],
  },
  {
    riddle:
      "I spy a little mirror on the ground that appears after a rainy shower and disappears in the sun.",
    hint: "It is a temporary mirror for the sky.",
    answer: "a puddle",
    acceptedAnswers: ["puddle", "puddles"],
  },
  {
    riddle:
      "I spy a colourful plant with petals that can attract bees.",
    hint: "Its colours are often an invitation to pollinators.",
    answer: "a flower",
    acceptedAnswers: ["flower", "flowers"],
  },
  {
    riddle:
      "I spy a tiny winged visitor that once crawled before it could flutter.",
    hint: "It has a dramatic change of outfit during its life.",
    answer: "a butterfly",
    acceptedAnswers: ["butterfly", "butterflies"],
  },
  {
    riddle:
      "I spy a four-legged friend that may bark and wag its tail.",
    hint: "A wagging tail can give away its mood.",
    answer: "a dog",
    acceptedAnswers: ["dog", "dogs", "puppy"],
  },
  {
    riddle:
      "I spy a quiet pet with whiskers that may purr when pleased.",
    hint: "Its quiet rumble often means it feels at ease.",
    answer: "a cat",
    acceptedAnswers: ["cat", "cats", "kitten"],
  },
  {
    riddle:
      "I spy a strong animal with a mane that can carry a rider.",
    hint: "A clip-clop can announce its approach.",
    answer: "a horse",
    acceptedAnswers: ["horse", "horses", "pony"],
  },
  {
    riddle:
      "I spy a small motor vehicle with four wheels and seats for a few passengers.",
    hint: "A buckle helps keep its passengers safer.",
    answer: "a car",
    acceptedAnswers: ["car", "cars", "automobile"],
  },
  {
    riddle:
      "I spy a heavy road vehicle with a tall cab that hauls a load behind it.",
    hint: "Its cargo can be much larger than its driver.",
    answer: "a lorry",
    acceptedAnswers: ["lorry", "lorries", "truck", "trucks"],
  },
  {
    riddle:
      "I spy a two-wheeled motor ride whose rider wears a helmet.",
    hint: "Two wheels and a motor make for a quick ride.",
    answer: "a motorbike",
    acceptedAnswers: ["motorbike", "motorcycle", "motorcycles"],
  },
  {
    riddle:
      "I spy a long line of linked carriages rolling along metal rails.",
    hint: "Its path is made from two long parallel lines.",
    answer: "a train",
    acceptedAnswers: ["train", "trains"],
  },
  {
    riddle:
      "I spy a metal bird with wings and engines that carries passengers above the clouds.",
    hint: "It trades roads for a long strip before it climbs.",
    answer: "an aeroplane",
    acceptedAnswers: ["aeroplane", "airplane", "plane", "planes"],
  },
  {
    riddle:
      "I spy a floating craft with a hull that keeps the water outside while people travel.",
    hint: "Its journey depends on what lies beneath its hull.",
    answer: "a boat",
    acceptedAnswers: ["boat", "boats", "ship", "ships"],
  },
  {
    riddle:
      "I spy a little two-wheeled ride with a flat footboard; its rider pushes or uses a motor.",
    hint: "One foot can rest while the other gives a push.",
    answer: "a scooter",
    acceptedAnswers: ["scooter", "scooters", "kick scooter"],
  },
  {
    riddle:
      "I spy a folding roof held over someone's head to keep raindrops away.",
    hint: "A portable bit of shelter folds away when the clouds pass.",
    answer: "an umbrella",
    acceptedAnswers: ["umbrella", "umbrellas", "parasol"],
  },
  {
    riddle:
      "I spy a long seat where several people can rest side by side.",
    hint: "It offers a pause that can be shared.",
    answer: "a bench",
    acceptedAnswers: ["bench", "benches"],
  },
  {
    riddle:
      "I spy a tall pole with a glowing head that brightens dark streets.",
    hint: "It takes a turn at shining when daylight leaves.",
    answer: "a lamppost",
    acceptedAnswers: ["lamppost", "lamp post", "street lamp", "streetlight"],
  },
  {
    riddle:
      "I spy a line of posts and rails that marks a boundary without being a wall.",
    hint: "It draws a boundary without needing a line of paint.",
    answer: "a fence",
    acceptedAnswers: ["fence", "fences"],
  },
  {
    riddle:
      "I spy a narrow tower on a roof that lets smoke escape into the sky.",
    hint: "It gives warmth somewhere to make its exit.",
    answer: "a chimney",
    acceptedAnswers: ["chimney", "chimneys"],
  },
  {
    riddle:
      "I spy a place with a display and a door where people buy things they need.",
    hint: "A visit often ends with a receipt.",
    answer: "a shop",
    acceptedAnswers: ["shop", "shops", "store", "stores"],
  },
  {
    riddle:
      "I spy a sign and sometimes a shelter where riders wait for a bus to arrive.",
    hint: "It keeps to a timetable even though it never moves.",
    answer: "a bus stop",
    acceptedAnswers: ["bus stop", "bus shelter", "bus stop sign"],
  },
  {
    riddle:
      "I spy black-and-white stripes across a street that help people cross safely.",
    hint: "Its pattern is recognised by careful drivers.",
    answer: "a zebra crossing",
    acceptedAnswers: [
      "zebra crossing",
      "pedestrian crossing",
      "crosswalk",
    ],
  },
  {
    riddle:
      "I spy a bright orange marker shaped like a pointed hat that warns people of a hazard.",
    hint: "Its bright colour says 'take care' without using words.",
    answer: "a traffic cone",
    acceptedAnswers: ["traffic cone", "cone", "cones"],
  },
  {
    riddle:
      "I spy a boxy vehicle smaller than a lorry, often carrying parcels or tools.",
    hint: "It hides useful space behind the front seats.",
    answer: "a van",
    acceptedAnswers: ["van", "vans", "delivery van"],
  },
  {
    riddle:
      "I spy an emergency vehicle with flashing lights that rushes to help someone who is ill or hurt.",
    hint: "Its urgent sound asks everyone else to make room.",
    answer: "an ambulance",
    acceptedAnswers: ["ambulance", "ambulances"],
  },
  {
    riddle:
      "I spy a bright emergency vehicle carrying ladders and hoses to a fire.",
    hint: "A long hose is one of its most useful tools.",
    answer: "a fire engine",
    acceptedAnswers: ["fire engine", "fire truck", "fire lorry"],
  },
  {
    riddle:
      "I spy a tall tower with giant blades that turn when the wind blows.",
    hint: "It turns an invisible force into useful power.",
    answer: "a wind turbine",
    acceptedAnswers: ["wind turbine", "wind turbines"],
  },
  {
    riddle:
      "I spy a tall machine with a long arm and a dangling hook that lifts heavy loads.",
    hint: "A long arm lets it do a heavy job from a distance.",
    answer: "a crane",
    acceptedAnswers: ["crane", "cranes", "construction crane"],
  },
  {
    riddle:
      "I spy a red metal box where letters are dropped off before delivery.",
    hint: "A letter begins its journey when someone lets go.",
    answer: "a postbox",
    acceptedAnswers: ["postbox", "post box", "mailbox", "letterbox"],
  },
  {
    riddle:
      "I spy a container that keeps litter together until it can be collected.",
    hint: "It gives unwanted things somewhere to wait.",
    answer: "a bin",
    acceptedAnswers: ["bin", "bins", "rubbish bin", "trash can", "waste bin"],
  },
  {
    riddle:
      "I spy a piece of coloured cloth that waves from a pole in the wind.",
    hint: "It can tell you about a place without saying a word.",
    answer: "a flag",
    acceptedAnswers: ["flag", "flags"],
  },
  {
    riddle:
      "I spy a diamond in the sky on a long string, dancing when the wind blows.",
    hint: "It needs a tether to keep its adventure nearby.",
    answer: "a kite",
    acceptedAnswers: ["kite", "kites"],
  },
];
let manualNightMode = null;
let selectedGameMode = "casual";
let remainingRiddles = [];
let currentRiddle = null;
let livesRemaining = GAME_MODES.casual.startingLives;
let correctAnswers = 0;
let gameOver = false;
let riddleExpired = false;
let riddleDeadline = 0;
let riddleTimerInterval = null;
let timeoutAdvanceTimer = null;

function degreesToRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function radiansToDegrees(radians) {
  return (radians * 180) / Math.PI;
}

function normalizeDegrees(degrees) {
  return ((degrees % 360) + 360) % 360;
}

function getSunEventUtc(date, isSunrise) {
  const dayOfYear = Math.floor(
    (Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) -
      Date.UTC(date.getUTCFullYear(), 0, 0)) /
      86400000
  );
  const longitudeHour = LONDON_LONGITUDE / 15;
  const approximateTime =
    dayOfYear + ((isSunrise ? 6 : 18) - longitudeHour) / 24;
  const meanAnomaly = 0.9856 * approximateTime - 3.289;
  const trueLongitude = normalizeDegrees(
    meanAnomaly +
      1.916 * Math.sin(degreesToRadians(meanAnomaly)) +
      0.02 * Math.sin(2 * degreesToRadians(meanAnomaly)) +
      282.634
  );
  let rightAscension = normalizeDegrees(
    radiansToDegrees(
      Math.atan(0.91764 * Math.tan(degreesToRadians(trueLongitude)))
    )
  );
  rightAscension +=
    Math.floor(trueLongitude / 90) * 90 -
    Math.floor(rightAscension / 90) * 90;
  rightAscension /= 15;

  const sinDeclination =
    0.39782 * Math.sin(degreesToRadians(trueLongitude));
  const cosDeclination = Math.cos(Math.asin(sinDeclination));
  const cosHourAngle =
    (Math.cos(degreesToRadians(SUNRISE_ZENITH)) -
      sinDeclination * Math.sin(degreesToRadians(LONDON_LATITUDE))) /
    (cosDeclination * Math.cos(degreesToRadians(LONDON_LATITUDE)));

  if (cosHourAngle < -1 || cosHourAngle > 1) {
    return null;
  }

  const hourAngle = isSunrise
    ? 360 - radiansToDegrees(Math.acos(cosHourAngle))
    : radiansToDegrees(Math.acos(cosHourAngle));
  const localMeanTime =
    hourAngle / 15 + rightAscension - 0.06571 * approximateTime - 6.622;
  const utcHour = ((localMeanTime - longitudeHour) % 24 + 24) % 24;

  return (
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) +
    utcHour * 60 * 60 * 1000
  );
}

function applyBackground(isNight) {
  document.body.classList.toggle("night", isNight);
  const label = isNight ? "Switch to day mode" : "Switch to night mode";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
}

function updateBackground() {
  if (manualNightMode !== null) {
    applyBackground(manualNightMode);
    return;
  }

  const now = new Date();
  const sunrise = getSunEventUtc(now, true);
  const sunset = getSunEventUtc(now, false);
  const isDaytime =
    sunrise !== null &&
    sunset !== null &&
    now.getTime() >= sunrise &&
    now.getTime() < sunset;

  applyBackground(!isDaytime);
}

function normalizeAnswer(answer) {
  return answer
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/^(?:a|an|the)\s+/, "");
}

function isWithinOneSpellingEdit(guess, answer) {
  if (Math.abs(guess.length - answer.length) > 1) {
    return false;
  }

  let guessIndex = 0;
  let answerIndex = 0;
  let edits = 0;

  while (guessIndex < guess.length && answerIndex < answer.length) {
    if (guess[guessIndex] === answer[answerIndex]) {
      guessIndex++;
      answerIndex++;
      continue;
    }

    edits++;
    if (edits > 1) {
      return false;
    }

    if (
      guess.length === answer.length &&
      guess[guessIndex] === answer[answerIndex + 1] &&
      guess[guessIndex + 1] === answer[answerIndex]
    ) {
      guessIndex += 2;
      answerIndex += 2;
    } else if (guess.length > answer.length) {
      guessIndex++;
    } else if (answer.length > guess.length) {
      answerIndex++;
    } else {
      guessIndex++;
      answerIndex++;
    }
  }

  if (guessIndex < guess.length || answerIndex < answer.length) {
    edits++;
  }

  return edits <= 1;
}

function isCorrectAnswer(guess, riddle) {
  return riddle.acceptedAnswers.some((acceptedAnswer) => {
    const normalizedAnswer = normalizeAnswer(acceptedAnswer);
    return (
      guess === normalizedAnswer ||
      isWithinOneSpellingEdit(guess, normalizedAnswer)
    );
  });
}

function getRiddleHint(riddle) {
  if (selectedGameMode === "hard") {
    const letterCount = normalizeAnswer(riddle.answer).replace(/\s/g, "").length;
    return `The answer has ${letterCount} letters.`;
  }
  return riddle.hint;
}

function stopRiddleTimer() {
  if (riddleTimerInterval !== null) {
    window.clearInterval(riddleTimerInterval);
    riddleTimerInterval = null;
  }
  riddleDeadline = 0;
}

function updateTimerReadout() {
  const secondsLeft = Math.max(
    0,
    Math.ceil((riddleDeadline - Date.now()) / 1000)
  );
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  timerReadout.textContent = `Time left: ${minutes}:${seconds}`;
}

function loseLife() {
  livesRemaining = Math.max(0, livesRemaining - 1);
  livesReadout.textContent = `Lives remaining: ${livesRemaining}`;
  return livesRemaining === 0;
}

function endGame(message, didWin = false) {
  gameOver = true;
  riddleExpired = true;
  stopRiddleTimer();
  answerBubble.textContent = message;
  gameOverTitle.textContent = didWin ? "You win!" : "Game over";
  gameOverMessage.textContent = message;
  gameOverScreen.hidden = false;
  answerInput.disabled = true;
  guessButton.disabled = true;
  nextRiddleButton.hidden = true;
  restartGameButton.focus();
}

function revealAnswerAndAdvance(message) {
  answerBubble.textContent = message;
  answerInput.disabled = true;
  guessButton.disabled = true;
  nextRiddleButton.hidden = true;
  timeoutAdvanceTimer = window.setTimeout(() => {
    timeoutAdvanceTimer = null;
    if (!gameOver) {
      showNextRiddle();
    }
  }, TIMEOUT_REVEAL_DELAY_MS);
}

function handleRiddleTimeout() {
  if (gameOver || riddleExpired || !currentRiddle) {
    return;
  }

  stopRiddleTimer();
  riddleExpired = true;
  const answer = currentRiddle.answer;
  const isGameOver = loseLife();

  if (isGameOver) {
    endGame(`Time ran out. Game over! The answer was ${answer}.`);
    return;
  }

  revealAnswerAndAdvance(`Time's up! The answer was ${answer}.`);
}

function startRiddleTimer() {
  stopRiddleTimer();
  const durationSeconds = GAME_MODES[selectedGameMode].durationSeconds;
  riddleDeadline = Date.now() + durationSeconds * 1000;
  updateTimerReadout();
  riddleTimerInterval = window.setInterval(() => {
    updateTimerReadout();
    if (Date.now() >= riddleDeadline) {
      handleRiddleTimeout();
    }
  }, 1000);
}

function showNextRiddle() {
  if (timeoutAdvanceTimer !== null) {
    window.clearTimeout(timeoutAdvanceTimer);
    timeoutAdvanceTimer = null;
  }
  if (gameOver) {
    return;
  }

  stopRiddleTimer();
  if (remainingRiddles.length === 0) {
    remainingRiddles = spyRiddles.filter((riddle) => riddle !== currentRiddle);
  }

  const randomIndex = Math.floor(Math.random() * remainingRiddles.length);
  currentRiddle = remainingRiddles.splice(randomIndex, 1)[0];
  riddleExpired = false;
  spyRiddle.textContent = currentRiddle.riddle;
  spyHint.textContent = `Hint: ${getRiddleHint(currentRiddle)}`;
  answerBubble.textContent = "What do you spy? Type your guess below.";
  answerInput.value = "";
  answerInput.disabled = false;
  guessButton.disabled = false;
  nextRiddleButton.hidden = true;
  startRiddleTimer();
  answerInput.focus();
}

function submitGuess(event) {
  event.preventDefault();
  if (gameOver || riddleExpired || !currentRiddle) {
    return;
  }

  const guess = normalizeAnswer(answerInput.value);

  if (!guess) {
    answerBubble.textContent = "Type a guess in the answer box first.";
    answerInput.focus();
    return;
  }

  if (isCorrectAnswer(guess, currentRiddle)) {
    stopRiddleTimer();
    correctAnswers += 1;
    const { riddlesToWin } = GAME_MODES[selectedGameMode];
    progressReadout.textContent = `Riddles solved: ${correctAnswers}/${riddlesToWin}`;
    if (correctAnswers >= riddlesToWin) {
      endGame(`You solved ${correctAnswers} riddles. Well done!`, true);
      return;
    }

    answerBubble.textContent = `That's right! You found ${currentRiddle.answer}.`;
    answerInput.disabled = true;
    guessButton.disabled = true;
    nextRiddleButton.hidden = false;
    nextRiddleButton.focus();
    return;
  }

  stopRiddleTimer();
  riddleExpired = true;
  const answer = currentRiddle.answer;
  if (loseLife()) {
    endGame(`Game over! The answer was ${answer}.`);
    return;
  }

  revealAnswerAndAdvance(`The answer was ${answer}.`);
}

function startNewGame() {
  stopRiddleTimer();
  if (timeoutAdvanceTimer !== null) {
    window.clearTimeout(timeoutAdvanceTimer);
    timeoutAdvanceTimer = null;
  }
  livesRemaining = GAME_MODES[selectedGameMode].startingLives;
  correctAnswers = 0;
  gameOver = false;
  gameOverScreen.hidden = true;
  remainingRiddles = [];
  currentRiddle = null;
  livesReadout.textContent = `Lives remaining: ${livesRemaining}`;
  progressReadout.textContent =
    `Riddles solved: ${correctAnswers}/${GAME_MODES[selectedGameMode].riddlesToWin}`;
  showNextRiddle();
}

function returnToStartScreen() {
  stopRiddleTimer();
  if (timeoutAdvanceTimer !== null) {
    window.clearTimeout(timeoutAdvanceTimer);
    timeoutAdvanceTimer = null;
  }
  gameOverScreen.hidden = true;
  instructionsScreen.hidden = true;
  spyGame.hidden = true;
  startScreen.hidden = false;
  casualModeButton.focus();
}

function showModeInstructions(mode) {
  selectedGameMode = mode;
  const { startingLives, durationSeconds, riddlesToWin } = GAME_MODES[mode];
  const hintInstructions =
    mode === "hard"
      ? "In Hard mode, the hint only tells you how many letters are in the answer."
      : "Casual mode gives you a gentle clue about each answer.";
  instructionsTitle.textContent = `${mode === "hard" ? "Hard" : "Casual"} Mode`;
  instructionsMessage.textContent =
    `You need ${riddlesToWin} correct answers to win. You have ${startingLives} lives and ${durationSeconds} seconds for each riddle. A wrong answer or the timer running out costs one life. Missed answers are revealed before the next riddle. ${hintInstructions}`;
  startScreen.hidden = true;
  instructionsScreen.hidden = false;
  continueGameButton.focus();
}

function continueIntoGame() {
  instructionsScreen.hidden = true;
  spyGame.hidden = false;
  startNewGame();
}

casualModeButton.addEventListener("click", () => showModeInstructions("casual"));
hardModeButton.addEventListener("click", () => showModeInstructions("hard"));
continueGameButton.addEventListener("click", continueIntoGame);

function returnToBusScene() {
  if (window.parent === window) return false;
  window.parent.postMessage({ type: "games:home" }, "*");
  return true;
}

exitButton.addEventListener("click", (event) => {
  if (returnToBusScene()) event.preventDefault();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && returnToBusScene()) {
    event.preventDefault();
  }
});

themeToggle.addEventListener("click", () => {
  manualNightMode = !document.body.classList.contains("night");
  applyBackground(manualNightMode);
});

answerForm.addEventListener("submit", submitGuess);
nextRiddleButton.addEventListener("click", showNextRiddle);
restartGameButton.addEventListener("click", returnToStartScreen);

updateBackground();
window.setInterval(updateBackground, 60 * 1000);