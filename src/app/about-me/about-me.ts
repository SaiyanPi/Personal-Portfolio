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

    heading: 'Passionate about creating, building and learning.',

    description: `I'm a self-taught Full Stack Developer with a strong
    interest in building modern web applications using .NET and Angular.`,

    journey: `Over the past 2.5 years, I've dedicated myself to learning
    software development, starting from the fundamentals of programming.
    Along the way, I've worked with C#, TypeScript, JavaScript, ASP.NET Core,
    Angular, and various other technologies. I've also built projects that
    helped me turn theoretical knowledge into practical experience.`,

    philosophy: `I believe becoming a good developer goes beyond knowing
    programming languages and frameworks. It's about understanding problems,
    writing maintainable code, continuously learning, and improving the way
    we approach software development.`,

    details: [
      { label: 'Name', value: 'Neerajan Rai' },
      { label: 'Role', value: 'Full Stack Developer' },
      { label: 'Backend', value: '.NET / ASP.NET Core' },
      { label: 'Frontend', value: 'Angular / TypeScript' },
      { label: 'Email', value: 'zlamsong6@gmail.com' },
      { label: 'Phone', value: '9741880481' },
    ],

    resumeUrl: 'assets/files/resume.pdf'

  };
}
