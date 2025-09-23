import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  form: FormGroup;
  status: 'idle' | 'submitting' | 'success' | 'error' = 'idle';

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[+]?\d{7,15}$/)
        ]
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ]
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.status = 'submitting';
    // Simulate async submit
    setTimeout(() => {
      this.status = 'success';
      this.form.reset();
    }, 600);
  }

  get phone() { return this.form.get('phone'); }
  get email() { return this.form.get('email'); }
}
