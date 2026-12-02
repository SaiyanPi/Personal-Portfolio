import { Routes } from '@angular/router';

export const routes: Routes = [
  // { path: '', component: Home },
  // { path: 'home', component: Home },
  // { path: 'aboutMe', component: AboutMe },
  // { path: 'techStacks', component: TechStacks },
  // { path: 'projects', component: Projects },
  // { path: 'contactMe', component: Contact }

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home').then(m => m.Home)
  },
  {
    path: 'aboutMe',
    loadComponent: () =>
      import('./about-me/about-me').then(m => m.AboutMe)
  },
  {
    path: 'techStacks',
    loadComponent: () =>
      import('./tech-stacks/tech-stacks').then(m => m.TechStacks)
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./my-projects/my-projects').then(m => m.Projects)
  },
  {
    path: 'contactMe',
    loadComponent: () =>
      import('./contact-me/contact-me').then(m => m.Contact)
  }
]
