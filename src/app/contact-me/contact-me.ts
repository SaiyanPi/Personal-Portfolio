import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'me-contact-me',
  styleUrl: './contact-me.css',
  templateUrl: './contact-me.html',
})
export class Contact {

  contactInfo = [
    {
      label: 'Email',
      value: 'zlamsong6@gmail.com',
      icon: 'fa-solid fa-envelope',
      link: 'mailto:zlamsong6@gmail.com'
    },
    {
      label: 'Phone',
      value: '9741880481',
      icon: 'fa-solid fa-phone',
      link: 'tel:+9741880481'
    },
    {
      label: 'Location',
      value: 'Kathmandu, Nepal',
      icon: 'fa-solid fa-location-dot',
      link: null
    },
    {
      label: 'Availability',
      value: 'Open to opportunities',
      icon: 'fa-solid fa-briefcase',
      link: null
    }
  ];

  socialLinks = [
    {
      name: 'GitHub',
      icon: 'fa-brands fa-github',
      url: 'https://github.com/SaiyanPi'
    },
    {
      name: 'LinkedIn',
      icon: 'fa-brands fa-linkedin-in',
      url: 'https://www.linkedin.com/in/saiyan-3point14/'
    }
  ];

  onSubmit(event: Event): void {
    event.preventDefault();

    // Contact form submission will be implemented here.
  }

}
