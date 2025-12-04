import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { CuponesService } from '../../services/cupones.service';
import { Cupon } from '../../models/cupon.model';

@Component({
  selector: 'app-cupones',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './cupones.page.html',
  styleUrls: ['./cupones.page.scss'],
})
export class CuponesPage implements OnInit {
  cupones: Cupon[] = [];
  view: Cupon[] = [];
  categorias: string[] = ['Todos','Comida','Snacks','Bebidas','Postres','Cine','Tiendas','Makeup','Super','Otros'];
  filtroCategoria = 'Todos';
  query = '';

  constructor(private srv: CuponesService, private nav: NavController) {}

  async ngOnInit() {
    await this.srv.init();
    this.cupones = this.srv.getAll();
    this.applyFilters();
  }

  abrir(c: Cupon){ this.nav.navigateForward(['/detalle-cupon', c.id]); }
  segmentChanged(){ this.applyFilters(); }
  searchChanged(){ this.applyFilters(); }

  private applyFilters(){
    const q = this.query.trim().toLowerCase();
    this.view = this.cupones.filter(c => {
      const byCat = this.filtroCategoria==='Todos' || c.categoria===this.filtroCategoria;
      const byQuery = !q || [c.titulo,c.negocio,c.descripcion,c.codigo,c.categoria].filter(Boolean).join(' ').toLowerCase().includes(q);
      return byCat && byQuery;
    });
  }

  getStripClass(cat?: string){
    return {
      'strip-comida': cat==='Comida',
      'strip-snacks': cat==='Snacks',
      'strip-bebidas': cat==='Bebidas',
      'strip-postres': cat==='Postres',
      'strip-cine': cat==='Cine',
      'strip-tiendas': cat==='Tiendas',
      'strip-makeup': cat==='Makeup',
      'strip-super': cat==='Super',
      'strip-otros': !cat || cat==='Otros'
    };
  }
}
