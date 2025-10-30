import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Route } from '@angular/router';
import { AppComponent } from './app/app.component';
import { CourseAdminComponent } from './app/pages/course-admin/course-admin.component';

const routes: Route[] = [
  { path: '', component: CourseAdminComponent }
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
}).catch(err => console.error(err));
