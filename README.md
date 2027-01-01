# Harvard Accessibility Liaisons (beta demo)

Student class project, not an official Harvard site. The demo in `demo/` runs on made-up people; `client/` and `server/` are the original Angular and Node source.

## Sample or live data
`demo/mock.js` answers the app's API calls in the browser with made-up people. Changes last until the tab closes.
No outside service is called, so there is nothing to fall back from.

To go live:
- **Backend:** run `server/` (Express) on a host. GitHub Pages cannot run it.
- **Database:** MongoDB, used through Mongoose. Its address goes in an environment variable, never in the code.
- **Switch:** set `LIVE_DATA_URL` in `demo/data-mode.js` to the server's address. That turns off the made-up people,
  the Beta tag and the "Beta mode: mock data" banner. The server must allow requests from this site (CORS).
- **Security:** the API has no sign-in, so anyone who can reach it can add, change or delete people. Add sign-in first.
- **Cost:** hosting may cost money and needs the owner's approval.
- **Open decisions:** whether it should be live at all, and permission to list real people and use the Harvard name.
