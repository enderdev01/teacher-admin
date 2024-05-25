import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing.module';
import { MaterialModule } from './material/material.module';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { SpinnerComponent } from './components/spinner/spinner.component';


@NgModule({
  declarations: [
    SpinnerComponent
  ],
  imports: [
    CommonModule,
    SharedRoutingModule,
    MaterialModule,
    MatTabsModule,
    MatDialogModule,
  ],
  exports: [
    MaterialModule,
    FormsModule,
    SpinnerComponent
  ]
})
export class SharedModule { }
