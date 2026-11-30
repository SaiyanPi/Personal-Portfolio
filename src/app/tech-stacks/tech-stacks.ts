import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'me-tech-stacks',
  styleUrl: './tech-stacks.css',
  templateUrl: './tech-stacks.html',
})
export class TechStacks {
  techCategories = [
    {
    title: 'Backend Development',
    icon: 'fa-solid fa-server',

      technologies: [
        {
          name: 'C#',
          icon: 'fa-solid fa-code'
        },
        {
          name: '.NET',
          icon: 'fa-solid fa-window-maximize'
        },
        {
          name: 'ASP.NET Core',
          icon: 'fa-solid fa-globe'
        },
        {
          name: 'ASP.NET Core Identity',
          icon: 'fa-solid fa-shield'
        },
        {
          name: 'Entity Framework Core',
          icon: 'fa-solid fa-database'
        },
        {
          name: 'REST APIs',
          icon: 'fa-solid fa-network-wired'
        },
        {
          name: 'API Architecture and Practices',
          icon: 'fa-solid fa-diagram-project'
        }
      ]
    },

    {
      title: 'Frontend Development',
      icon: 'fa-solid fa-laptop-code',

      technologies: [
        {
          name: 'Angular',
          icon: 'fa-brands fa-angular'
        },
        {
          name: 'TypeScript',
          icon: 'fa-solid fa-code'
        },
        {
          name: 'JavaScript',
          icon: 'fa-brands fa-js'
        },
        {
          name: 'HTML5',
          icon: 'fa-brands fa-html5'
        },
        {
          name: 'CSS3',
          icon: 'fa-brands fa-css3-alt'
        },
        {
          name: 'Bootstrap',
          icon: 'fa-brands fa-bootstrap'
        },
        {
          name: 'SignalR',
          icon: 'fa-solid fa-bell'
        }
      ]
    },

    {
      title: 'Database',
      icon: 'fa-solid fa-database',

      technologies: [
        {
          name: 'Microsoft SQL Server',
          icon: 'fa-solid fa-database'
        },
        {
          name: 'SQL',
          icon: 'fa-solid fa-table'
        }
      ]
    },

    {
      title: 'Tools & Workflow',
      icon: 'fa-solid fa-screwdriver-wrench',

      technologies: [
        {
          name: 'Git',
          icon: 'fa-brands fa-git-alt'
        },
        {
          name: 'GitHub',
          icon: 'fa-brands fa-github'
        },
        {
          name: 'Visual Studio',
          icon: 'fa-solid fa-laptop'
        },
        {
          name: 'VS Code',
          icon: 'fa-solid fa-code'
        },
        {
          name: 'Postman',
          icon: 'fa-solid fa-paper-plane'
        },
        {
          name: 'Docker',
          icon: 'fa-brands fa-docker'
        },
        {
          name: 'AI Tools',
          icon: 'fa-solid fa-robot'
        },

      ]
    }

  ];
}
