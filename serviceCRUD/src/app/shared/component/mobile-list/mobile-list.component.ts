import { Component, OnInit } from '@angular/core';
import { Mobileservice } from '../../services/mobileService.service';
import { Imobile } from '../../model/Imobile';

@Component({
  selector: 'app-mobile-list',
  templateUrl: './mobile-list.component.html',
  styleUrls: ['./mobile-list.component.scss']
})
export class MobileListComponent implements OnInit {

  getAllMobiles !: Imobile[]

  constructor(private _mobileService : Mobileservice) { }

  ngOnInit(): void {
     this.getAll()
  }

  getAll(){
    this._mobileService.fetchAllMobile()
    .subscribe({
      next: data =>{
        this.getAllMobiles=data;
      },
      error : err =>{
        console.log(err)
      }
    })

  }

}
