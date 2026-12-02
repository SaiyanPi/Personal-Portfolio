import { Component, inject, OnDestroy, signal } from '@angular/core';
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { ContactService } from '../services/contact-service';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [FormField, FormRoot],
  selector: 'me-contact-me',
  styleUrl: './contact-me.css',
  templateUrl: './contact-me.html',
})
export class Contact implements OnDestroy {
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

  // handling message sending --------------------------------------------------------------------------

  ngOnDestroy(): void {
    clearTimeout(this.messageTimeout);
  }

  private readonly contactService = inject(ContactService);

  private isSending = signal(false);

  protected readonly submissionSuccess = signal(false);

  protected readonly submissionMessage = signal('');

  private messageTimeout?: ReturnType<typeof setTimeout>;

  protected readonly fields = signal({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  protected readonly credentials = form(
    this.fields,
    f => {
      required(f.name);
      email(f.email);
      required(f.subject);
      required(f.message);
    },
    {
      submission: {
        action: async () => await this.onSubmit()
      }
    }
  )

  private async onSubmit() {
    clearTimeout(this.messageTimeout);
    this.isSending.set(true);
    this.submissionMessage.set('');
    this.submissionSuccess.set(false);
    const message = this.fields();

    try {
      const response = await firstValueFrom(this.contactService.sendMessage(message));
      if (response?.success) {
        this.showSubmissionMessage('Your message has been sent successfully!', true);

        // reset form fields after successful submission
        this.fields.set({
          name: '',
          email: '',
          subject: '',
          message: ''
        });

      } else {
        this.showSubmissionMessage('Unable to send your message.', false);
      }

    } catch (error) {
      console.error('Error sending message:', error);
      this.showSubmissionMessage('An error occurred while sending your message. Please try again later.', false);

    } finally {
      this.isSending.set(false);
    }
  }

  private showSubmissionMessage(message: string, success: boolean) {
    this.submissionSuccess.set(success);
    this.submissionMessage.set(message);

    clearTimeout(this.messageTimeout);

    this.messageTimeout = setTimeout(() => {
      this.submissionSuccess.set(false);
      this.submissionMessage.set('');
    }, 5000);
  }

}
