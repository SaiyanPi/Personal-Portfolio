import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'me-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly navbarCollapsed = signal(true);

  protected toggleNavbar(): void {
    this.navbarCollapsed.set(!this.navbarCollapsed());
  }
}
