<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bus Game</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js" defer></script>
  </head>
  <body>
    <main aria-label="Bus game">
      <canvas
        id="game-canvas"
        width="1099"
        height="810"
        aria-label="Game area"
      ></canvas>
      <button
        id="theme-toggle"
        class="theme-toggle"
        type="button"
        aria-label="Switch to night mode"
        title="Switch to night mode"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path>
        </svg>
      </button>
      <a
        id="exit-button"
        class="exit-button"
        href="../index.html"
        aria-label="Exit to game selection"
        title="Exit"
      >
        <img src="tfl.png" alt="">
        <span class="exit-label" aria-hidden="true">Exit</span>
      </a>
      <section
        id="start-screen"
        class="start-screen"
        role="dialog"
        aria-modal="true"
        aria-label="Start game"
      >
        <div class="start-content">
          <div class="start-title-frame">
            <h1 class="start-title">I SPY!</h1>
          </div>
          <div class="mode-options" role="group" aria-label="Choose a mode to begin">
            <button
              id="casual-mode"
              class="mode-button"
              type="button"
              autofocus
            >
              <span class="mode-name">Casual</span>
            </button>
            <button
              id="hard-mode"
              class="mode-button"
              type="button"
            >
              <span class="mode-name">Hard</span>
            </button>
          </div>
        </div>
      </section>
      <section
        id="instructions-screen"
        class="instructions-screen"
        role="dialog"
        aria-modal="true"
        aria-labelledby="instructions-title"
        hidden
      >
        <div class="instructions-card">
          <h1 id="instructions-title"></h1>
          <p id="instructions-message"></p>
          <button id="continue-game" class="game-button" type="button">
            Continue
          </button>
        </div>
      </section>
      <section id="spy-game" class="spy-game" aria-label="I Spy game" hidden>
        <div class="character-bubble" aria-live="polite" aria-atomic="true">
          <p id="spy-riddle" class="spy-riddle"></p>
          <p id="spy-hint" class="spy-hint"></p>
        </div>
        <form id="answer-form" class="answer-panel">
          <div class="game-stats">
            <p id="lives-readout" class="lives-readout" aria-live="polite">
              Lives remaining: 3
            </p>
            <p
              id="timer-readout"
              class="timer-readout"
              role="timer"
              aria-live="off"
            >
              Time left: 1:00
            </p>
          </div>
          <p id="progress-readout" class="progress-readout" aria-live="polite">
            Riddles solved: 0/12
          </p>
          <p
            id="answer-bubble"
            class="answer-bubble"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            What do you spy? Type your guess below.
          </p>
          <label for="spy-answer">What do you think it is?</label>
          <div class="answer-controls">
            <input
              id="spy-answer"
              name="answer"
              type="text"
              maxlength="60"
              autocomplete="off"
              spellcheck="false"
              required
            >
            <button id="guess-answer" class="game-button" type="submit">
              Guess
            </button>
            <button
              id="next-riddle"
              class="game-button"
              type="button"
              hidden
            >
              Next riddle
            </button>
          </div>
        </form>
      </section>
      <section
        id="game-over-screen"
        class="game-over-screen"
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-over-title"
        hidden
      >
        <div class="game-over-card">
          <h2 id="game-over-title">Game over</h2>
          <p id="game-over-message"></p>
          <button id="restart-game" class="game-button" type="button">
            Play again
          </button>
        </div>
      </section>
    </main>
  </body>
</html>