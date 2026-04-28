import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  name = '';
  email = '';
  password = '';
  loginEmail = '';
  loginPassword = '';
  loggedUser: any = null;

  register() {
    const user = {
      name: this.name,
      email: this.email,
      password: this.password
    };
    localStorage.setItem('user', JSON.stringify(user));
    alert('User registered');
  }

  login() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.email === this.loginEmail && user.password === this.loginPassword) {
      this.loggedUser = user;
    } else {
      alert('Invalid login');
    }
  }
}
