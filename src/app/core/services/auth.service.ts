import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { tap } from 'rxjs';
import { LoginResponse } from '../models/user.model';

const TOKEN_KEY = 'token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  token = signal<string | null>(this.readToken());
  isLoggedIn = computed(() => this.token() !== null);

  login(username: string , password: string ) {
    return this.http
      .post<LoginResponse>('https://dummyjson.com/auth/login', { username, password })
      .pipe(tap((res) => this.saveToken(res.accessToken)));
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem(TOKEN_KEY);
    }
    this.token.set(null);
  }

  private saveToken(token: string): void {
    if (this.isBrowser) {
      localStorage.setItem(TOKEN_KEY, token);
    }
    this.token.set(token);
  }

  private readToken(): string | null {
    return this.isBrowser ? localStorage.getItem(TOKEN_KEY) : null;
  }
}