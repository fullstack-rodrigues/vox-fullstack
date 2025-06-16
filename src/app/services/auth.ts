import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  #userSignal = signal<User | null>(null);
  http = inject(HttpClient);
  user = this.#userSignal.asReadonly();
  router = inject(Router);
  isLoggedIn = computed(() => !!this.user());
  private readonly LOCALSTORAGE_KEY = 'vox_user';


  constructor() {
    effect(() => {
      this.loadUserFromStorage();
      const user = this.user();
      if (user) {
        localStorage.setItem(this.LOCALSTORAGE_KEY, JSON.stringify(user));
      }
    })
  }

  loadUserFromStorage() {
    const json = localStorage.getItem(this.LOCALSTORAGE_KEY);

    if (json) {
      const user = JSON.parse(json);
      this.#userSignal.set(user);
    }
  }

  async login(user: Partial<User>): Promise<User> {
    const login$ = this.http.post<User>(`${environment.apiRoot}/login`, user);
    const res = await firstValueFrom(login$);
    this.#userSignal.set(res);
    return res;
  }

  logout() {
    localStorage.removeItem(this.LOCALSTORAGE_KEY)
    this.#userSignal.set(null);
    this.router.navigateByUrl('/')
  }

}
