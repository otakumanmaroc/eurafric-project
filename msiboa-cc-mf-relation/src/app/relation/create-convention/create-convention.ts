  import { Component, ViewChild } from '@angular/core';
  import {MatStep, MatStepper} from '@angular/material/stepper';
  import { ConventionRequestDto, ProductDto, RemitterAccountDto, RemitterDto } from '../models/convention.model';
  import { ConventionService } from '../services/convention';
  import {MatToolbar} from '@angular/material/toolbar';
  import {StepRemettant} from '../steps/step-remettant/step-remettant';
  import {StepCompte} from '../steps/step-compte/step-compte';
  import {StepProduit} from '../steps/step-produit/step-produit';
  import {StepConfirmation} from '../steps/step-confirmation/step-confirmation';

  @Component({
    selector: 'app-create-convention',
    templateUrl: './create-convention.html',
    styleUrls: ['./create-convention.scss'],
    standalone: false // Add this line
  })
  export class CreateConventionComponent {

    @ViewChild('stepper') stepper!: MatStepper;

    // Global State
    conventionRequest: ConventionRequestDto = {
      remitter: {} as RemitterDto,
      accounts: [],
      product: {} as ProductDto
    };

    constructor(private conventionService: ConventionService) {}

    onRemettantNext(data: RemitterDto): void {
      this.conventionRequest.remitter = data;
      this.stepper.next();
    }

    onCompteNext(data: RemitterAccountDto[]): void {
      this.conventionRequest.accounts = data;
      this.stepper.next();
    }

    onProduitNext(data: ProductDto): void {
      this.conventionRequest.product = data;
      this.stepper.next();
    }

    goBack(): void {
      this.stepper.previous();
    }

    submitFinalConvention(): void {
      this.conventionService.createConvention(this.conventionRequest).subscribe({
        next: () => {
          alert('Convention enregistrée avec succès.');
          this.stepper.reset();
          this.conventionRequest = { remitter: {} as RemitterDto, accounts: [], product: {} as ProductDto };
        },
        error: (err) => {
          console.error('Erreur de création:', err);
          alert('Erreur lors de la sauvegarde de la convention.');
        }
      });
    }
  }
