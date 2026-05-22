import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Mobileservice } from '../../services/mobileService.service';
import { SnackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-mobile-form',
  templateUrl: './mobile-form.component.html',
  styleUrls: ['./mobile-form.component.scss'],
})
export class MobileFormComponent implements OnInit {
  isInEditMode: boolean = false;

  @ViewChild('mobileform') mobileform!: NgForm;

  constructor(
    private _mobileService: Mobileservice,
    private _snackBar: SnackBarService,
  ) {}

  ngOnInit(): void {}

  onAddMobile() {
    if (this.mobileform.valid) {
      let NEW_OBJ = {
        mobileId: Date.now,
        ...this.mobileform.value,
      };
      this._mobileService.createNewMobile(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackBar.openSnackBar(data.msg);
          this.mobileform.reset();
        },
        error: (err) => {
          this._snackBar.openSnackBar(err);
        },
      });
    }
  }
}
