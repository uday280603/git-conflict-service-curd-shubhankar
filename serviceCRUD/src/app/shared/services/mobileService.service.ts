import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Imobile, IresMobile } from '../model/Imobile';

@Injectable({
  providedIn: 'root',
})
export class Mobileservice {

  editMobile$ : Subject<Imobile> = new Subject<Imobile>()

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

  editobj(mobile : Imobile){
    this.editMobile$.next(mobile)
  }


  onUpdate(updatedobj: Imobile): Observable<IresMobile>{
    let getIndex = this.mobileArr.findIndex(t =>t.mobileId === updatedobj.mobileId)
    this.mobileArr[getIndex] = updatedobj
    return of ({
      msg: `new mobile with id ${updatedobj.mobileId} is updated sussessfully`,
      data : updatedobj
    })
  }

  onremove(remove : number): Observable<IresMobile>{
    let getIndex = this.mobileArr.findIndex(t =>t.mobileId === remove)
     let arr = this.mobileArr.splice(getIndex,1)
    return of({
      msg: `The mobile with id ${remove} is removed successfully`,
      data : arr[0]
    })
  }
}
