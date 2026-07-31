import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { ProductDto } from '../../models/convention.model';


@Component({
  selector: 'app-step-produit',
  templateUrl: './step-produit.html',
  styleUrls: ['./step-produit.scss'],
  standalone: false // Add this line
})
export class StepProduit implements OnInit {

  @Output() next = new EventEmitter<ProductDto>();
  @Output() previous = new EventEmitter<void>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      productType:             ['Virement', Validators.required],
      productName:             ['', Validators.required],
      productCreationDate:     [''],
      recyclingDaysCount:      [null],
      autoValidationIndicator: ['Oui'],
      internalImmediateCredit: ['Non'],
      preDebitBalanceControl:  ['Oui'],
      exchangePeriodStart:     [''],
      exchangePeriodEnd:       [''],
      exchangeFrequency:       ['1'],
      transferChannel:         ['FTP'],
      debitType:               ['Global'],
      debitCommissionType:     ['Global'],
      autoReportIndicator:     ['Non'],
      exchangeHouseIndicator:  ['Oui']
    });
  }

  onNext(): void {
    if (this.form.valid) {
      this.next.emit(this.form.value as ProductDto);
    } else {
      this.form.markAllAsTouched();
    }
  }

  onPrevious(): void {
    this.previous.emit();
  }
}
