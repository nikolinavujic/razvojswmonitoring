import { Component, inject } from '@angular/core';
import {ConfigService} from "../../services/config-service";
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterLink, RouterLinkActive, RouterOutlet]
})
export class App {

  // protected: dostupno sablonu ove komponente, ali ne i drugim klasama
  protected userName = inject(ConfigService).userName;
}
