import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { tokenInterceptor } from './core/interceptors/token.interceptor';
import { provideAnimations } from '@angular/platform-browser/animations';

// --- THIS IS THE FIX ---
// This is the browser file, so it needs client hydration.
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    
    // *FIX*: This is the correct provider for the client/browser
    provideClientHydration(), 

    // This sets up HttpClient and registers your interceptor
    provideHttpClient(withInterceptors([tokenInterceptor])),
    
    // Needed for many UI component libraries
    provideAnimations()
    
    // We REMOVED provideServerRendering() from this file.
  ]
};