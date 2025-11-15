import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';

// --- THIS IS THE FIX ---
// Import the server provider here
import { provideServerRendering } from '@angular/platform-server';

// Import your main config from the file we just fixed
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering() // <-- It belongs here
  ]
};

// This merges the main config and the server config
export const config = mergeApplicationConfig(appConfig, serverConfig);