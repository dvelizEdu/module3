// src/app/components/settings/settings.component.ts
import { Component } from '@angular/core';
import * as AppSettings from '@nativescript/core/application-settings';

@Component({
  selector: 'app-settings',
  template: `
    <StackLayout>
      <TextField [(ngModel)]="username" hint="Nombre de usuario"></TextField>
      <Button text="Guardar" (tap)="save()"></Button>
    </StackLayout>
  `
})
export class SettingsComponent {
  username: string = AppSettings.getString('username', '');

  save() {
    AppSettings.setString('username', this.username);
  }
}
