import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalleCuponPage } from './detalle-cupon.page';

describe('DetalleCuponPage', () => {
  let component: DetalleCuponPage;
  let fixture: ComponentFixture<DetalleCuponPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleCuponPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
