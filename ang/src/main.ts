import { bootstrapApplication } from '@angular/platform-browser';
import { TodoAppComponent } from './app/components/todo-app/todo-app.component';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

bootstrapApplication(TodoAppComponent, {
  providers: [
    provideRouter([]),
    provideHttpClient(withFetch()), // Optional: enables use of modern `fetch`
  ],
});
