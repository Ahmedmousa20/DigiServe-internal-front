import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SpinnerComponent } from '../../shared/spinner/spinner.component';
import { CommonModule } from '@angular/common';
import { ToasterComponent } from '@/services/shared/toaster/toaster.component';
import { ToastModule } from 'primeng/toast';
import { BaseAppComponent } from './base-app/base-app.component';
import { AuthService } from '@/services/auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SpinnerComponent, CommonModule, ToasterComponent, ToastModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent extends BaseAppComponent implements OnInit {
  private authService2 = inject(AuthService);

  override ngOnInit(): void {
    this.authService2.initUserFromCookie();
  }
}
