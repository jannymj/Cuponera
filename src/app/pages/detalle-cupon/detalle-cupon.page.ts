import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { CuponesService } from '../../services/cupones.service';
import { Cupon } from '../../models/cupon.model';

@Component({
  selector: 'app-detalle-cupon',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './detalle-cupon.page.html',
  styleUrls: ['./detalle-cupon.page.scss'],
})
export class DetalleCuponPage implements OnInit {
  cupon!: Cupon;

  constructor(
    private ar: ActivatedRoute,
    private srv: CuponesService,
    private alert: AlertController
  ) {}

  async ngOnInit() {
    await this.srv.init();
    const id = this.ar.snapshot.paramMap.get('id')!;
    this.cupon = this.srv.getById(id);
  }

  async canjear() {
    if (!this.cupon || this.cupon.usado) return;

    const a = await this.alert.create({
      header: 'Canjear cupón',
      message: 'Al confirmar, el cupón quedará marcado como USADO y no se podrá deshacer.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sí, canjear',
          handler: async () => {
            await this.srv.marcarUsado(this.cupon.id, true);
            this.cupon = this.srv.getById(this.cupon.id);
          },
        },
      ],
    });
    await a.present();
  }

  getStripClass(cat?: string) {
    return {
      'strip-comida':  cat === 'Comida',
      'strip-snacks':  cat === 'Snacks',
      'strip-bebidas': cat === 'Bebidas',
      'strip-postres': cat === 'Postres',
      'strip-cine':    cat === 'Cine',
      'strip-tiendas': cat === 'Tiendas',
      'strip-makeup':  cat === 'Makeup',
      'strip-super':   cat === 'Super',
      'strip-otros':  !cat || cat === 'Otros'
    };
  }
}
