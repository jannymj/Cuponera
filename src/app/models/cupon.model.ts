export interface Cupon {
  id: string;
  titulo: string;
  negocio: string;
  descripcion: string;
  vencimiento: string;     
  porcentaje?: number;     
  usado: boolean;
  categoria?: 'Comida' | 'Snacks' | 'Bebidas' | 'Postres' | 'Cine' | 'Tiendas' | 'Makeup' | 'Super' | 'Otros';
  codigo?: string;        
}
