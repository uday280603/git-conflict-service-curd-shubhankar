import { Component, OnInit } from '@angular/core';
import { Mobileservice } from '../../services/mobileService.service';
import { Imobile } from '../../model/Imobile';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';
import { SnackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-mobile-list',
  templateUrl: './mobile-list.component.html',
  styleUrls: ['./mobile-list.component.scss']
})
export class MobileListComponent implements OnInit {

  getAllMobiles !: Imobile[]

  constructor(private _mobileService : Mobileservice,
    private _matdialog : MatDialog,
    private _snackbar : SnackBarService
  ) { }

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

  onEditmob(mob:Imobile ){
    this._mobileService.editMobile$.next(mob)

  }


  onremove(removeid: number){
    let config = new MatDialogConfig()
    config.width = '400px',
    config.disableClose = true,
    config.data = `are you sure you want to remove this mobile with id ${removeid} ..?`
  
  let matref = this._matdialog.open(GetConfirmationComponent,config)
  matref.afterClosed().subscribe(
    confirm => {
      if(confirm === true){
        this._mobileService.onremove(removeid).subscribe({
          next : data =>{
            this._snackbar.openSnackBar(`The mobile with id ${removeid} is removed successfully`)
          }
        })
      }
    }
  )
  }

}
