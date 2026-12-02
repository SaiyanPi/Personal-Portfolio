import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'me-my-projects',
  styleUrl: './my-projects.css',
  templateUrl: './my-projects.html',
})
export class Projects {

  githubProfile = 'https://github.com/SaiyanPi';

  projects = [

    // 1. Expense Tracker Frontend
    {
      title: 'Expense Tracker Frontend',

      featured: false,

      SoloProject: true,

      icon: 'fa-solid fa-wallet',

      description: `Expense management application built
      with Angular. Designed to manage personal
      finances through expense tracking, budget management,
      interactive dashboards, and real-time notifications.`,

      screenshots: [
        {
          src: '/images/projects/expensetracker/Dashboard1.png',
          alt: 'Expense Tracker dashboard'
        },
        {
          src: '/images/projects/expensetracker/LandingPage.png',
          alt: 'Expense management landing page'
        },
        {
          src: '/images/projects/expensetracker/Notification1.png',
          alt: 'Budget management notification'
        },
        {
          src: '/images/projects/expensetracker/RegisterPage.png',
          alt: 'Register page'
        },
        {
          src: '/images/projects/expensetracker/LandingPagePhone.png',
          alt: 'Responsive landing page on mobile'
        }
      ],

      technologies: [
        'Angular',
        'TypeScript',
        'RxJS',
        'SignalR',
        'Chart.js',
        'Bootstrap'
      ],

      features: [
        'JWT authentication and automatic token refresh',
        'Advanced filtering, searching, sorting, pagination, and data exporting',
        'Budget management and utilization tracking',
        'Interactive financial dashboards and visualizations',
        'Real-time notifications using SignalR',
        'Responsive design for mobile and desktop devices',
        'Lazy loading'
      ],

      repositories: [
        {
          label: 'Source Code',
          url: 'https://github.com/SaiyanPi/ExpenseTracker-Frontend'
        }
      ],

      demoUrl: null
    },

    // 2. Expense Tracker Backend
    {
      title: 'Expense Tracker API',

      featured: false,

      SoloProject: true,

      icon: 'fa-solid fa-plug',

      description: `Enterprise-grade Expense Tracker backend system built ASP.NET
      Core and Entity Framework Core, designed to handle complex business logic
      and data management with a strong focus on architecture, security,
      observability, and maintainability.`,

      screenshots: [
        {
          src: '/images/projects/expensetracker/API1.png',
          alt: 'Expense Tracker API endpoints'
        },
        {
          src: '/images/projects/expensetracker/API2.png',
          alt: 'Expense Tracker API endpoints'
        },
        {
          src: '/images/projects/expensetracker/API3.png',
          alt: 'Expense Tracker API endpoints'
        },
        {
          src: '/images/projects/expensetracker/API4.png',
          alt: 'Expense Tracker API schemas'
        }
      ],

      technologies: [
        'CLEAN Pattern Architecture',
        'ASP.NET Core',
        'ASP.NET Core Identity',
        'EF Core',
        'SQL Server',
        'CQRS',
        'MediatR',
        'AutoMapper',
        'SmsGateway',
        'smtp4dev',
        'OpenTelemetry',
        'Serilog',
        'Swagger',
      ],

      features: [
        'RESTful API development',
        'JWT authentication and automatic token refresh',
        'Advanced filtering, searching, sorting, pagination, and data exporting',
        'Budget management and utilization tracking',
        'Business & technical observability metrics',
        'Soft delete and restore functionality',
        'User and entity activity timelines and many more',
        'SmsGateway integration for sms simulation',
        'smtp4dev integration for email simulation',
      ],

      repositories: [
        {
          label: 'Source Code',
          url: 'https://github.com/SaiyanPi/ExpenseTracker-Backend/tree/master/backend'
        }
      ],

      demoUrl: null
    },

    // 3. Personal Portfolio Website
    {
      title: 'Personal Portfolio Website',

      featured: false,

      SoloProject: true,

      icon: 'fa-solid fa-user',

      description: `Portfolio website built with Angular, showcasing my skills, projects, and experience.
      It features a responsive design, smooth scrolling, and interactive elements to provide an engaging user
      experience.`,

      screenshots: [
        {
          src: '/images/projects/portfolio/home.png',
          alt: 'Portfolio Website Home'
        },
        {
          src: '/images/projects/portfolio/contact.png',
          alt: 'Portfolio Website ContactMe'
        },
        {
          src: '/images/projects/portfolio/phoneProjectView.png',
          alt: 'Portfolio Website phone view'
        },
        {
          src: '/images/projects/portfolio/projects.png',
          alt: 'Portfolio Website projects'
        },
        {
          src: '/images/projects/portfolio/tech.png',
          alt: 'Portfolio Website technologies'
        }
      ],

      technologies: [
        'Angular',
        'TypeScript',
        'rxjs',
        'HTML/CSS',
        'Bootstrap',
        'Font Awesome'
      ],

      features: [
        'Responsive design for mobile and desktop devices',
        'Smooth scrolling and navigation',
        'Interactive elements and animations',
        'Contact form with Web3Forms integration',
        'Project showcase with screenshots and descriptions'
      ],

      repositories: [
        {
          label: 'Source Code',
          url: 'https://github.com/SaiyanPi/Personal-Portfolio'
        }
      ],

      demoUrl: 'https://personal-portfolio-eta-liard-65.vercel.app/home'
    },

    // 4. Multi-Tenant Task Manager
    {
      title: 'Multi-Tenant Task Manager',

      featured: false,

      SoloProject: true,

      icon: 'fa-solid fa-list-check',

      description: `A backend application built with ASP.NET Core Web API
      that implements multi-tenant architecture, task management,
      project assignment workflows, and real-time notifications.`,

      screenshots: [
        {
          src: '/images/projects/multitask/api1.png',
          alt: 'Task Manager API Swagger endpoints'
        },
        {
          src: '/images/projects/multitask/api2.png',
          alt: 'Task Manager API Swagger endpoints'
        },
        {
          src: '/images/projects/multitask/schemas.png',
          alt: 'Task Manager API Swagger schemas'
        }
      ],

      technologies: [
        'ASP.NET Core',
        'ASP.NET Core Identity',
        'Entity Framework Core',
        'SQL Server',
        'AutoMapper',
        'SignalR'
      ],

      features: [
        'RESTful API development',
        'Multi-tenant architecture with tenant resolution',
        'Task and project assignment workflows',
        'Authentication and authorization',
        'Policy-based access control',
        'Activity logging',
        'Real-time notifications using SignalR'
      ],

      repositories: [
        {
          label: 'Source Code',
          url: 'https://github.com/SaiyanPi/Multi-Tenant-Task-Manager-Server-/tree/master/MultiTenantTaskManager'
        }
      ],

      demoUrl: null
    },

    // 5. PonyRacer
    {
      title: 'PonyRacer',

      featured: false,

      SoloProject: true,

      icon: 'fa-solid fa-flag-checkered',

      description: `A real-time race viewing platform that allows
      authenticated users to watch live races, place bets,
      and track their scores through dynamic updates.`,

      screenshots: [
        {
          src: '/images/projects/ponyracer/pony1.png',
          alt: 'PonyRacer list of races'
        },
        {
          src: 'images/projects/ponyracer/race.png',
          alt: 'Pony race'
        },
        {
          src: 'images/projects/ponyracer/score.png',
          alt: 'PonyRacer user score history'
        }
      ],

      technologies: [
        'Angular',
        'TypeScript',
        'RxJS',
        'Chart.js'
      ],

      features: [
        'Authenticated race viewing',
        'Real-time race updates',
        'Betting functionality and outcome tracking',
        'Dynamic score updates',
        'Score and betting performance visualization',
        'Internationalization'
      ],

      repositories: [
        {
          label: 'Source Code',
          url: 'https://github.com/SaiyanPi/Ponyracer'
        }
      ],

      demoUrl: null
    },

  ];

}
