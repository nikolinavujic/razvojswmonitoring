import { Component, OnInit, inject } from '@angular/core';
import {ConfigService} from "../../services/config-service";
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-configuration',
  templateUrl: './configuration.html',
  styleUrl: './configuration.css',
  imports: [FormsModule]
})
export class Configuration implements OnInit {

  private configService = inject(ConfigService);

  protected configComponentVisits = this.configService.configComponentVisits;

  userName: string = this.configService.userName();

  ngOnInit(): void {
    this.configService.incrementConfigComponentVisits();
  }

  setUserName() {
    this.configService.setUserName(this.userName);
  }
}
