import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDemandes } from './liste-demandes';

describe('ListeDemandes', () => {
  let component: ListeDemandes;
  let fixture: ComponentFixture<ListeDemandes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeDemandes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeDemandes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
