import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LandingPage } from "./features/landing-page/landing-page";
import { ZardToastComponent } from "@shared/components/toast/toast.component";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    LandingPage,
    ZardToastComponent
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('zardui-test');
}
