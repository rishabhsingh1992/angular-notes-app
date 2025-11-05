import { effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  theme$ = signal<'light' | 'dark'>(
    localStorage['theme'] || this.systemTheme()
  );

  constructor() {
    effect(() => {
      document.documentElement.classList.toggle(
        'dark',
        this.theme$() === 'dark'
      );
    });
  }

  private systemTheme(): 'light' | 'dark' {
    const theme = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
    return theme;
  }

  toggleColorScheme(preferredTheme: string) {
    localStorage['theme'] = preferredTheme;
    this.theme$.set(localStorage['theme']);

    document.documentElement.classList.toggle('dark');
  }
}
