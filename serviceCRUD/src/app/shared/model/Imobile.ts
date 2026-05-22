export interface Imobile {
  mobileId: number;
  brand: string;
  model: string;
  price: number;
  storage: string;
  isAvailable: boolean;
}

export interface IresMobile{
    msg : string,
    data : Imobile
}
