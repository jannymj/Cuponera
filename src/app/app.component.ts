import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { CuponesService } from './services/cupones.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {
  constructor(private cuponesSrv: CuponesService) {}

  async ngOnInit() {
    await this.cuponesSrv.init();
  }
}
