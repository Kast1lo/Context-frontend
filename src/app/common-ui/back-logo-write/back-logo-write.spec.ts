import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BackLogoWrite } from './back-logo-write';

describe('BackLogoWrite', () => {
  let component: BackLogoWrite;
  let fixture: ComponentFixture<BackLogoWrite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BackLogoWrite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BackLogoWrite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
