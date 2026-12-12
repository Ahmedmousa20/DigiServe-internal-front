import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from '@/configs/app.config';
import { AppComponent } from '@/features/app/app.component';
import { registerLocaleData } from '@angular/common';
import localeAr from '@angular/common/locales/ar';

registerLocaleData(localeAr);
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
