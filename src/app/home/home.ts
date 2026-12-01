import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'me-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  heroContent = {
    badge1: 'Junior Full Stack Developer',
    badge2: 'ASP.NET Core',
    badge3: 'Angular',
    name: 'Neerajan Rai',

    heading: 'Building digital experiences that matter',

    description: `I'm a passionate .NET and Angular developer who enjoys building clean, scalable,
    and user-friendly web applications. Always learning, building, and improving — often making mistakes
    along the way.`,

    profileImage: '/images/profile.png'
  }
}
