import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { company } from '../../data/site-data';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container-shell pt-12">
      <p class="text-xs font-extrabold uppercase tracking-[.18em] text-brand-600">Informacje prawne</p>
      <h1 class="mt-4 text-[clamp(2.25rem,3.5vw,4.75rem)] font-extrabold tracking-tight text-ink">Polityka prywatności</h1>
    </div>

    <article class="container-shell max-w-4xl space-y-8 text-sm leading-7 text-slate-600">
      <p>
        Polityka opisuje, w jaki sposób przetwarzane są dane podczas korzystania z serwisu MAX-DAM
        dostępnego pod adresem maxdam.pl. Obejmuje dane podawane w zapytaniach oraz informacje
        techniczne związane z wyświetlaniem strony.
      </p>

      <section>
        <h2 class="text-xl font-extrabold text-ink">1. Administrator danych</h2>
        <p class="mt-3">
          Administratorem danych osobowych jest {{ company.name }}, {{ company.address }}.
          Kontakt w sprawach danych: <a class="font-semibold text-brand-700 underline" [href]="'mailto:' + company.email">{{ company.email }}</a>,
          telefon: {{ company.phone }}.
        </p>
      </section>

      <section>
        <h2 class="text-xl font-extrabold text-ink">2. Jakie dane i w jakim celu przetwarzamy</h2>
        <p class="mt-3">
          Jeżeli kontaktujesz się z nami przez formularz, podajesz imię i nazwisko, adres e-mail,
          temat oraz treść wiadomości. Możesz też przekazać dane dobrowolnie w treści wiadomości
          lub podczas kontaktu telefonicznego.
        </p>
        <ul class="mt-3 list-disc space-y-2 pl-6">
          <li>
            Odpowiadamy na zapytania i prowadzimy korespondencję. Podstawą jest art. 6 ust. 1
            lit. b RODO, jeżeli kontakt dotyczy działań przed zawarciem umowy na Twoje żądanie,
            albo art. 6 ust. 1 lit. f RODO, gdy odpowiadamy na inne zapytanie.
          </li>
          <li>
            Możemy zachować korespondencję w celu ustalenia, dochodzenia lub obrony roszczeń.
            Podstawą jest nasz prawnie uzasadniony interes, zgodnie z art. 6 ust. 1 lit. f RODO.
          </li>
          <li>
            Podczas korzystania ze strony dostawca hostingu może przetwarzać dane techniczne
            żądania, takie jak adres IP, czas żądania i informacje o przeglądarce, aby dostarczać
            i zabezpieczać stronę.
          </li>
        </ul>
      </section>

      <section>
        <h2 class="text-xl font-extrabold text-ink">3. Formularz kontaktowy</h2>
        <p class="mt-3">
          Formularz nie wysyła danych do serwera tej strony. Po wybraniu przycisku „Wyślij
          wiadomość” przeglądarka otwiera skonfigurowany program pocztowy z przygotowaną treścią.
          Dane zostaną przekazane nam dopiero wtedy, gdy samodzielnie wyślesz wiadomość. Wysłana
          korespondencja trafia na skrzynkę {{ company.email }} obsługiwaną przez WP Poczta.
        </p>
        <p class="mt-3">
          Podanie imienia i nazwiska, adresu e-mail oraz treści wiadomości jest dobrowolne, ale
          niezbędne, abyśmy mogli odpowiedzieć na zapytanie przez e-mail.
        </p>
      </section>

      <section>
        <h2 class="text-xl font-extrabold text-ink">4. Odbiorcy danych i usługi zewnętrzne</h2>
        <p class="mt-3">
          W zależności od sposobu korzystania ze strony dane techniczne mogą być przetwarzane
          przez dostawcę hostingu GitHub Pages (GitHub). Wysłana przez Ciebie wiadomość jest
          obsługiwana przez dostawcę poczty WP Poczta.
        </p>
        <p class="mt-3">
          Strona pobiera czcionki z Google Fonts, a część zdjęć z serwerów Unsplash. Przy
          pobieraniu tych zasobów odpowiedni dostawca może otrzymać adres IP oraz informacje
          techniczne niezbędne do obsługi żądania. Link do mapy prowadzi do Google Maps; po jego
          wybraniu zastosowanie mają zasady prywatności Google.
        </p>
        <p class="mt-3">
          Dostawcy mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym. W takim przypadku
          przekazanie powinno odbywać się z zastosowaniem mechanizmów wymaganych przez RODO.
          Aktualne informacje o przetwarzaniu i zabezpieczeniach są dostępne w dokumentach
          dostawców:
          <a class="font-semibold text-brand-700 underline" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub</a>,
          <a class="font-semibold text-brand-700 underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a>
          oraz
          <a class="font-semibold text-brand-700 underline" href="https://unsplash.com/privacy" target="_blank" rel="noopener noreferrer">Unsplash</a>.
        </p>
      </section>

      <section>
        <h2 class="text-xl font-extrabold text-ink">5. Okres przechowywania</h2>
        <p class="mt-3">
          Korespondencję przechowujemy przez czas potrzebny do obsługi zapytania i zakończenia
          związanych z nim rozmów. Później możemy ją przechowywać, jeśli jest to niezbędne do
          ustalenia, dochodzenia lub obrony roszczeń — do czasu ich przedawnienia lub zakończenia
          postępowania. Dane techniczne związane z hostingiem są przechowywane zgodnie z zasadami
          dostawcy hostingu.
        </p>
      </section>

      <section>
        <h2 class="text-xl font-extrabold text-ink">6. Twoje prawa</h2>
        <p class="mt-3">
          W granicach określonych przez RODO możesz żądać dostępu do danych, ich sprostowania,
          usunięcia lub ograniczenia przetwarzania. Możesz również wnieść sprzeciw wobec
          przetwarzania opartego na naszym prawnie uzasadnionym interesie, a w przypadkach
          przewidzianych prawem — skorzystać z prawa do przenoszenia danych. W celu realizacji
          praw skontaktuj się z administratorem pod adresem {{ company.email }}.
        </p>
        <p class="mt-3">
          Przysługuje Ci także prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.
        </p>
      </section>

      <section>
        <h2 class="text-xl font-extrabold text-ink">7. Pliki cookies, pamięć podręczna i analityka</h2>
        <p class="mt-3">
          Kod serwisu nie zapisuje własnych plików cookies ani danych formularza w pamięci
          localStorage lub sessionStorage oraz nie zawiera narzędzi analitycznych ani reklamowych.
          Przeglądarka może przechowywać pobrane pliki strony w standardowej pamięci podręcznej,
          aby przyspieszyć ich ponowne wyświetlanie.
        </p>
        <p class="mt-3">
          Nie osadzamy mapy Google na stronie — udostępniamy do niej zewnętrzny link. Dostawcy
          zewnętrznych zasobów i hostingu mogą stosować własne rozwiązania techniczne opisane w
          ich politykach prywatności.
        </p>
      </section>

      <section>
        <h2 class="text-xl font-extrabold text-ink">8. Zautomatyzowane decyzje</h2>
        <p class="mt-3">
          Dane z zapytań nie są wykorzystywane do podejmowania decyzji w sposób zautomatyzowany,
          w tym do profilowania.
        </p>
      </section>

      <section>
        <h2 class="text-xl font-extrabold text-ink">9. Zmiany polityki i kontakt</h2>
        <p class="mt-3">
          Polityka może być aktualizowana, jeżeli zmieni się sposób działania serwisu lub
          przetwarzania danych. W sprawach związanych z prywatnością skontaktuj się z
          administratorem, korzystając z danych podanych w sekcji 1.
        </p>
      </section>

      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <a routerLink="/" class="inline-flex font-semibold text-brand-700 hover:underline">← Wróć na stronę główną</a>
        <p class="text-sm text-slate-500 sm:text-right">Ostatnia aktualizacja: 22 grudnia 2026 r.</p>
      </div>
    </article>
  `
})
export class PrivacyPolicyComponent {
  company = company;
}
