import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Message } from '../models/message';
import { Web3formsResponse } from '../models/web3forms-response';
import { environment } from '../../environments/environment';

@Service()
export class ContactService {
  private readonly http = inject(HttpClient);

  sendMessage(message: Message) {
    const url = environment.apiUrl;

    const payload = {
      access_key: environment.accessKey,
      from_name: 'Portfolio Website',
      name: message.name,
      email: message.email,
      subject: message.subject,
      message: message.message
    }

    return this.http.post<Web3formsResponse>(url, payload);
  }
}
