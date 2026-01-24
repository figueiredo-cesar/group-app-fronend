import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef } from "@angular/material/dialog";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CreateGroupStore } from './services/create-group-store';

@Component({
  selector: 'app-create-group',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    ReactiveFormsModule
  ],
  templateUrl: './create-group.html',
  styleUrl: './create-group.scss',
})
export class CreateGroup {
  readonly data = inject(MAT_DIALOG_DATA);
  private formBuilder = inject(FormBuilder);
  private createGroupStore = inject(CreateGroupStore)
  private dialogRef = inject(MatDialogRef)

    public form =  this.formBuilder.nonNullable.group({
    title: ['', Validators.required],
    description: ['']
  })

  async onSubmit() {
    const group = await this.createGroupStore.create(this.form.getRawValue())
    this.dialogRef.close(group)
  }

}
