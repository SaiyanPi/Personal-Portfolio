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

    // 1. Expense Tracker
    {
      title: 'Expense Tracker',

      featured: false,

      icon: 'fa-solid fa-wallet',

      description: `A full-stack expense management application built
      with Angular and ASP.NET Core. Designed to manage personal
      finances through expense tracking, budget management,
      interactive dashboards, and real-time notifications.`,

      technologies: [
        'Angular',
        '.NET',
        'ASP.NET Core',
        'ASP.NET Core Identity',
        'Entity Framework Core',
        'SQL Server',
        'SignalR',
        'Chart.js',
        'Bootstrap'
      ],

      features: [
        'JWT authentication and automatic token refresh',
        'Expense CRUD with advanced filtering and pagination',
        'Budget management and utilization tracking',
        'Interactive financial dashboards and visualizations',
        'Real-time notifications using SignalR',
        'Clean Architecture and CQRS with MediatR'
      ],

      githubUrl: 'https://github.com/SaiyanPi/ExpenseTracker-Frontend',

      demoUrl: null
    },

    // 2. Multi-Tenant Task Manager
    {
      title: 'Multi-Tenant Task Manager',

      featured: false,

      icon: 'fa-solid fa-list-check',

      description: `A backend application built with ASP.NET Core Web API
      that implements multi-tenant architecture, task management,
      project assignment workflows, and real-time notifications.`,

      technologies: [
        'ASP.NET Core',
        'ASP.NET Core Identity',
        'C#',
        'Entity Framework Core',
        'SQL Server',
        'SignalR'
      ],

      features: [
        'Multi-tenant architecture with tenant resolution',
        'Task and project assignment workflows',
        'Authentication and authorization',
        'Policy-based access control',
        'Activity logging',
        'Real-time notifications using SignalR'
      ],

      githubUrl: 'https://github.com/SaiyanPi/Multi-Tenant-Task-Manager-Server-',

      demoUrl: null
    },

    // 3. PonyRacer
    {
      title: 'PonyRacer',

      featured: false,

      icon: 'fa-solid fa-flag-checkered',

      description: `A real-time race viewing platform that allows
      authenticated users to watch live races, place bets,
      and track their scores through dynamic updates.`,

      technologies: [
        'Angular',
        'TypeScript',
        'RxJS',
        'Chart.js',
        'Real-Time Communication'
      ],

      features: [
        'Authenticated race viewing',
        'Real-time race updates',
        'Betting functionality and outcome tracking',
        'Dynamic score updates',
        'Score and betting performance visualization'
      ],

      githubUrl: 'https://github.com/SaiyanPi/Ponyracer',

      demoUrl: null
    },

    // 4. Company Employee API
    {
      title: 'Company Employee API',

      featured: false,

      icon: 'fa-solid fa-building',

      description: `A RESTful Web API developed using .NET 6,
      ASP.NET Core, and Entity Framework Core.
      Focused on understanding backend architecture,
      service layers, and repository patterns.`,

      technologies: [
        '.NET 6',
        'ASP.NET Core',
        'Entity Framework Core',
        'C#',
        'SQL Server'
      ],

      features: [
        'RESTful API development',
        'Service layer implementation',
        'Repository pattern',
        'Entity Framework Core integration',
        'Structured application architecture'
      ],

      githubUrl: 'https://github.com/SaiyanPi/Company-Employee-API-',

      demoUrl: null
    }

  ];

}
