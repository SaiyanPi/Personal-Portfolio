import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutMe } from './about-me/about-me';
import { TechStacks } from './tech-stacks/tech-stacks';
import { Contact } from './contact-me/contact-me';
import { Projects } from './my-projects/my-projects';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'aboutMe', component: AboutMe },
  { path: 'techStacks', component: TechStacks },
  { path: 'projects', component: Projects },
  { path: 'contactMe', component: Contact }

]
