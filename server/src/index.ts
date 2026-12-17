import { app } from "./app.js";
import { env } from "./env.js";

// On Vercel the default export is served as a function, so there is no port to listen on.
// Locally (npm run dev / npm start) it runs as a normal server.
if (!process.env.VERCEL) {
  app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

export default app;
