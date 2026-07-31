import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// Material Imports
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

// Component declarations
import { RelationRoutingModule } from './relation-routing-module';
import { CreateConventionComponent } from './create-convention/create-convention'; // Fixed name
import { StepRemettant } from './steps/step-remettant/step-remettant';
import { StepCompte } from './steps/step-compte/step-compte';
import { StepProduit } from './steps/step-produit/step-produit';
import { StepConfirmation } from './steps/step-confirmation/step-confirmation';

@NgModule({
  declarations: [
    CreateConventionComponent, // Fixed name
    StepRemettant,
    StepCompte,
    StepProduit,
    StepConfirmation
  ],
  imports: [
    CommonModule, // Fixes *ngIf warnings
    ReactiveFormsModule,
    HttpClientModule,
    RelationRoutingModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    MatCardModule,
    MatToolbarModule,
    MatSnackBarModule,
    MatTableModule, // Fixes mat-cell and mat-header-row warnings
    MatIconModule,
    MatTooltipModule
  ]
})
export class RelationModule { }
