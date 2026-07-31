import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ConventionRequestDto } from '../../models/convention.model';


@Component({
  selector: 'app-step-confirmation',
  templateUrl: './step-confirmation.html',
  styleUrls: ['./step-confirmation.scss'],
  standalone: false // Add this line
})

export class StepConfirmation {

  @Input() conventionData!: ConventionRequestDto;

  @Output() confirm = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();

  onConfirm(): void {
    this.confirm.emit();
  }

  onPrevious(): void {
    this.previous.emit();
  }
}
