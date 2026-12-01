import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'me-about-me',
  styleUrl: './about-me.css',
  templateUrl: './about-me.html',
})
export class AboutMe {
  aboutContent = {
    name: 'Neerajan Rai',

    image: '/images/profile.png',

    heading: 'Driven by curiosity, guided by growth.',

    description: `I'm a self-taught Full Stack Developer with a strong interest in building modern web
    applications using .NET and Angular.`,

    introduction: `Originally from Sankhuwasabha in eastern Nepal, I come from a humble background.
    I hold a Bachelor's degree in Computer Engineering from Purbanchal University, where I was first
    introduced to programming through C and C++.`,

    journey: `Over the past 2.5 years, I've focused on learning full-stack software development,
    gradually building on those fundamentals. Along the way, I've taught myself C#, JavaScript, and
    TypeScript and explored technologies like ASP.NET Core and Angular. I've also built projects that
    have helped me apply what I've learned, tackle practical challenges, and develop a better
    understanding of software development.`,

    philosophy: `I believe becoming a good developer goes beyond knowing programming languages and
    frameworks. It's about understanding problems, writing maintainable code, learning from mistakes,
    continuously improving, and finding better ways to approach software development.`,

    details: [
      { 
        label: 'Name', 
        icon: 'fa-solid fa-user',
        value: 'Neerajan Rai' 
      },
      { 
        label: 'Role', 
        icon: 'fa-solid fa-briefcase',
        value: 'Junior Full Stack Developer' 
      },
      { 
        label: 'Backend', 
        icon: 'fa-solid fa-server',
        value: '.NET / ASP.NET Core' 
      },
      { 
        label: 'Frontend', 
        icon: 'fa-solid fa-code',
        value: 'Angular / TypeScript' 
      },
      { 
        label: 'Email', 
        icon: 'fa-solid fa-envelope',
        value: 'zlamsong6@gmail.com' },
      { 
        label: 'Phone', 
        icon: 'fa-solid fa-phone',
        value: '9741880481' },
    ],

    resumeUrl: '/document/Neerajan-Rai-Resume.pdf'

  };
}
