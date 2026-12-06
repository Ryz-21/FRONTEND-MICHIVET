import { Component } from '@angular/core';
import { LandingComponent } from './features/landing/landing.component';

@Component({
  imports: [LandingComponent],
  selector: 'app-root',
  template: '<app-landing />',
})
export class App {}
