

import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { RemitterDto } from '../../models/convention.model';

@Component({
  selector: 'app-step-remettant',
  templateUrl: './step-remettant.html',
  styleUrls: ['./step-remettant.scss'],
  standalone: false // Add this line
})
export class StepRemettant implements OnInit {

  @Output() next = new EventEmitter<RemitterDto>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      partyId:      ['', [Validators.required, Validators.maxLength(13)]],
      remitterName: ['', Validators.required]
    });
  }

  onNext(): void {
    if (this.form.valid) {
      this.next.emit(this.form.value as RemitterDto);
    } else {
      this.form.markAllAsTouched();
    }
  }
}
