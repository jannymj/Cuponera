import { Injectable } from '@angular/core';
import { Cupon } from '../models/cupon.model';

class LocalPreferences {
  static async get(options: { key: string }): Promise<{ value: string | null }> {
    const value = localStorage.getItem(options.key);
    return { value };
  }
  static async set(options: { key: string; value: string }): Promise<void> {
    localStorage.setItem(options.key, options.value);
  }
}

const Preferences = LocalPreferences;
const KEY = 'CUPONES_V2';

@Injectable({ providedIn: 'root' })
export class CuponesService {
  private cupones: Cupon[] = [
    // ===== Comida callejera / snacks =====
    { id:'1',  titulo:'2x1 Café', negocio:'Café Aura', descripcion:'Aplica lunes-viernes', vencimiento:'2025-12-31', porcentaje:50, usado:false, categoria:'Bebidas', codigo:'AURA-2X1' },
    { id:'2',  titulo:'10% Makeup', negocio:'JeyBeauty', descripcion:'En compras > $300', vencimiento:'2025-12-31', porcentaje:10, usado:false, categoria:'Makeup', codigo:'JEY-10' },
    { id:'3',  titulo:'Taco gratis', negocio:'Doña Florinda', descripcion:'1 taco al pastor', vencimiento:'2025-12-31', usado:false, categoria:'Comida', codigo:'FLOR-1TACO' },

    { id:'4',  titulo:'Elote 2x1', negocio:'Elotes La Plaza', descripcion:'Vaso chico', vencimiento:'2025-12-31', usado:false, categoria:'Snacks', codigo:'ELO-2X1' },
    { id:'5',  titulo:'Nachos 15% OFF', negocio:'Botanas Buenotas', descripcion:'Cualquier topping', vencimiento:'2025-12-31', porcentaje:15, usado:false, categoria:'Snacks', codigo:'BB-15' },
    { id:'6',  titulo:'Esquite gratis', negocio:'Elote King', descripcion:'Al comprar bebida grande', vencimiento:'2025-12-31', usado:false, categoria:'Snacks', codigo:'KING-ESQ' },
    { id:'7',  titulo:'Hot Dog -$10', negocio:'Don Dog', descripcion:'Clásico o tocineta', vencimiento:'2025-12-31', usado:false, categoria:'Comida', codigo:'DOG-10' },
    { id:'8',  titulo:'Churros 3x2', negocio:'Churrería La Dulce', descripcion:'Rellenos +$5', vencimiento:'2025-12-31', usado:false, categoria:'Postres', codigo:'CHUR-3X2' },
    { id:'9',  titulo:'Boneless 20% OFF', negocio:'Alitas & Más', descripcion:'Orden 500 g', vencimiento:'2025-12-31', porcentaje:20, usado:false, categoria:'Comida', codigo:'ALI-20' },
    { id:'10', titulo:'Alitas 12x10', negocio:'WingLab', descripcion:'Salsas a elegir', vencimiento:'2025-12-31', usado:false, categoria:'Comida', codigo:'WING-12X10' },
    { id:'11', titulo:'Crepa -$15', negocio:'Crepas Cielo', descripcion:'Dulce a elegir', vencimiento:'2025-12-31', usado:false, categoria:'Postres', codigo:'CREP-15' },
    { id:'12', titulo:'Papas 2x1', negocio:'Papas Kawaii', descripcion:'Tamaño mediano', vencimiento:'2025-12-31', usado:false, categoria:'Snacks', codigo:'PAPA-2X1' },
    { id:'13', titulo:'Raspado 25% OFF', negocio:'Raspados Pingüi', descripcion:'Sabor natural', vencimiento:'2025-12-31', porcentaje:25, usado:false, categoria:'Postres', codigo:'RASP-25' },
    { id:'14', titulo:'Esquite grande -$10', negocio:'Elotes El Güero', descripcion:'Con/ sin chile', vencimiento:'2025-12-31', usado:false, categoria:'Snacks', codigo:'GUE-10' },
    { id:'15', titulo:'Tostilocos 2x1', negocio:'Botanas Buenotas', descripcion:'Martes y jueves', vencimiento:'2025-12-31', usado:false, categoria:'Snacks', codigo:'BB-TL2' },

    // ===== Bebidas & postres =====
    { id:'16', titulo:'Frappe 20% OFF', negocio:'Café Aura', descripcion:'Chocochip o Vainilla', vencimiento:'2025-12-31', porcentaje:20, usado:false, categoria:'Bebidas', codigo:'FRAP-20' },
    { id:'17', titulo:'Limonada gratis', negocio:'Fonda Doña Florinda', descripcion:'Al comprar plato fuerte', vencimiento:'2025-12-31', usado:false, categoria:'Bebidas', codigo:'LIMO-FREE' },
    { id:'18', titulo:'Refill gratis', negocio:'Refrescos La Esquina', descripcion:'1 refill por ticket', vencimiento:'2025-12-31', usado:false, categoria:'Bebidas', codigo:'REFILL' },
    { id:'19', titulo:'Pay manzana -$20', negocio:'Panadería La Luna', descripcion:'Rebanada grande', vencimiento:'2025-12-31', usado:false, categoria:'Postres', codigo:'PAY-20' },
    { id:'20', titulo:'Malteada 2x1', negocio:'Shakes & Smiles', descripcion:'Fresa/Vainilla/Oreo', vencimiento:'2025-12-31', usado:false, categoria:'Postres', codigo:'MALT-2X1' },
    { id:'21', titulo:'Brownie 10% OFF', negocio:'Sugar Rush', descripcion:'Con bola de helado +$10', vencimiento:'2025-12-31', porcentaje:10, usado:false, categoria:'Postres', codigo:'BRWN-10' },

    // ===== Rápida / combos =====
    { id:'22', titulo:'Hamburguesa + papas', negocio:'Street Burger', descripcion:'Combo especial', vencimiento:'2025-12-31', usado:false, categoria:'Comida', codigo:'BURG-CB' },
    { id:'23', titulo:'Quesadilla gratis', negocio:'Doña Florinda', descripcion:'Al comprar mulita y soda', vencimiento:'2025-12-31', usado:false, categoria:'Comida', codigo:'QUES-GRAT' },
    { id:'24', titulo:'Torta 15% OFF', negocio:'Lonches El Primo', descripcion:'Pierna/jamón', vencimiento:'2025-12-31', porcentaje:15, usado:false, categoria:'Comida', codigo:'TORT-15' },
    { id:'25', titulo:'Pizza 3x2 rebanadas', negocio:'Pizza Express', descripcion:'Queso o pepperoni', vencimiento:'2025-12-31', usado:false, categoria:'Comida', codigo:'PIZ-3X2' },

    // ===== Cine y entretenimiento =====
    { id:'26', titulo:'2x1 Lunes', negocio:'Cine Plaza', descripcion:'Aplica 2D', vencimiento:'2025-12-31', usado:false, categoria:'Cine', codigo:'CINE-2X1' },
    { id:'27', titulo:'Palomitas grandes -$20', negocio:'Cine Plaza', descripcion:'Una por boleto', vencimiento:'2025-12-31', usado:false, categoria:'Cine', codigo:'POPC-20' },
    { id:'28', titulo:'Combo duo 10% OFF', negocio:'Cine Plaza', descripcion:'2 refrescos + palomitas', vencimiento:'2025-12-31', porcentaje:10, usado:false, categoria:'Cine', codigo:'DUO-10' },

    // ===== Tiendas / Super =====
    { id:'29', titulo:'10% en snacks', negocio:'MiniMarket Aura', descripcion:'En botanas seleccionadas', vencimiento:'2025-12-31', porcentaje:10, usado:false, categoria:'Tiendas', codigo:'SNK-10' },
    { id:'30', titulo:'2x1 Gomitas', negocio:'Dulcería CandyPop', descripcion:'Paquetes chicos', vencimiento:'2025-12-31', usado:false, categoria:'Tiendas', codigo:'GUM-2X1' },
    { id:'31', titulo:'- $50 en despensa', negocio:'Super Las Palmas', descripcion:'Compra mínima $599', vencimiento:'2025-12-31', usado:false, categoria:'Super', codigo:'SUP-50' },

    // ===== Makeup & cuidado =====
    { id:'32', titulo:'Gloss 20% OFF', negocio:'JeyBeauty', descripcion:'Colección PinkAura', vencimiento:'2025-12-31', porcentaje:20, usado:false, categoria:'Makeup', codigo:'JEY-G20' },
    { id:'33', titulo:'Set brochas -$50', negocio:'JeyBeauty', descripcion:'Kit 8 piezas', vencimiento:'2025-12-31', usado:false, categoria:'Makeup', codigo:'BRO-50' },
    { id:'34', titulo:'Mascarillas 3x2', negocio:'BeautyLab', descripcion:'Hidratantes/colágeno', vencimiento:'2025-12-31', usado:false, categoria:'Makeup', codigo:'MASK-3X2' },
    { id:'35', titulo:'Labial 15% OFF', negocio:'BeautyLab', descripcion:'Mate/cremoso', vencimiento:'2025-12-31', porcentaje:15, usado:false, categoria:'Makeup', codigo:'LIP-15' },

    // ===== Extras =====
    { id:'36', titulo:'Café refill gratis', negocio:'Café Aura', descripcion:'En consumo local', vencimiento:'2025-12-31', usado:false, categoria:'Bebidas', codigo:'REF-CF' },
    { id:'37', titulo:'Donas 2x1', negocio:'Sugar Rush', descripcion:'Clásicas', vencimiento:'2025-12-31', usado:false, categoria:'Postres', codigo:'DON-2x1' },
    { id:'38', titulo:'Yogurt con fruta -$10', negocio:'Green Mood', descripcion:'Tamaño mediano', vencimiento:'2025-12-31', usado:false, categoria:'Postres', codigo:'YOG-10' },
    { id:'39', titulo:'Smoothie 2x1', negocio:'Vita Boost', descripcion:'Tamaños medianos', vencimiento:'2025-12-31', usado:false, categoria:'Bebidas', codigo:'SMO-2X1' },
    { id:'40', titulo:'Ensalada 10% OFF', negocio:'Green Mood', descripcion:'1 proteína a elección', vencimiento:'2025-12-31', porcentaje:10, usado:false, categoria:'Comida', codigo:'ENS-10' },
  ];

  async init(){ const { value } = await Preferences.get({ key: KEY }); if (value) this.cupones = JSON.parse(value); else await this.persist(); }
  getAll(){ return this.cupones; }
  getById(id:string){ return this.cupones.find(c=>c.id===id)!; }
  async marcarUsado(id:string, usado:boolean){ const i=this.cupones.findIndex(c=>c.id===id); if(i>-1){ this.cupones[i].usado=usado; await this.persist(); } }
  async agregar(c:Cupon){ if(!c.id) c.id=Date.now().toString(); this.cupones.push(c); await this.persist(); }
  private async persist(){ await Preferences.set({ key: KEY, value: JSON.stringify(this.cupones) }); }
}
