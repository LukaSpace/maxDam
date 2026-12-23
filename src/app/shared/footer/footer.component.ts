import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { company } from '../../data/site-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-ink text-white py-4">
      <div class="container-shell flex flex-col gap-4 py-4 md:flex-row md:justify-between">
        <div class="flex flex-col gap-4">
          <div class="flex h-12 items-end gap-3">
            <img src="assets/logo.png" alt="Logo Max-Dam" class="h-12 w-auto brightness-0 invert">
            <span class="font-bold text-lg">{{company.name}}</span>
          </div>
          <p class="max-w-sm text-sm leading-7 text-slate-300">{{company.tagline}}</p>
          <a routerLink="/polityka-prywatnosci" class="text-sm font-semibold text-slate-300 underline-offset-4 hover:text-white hover:underline">Polityka prywatności</a>
        </div>

        <div class="flex flex-col gap-4">
          <h3 class="flex h-12 items-end font-bold text-lg">Kontakt</h3>
          <div>
            <p class="mb-2 text-sm leading-7 text-slate-300">Telefon: <a href="tel:+48668401280" class="text-white inline-block font-bold">{{ company.phone }}</a></p>
            <p class="mb-2 text-sm text-slate-300">E-mail: <a href="mailto:damczm@wp.pl" class="text-white inline-block font-bold">{{ company.email }}</a></p>
            <p class="text-sm text-slate-300">Adres: <a class="text-white inline-block font-bold" href="https://maps.google.com/?q=ul.+Tokarska+12,+44-151+Gliwice" target="_blank" rel="noopener noreferrer">{{ company.address }}</a></p>
          </div>
        </div>
      </div>

      <div class="text-center text-xs text-slate-400">
        Created by 
        <a href="https://lukaspace.github.io/main/#/" target="_blank" class="hover:underline">LukaSpace</a>.
        All rights reserved {{ year }} ©
      </div>
    </footer>
  `
})
export class FooterComponent {
  company = company;
  year = new Date().getFullYear();
}
