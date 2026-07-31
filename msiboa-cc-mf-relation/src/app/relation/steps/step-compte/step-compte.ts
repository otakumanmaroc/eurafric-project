

import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { RemitterAccountDto } from '../../models/convention.model';


@Component({
  selector: 'app-step-compte',
  templateUrl: './step-compte.html',
  styleUrls: ['./step-compte.scss'],
  standalone: false // Add this line
})
export class StepCompte implements OnInit {

  @Output() next = new EventEmitter<RemitterAccountDto[]>();
  @Output() previous = new EventEmitter<void>();

  form!: FormGroup;
  accounts: RemitterAccountDto[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      rib:        ['', [Validators.required, Validators.maxLength(24)]],
      cityCode:   ['', Validators.maxLength(3)],
      branchCode: ['', Validators.maxLength(2)]
    });
  }

  addAccount(): void {
    if (this.form.valid) {
      this.accounts.push({ ...this.form.value });
      this.form.reset();
    } else {
      this.form.markAllAsTouched();
    }
  }

  removeAccount(index: number): void {
    this.accounts.splice(index, 1);
  }

  onNext(): void {
    if (this.accounts.length === 0) {
      alert('Veuillez ajouter au moins un compte RIB');
      return;
    }
    this.next.emit(this.accounts);
  }

  onPrevious(): void {
    this.previous.emit();
  }
}
