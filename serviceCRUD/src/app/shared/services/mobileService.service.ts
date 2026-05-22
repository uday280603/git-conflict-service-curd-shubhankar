import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Imobile, IresMobile } from '../model/Imobile';

@Injectable({
  providedIn: 'root',
})
export class Mobileservice {

  mobileArr = [
    {
      mobileId: 1,
      brand: 'Samsung',
      model: 'Galaxy S24',
      price: 74999,
      storage: '256GB',
      isAvailable: true,
    },
    {
      mobileId: 2,
      brand: 'Apple',
      model: 'iPhone 15',
      price: 79999,
      storage: '128GB',
      isAvailable: true,
    },
  ];

  constructor() {}


  //Get All
  fetchAllMobile(): Observable<Imobile[]> {
    return of(this.mobileArr);
  }

  //Create
  createNewMobile(newObj : Imobile): Observable<IresMobile>{
    this.mobileArr.unshift(newObj);
    return of ({
        msg : `New Mobile with id ${newObj.mobileId} is Added SuccessFully....!`,
        data : newObj
    })

  }
}
