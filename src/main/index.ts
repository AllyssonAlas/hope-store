import { app } from '#/main/config/app';
import { env } from '#/main/config/env';

app.listen(env.port, (err) => {
  if (err) {
    console.error('Error starting server:', err);
  } else {
    console.log(`Server running at http://localhost:${env.port}`);
  }
});
