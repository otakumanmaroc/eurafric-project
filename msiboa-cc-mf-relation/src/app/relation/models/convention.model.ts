export interface RemitterDto {
  partyId: string;
  remitterName: string;
}

export interface RemitterAccountDto {
  rib: string;
  cityCode?: string;
  branchCode?: string;
}

export interface ProductDto {
  productType: string;
  productName: string;
  productCreationDate?: string;
  recyclingDaysCount?: number;
  autoValidationIndicator?: string;
  internalImmediateCredit?: string;
  preDebitBalanceControl?: string;
  exchangePeriodStart?: string;
  exchangePeriodEnd?: string;
  exchangeFrequency?: string;
  transferChannel?: string;
  debitType?: string;
  debitCommissionType?: string;
  autoReportIndicator?: string;
  exchangeHouseIndicator?: string;
}

export interface ConventionRequestDto {
  remitter: RemitterDto;
  accounts: RemitterAccountDto[];
  product: ProductDto;
}
