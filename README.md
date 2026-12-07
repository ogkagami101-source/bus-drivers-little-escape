# Rosa

Open [`index.html`](./index.html) to start on the illustrated map, then choose
between the FiSh Game, the bus passenger I Spy game, Berry Shake, the separate
bus-window animation from route stop F, and the original Bus World experience.
The map has invisible click regions: the hand opens Bus World, the fish opens
FiSh, the berry tree opens Berry Shake, the eye opens I Spy, and the bus symbol
opens the bus-window animation. While a game is open, you can switch between
games without leaving the page.

The original experience remains available in [`bus-world.html`](./bus-world.html),
and the standalone games can also be opened directly:

- [FiSh Game](./to%20jinhee%20kim/index%20(2).html)
- [I Spy on the Bus](./to%20jinhee%20kim/bus-game.html)
- [Berry Shake](./new-game.html)
- [Bus-window animation (route stop F)](./bus-world.html#route-f)

Camera-based features require camera permission and a secure page. To run the
games locally on Windows, double-click [`start-local-server.bat`](./start-local-server.bat),
leave its window open, then visit <http://localhost:8000/>. Choose **Allow**
when the browser asks for camera access. To stop the local server, close its
window or press Ctrl+C. When hosted online, use HTTPS (for example, GitHub Pages).

## Publish with GitHub Pages

The site is static and needs no build step. To publish it:

1. Push this repository to GitHub with the `main` branch.
2. In the repository, open **Settings → Pages** and set **Build and
   deployment → Source** to **GitHub Actions**.
3. Open **Actions** and wait for **Deploy static games to GitHub Pages** to
   finish. Future pushes to `main` publish automatically; you can also run the
   workflow manually from **Actions**.
4. Open the Pages URL shown in the workflow run. For a project repository, it
   is usually `https://<owner>.github.io/<repository>/`.

The root `index.html` is the game map and entry point. Its links and game assets
use relative paths, so the games work from a project-site URL as well as a
custom domain. Camera-based games require HTTPS and browser camera permission;
GitHub Pages provides HTTPS. Keep the existing repository file and folder
names (including spaces and capitalization) unchanged when uploading, as the
published site uses case-sensitive paths.
