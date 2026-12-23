import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Check, LucideAngularModule, Send } from 'lucide-angular';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  template: `
    <div class="contact-card">
      @if (submitted()) {
        <div class="contact-success" role="status">
          <span class="success-ring">
            <lucide-icon [img]="CheckIcon" [size]="24" [strokeWidth]="1.8"></lucide-icon>
          </span>
          <h3>Inquiry Received</h3>
          <p>
            Thank you, <strong>{{ form.value.name }}</strong>. Your message has been validated in this frontend demo. Connect your backend or WhatsApp link to receive live inquiries.
          </p>
          <button type="button" class="btn btn--outline btn--sm" (click)="reset()">
            Send Another Message
          </button>
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-grid" novalidate>
          <div class="field">
            <label for="c-name">Full Name *</label>
            <input
              id="c-name"
              type="text"
              formControlName="name"
              placeholder="Your name"
              [class.has-error]="isInvalid('name')"
            />
            @if (isInvalid('name')) {
              <span class="err">Please enter your name (at least 2 characters).</span>
            }
          </div>

          <div class="field">
            <label for="c-email">Email Address *</label>
            <input
              id="c-email"
              type="email"
              formControlName="email"
              placeholder="you@example.com"
              [class.has-error]="isInvalid('email')"
            />
            @if (isInvalid('email')) {
              <span class="err">Please enter a valid email address.</span>
            }
          </div>

          <div class="field">
            <label for="c-phone">Phone / WhatsApp (Optional)</label>
            <input
              id="c-phone"
              type="tel"
              formControlName="phone"
              placeholder="+91"
            />
          </div>

          <div class="field">
            <label for="c-subject">Inquiry Subject *</label>
            <select id="c-subject" formControlName="subject" [class.has-error]="isInvalid('subject')">
              <option value="Purple Oud Availability">Purple Oud Availability</option>
              <option value="Retail & Wholesale Inquiry">Retail &amp; Wholesale Inquiry</option>
              <option value="Gifting & Custom Packaging">Gifting &amp; Custom Packaging</option>
              <option value="General Question">General Question</option>
            </select>
          </div>

          <div class="field field--full">
            <label for="c-message">Message *</label>
            <textarea
              id="c-message"
              rows="5"
              formControlName="message"
              placeholder="How may our fragrance concierge assist you?"
              [class.has-error]="isInvalid('message')"
            ></textarea>
            @if (isInvalid('message')) {
              <span class="err">Please include a brief message (at least 10 characters).</span>
            }
          </div>

          <div class="field--full form-submit">
            <button type="submit" class="btn btn--primary">
              Send Inquiry
              <lucide-icon [img]="SendIcon" [size]="14" [strokeWidth]="1.6"></lucide-icon>
            </button>
            <span class="demo-note">Client-side validation demo · No external submission</span>
          </div>
        </form>
      }
    </div>
  `,
  styles: [`
    .contact-card {
      background-color: var(--color-white);
      border: 1px solid rgba(184, 149, 75, 0.28);
      padding: clamp(1.75rem, 4vw, 3rem);
      box-shadow: var(--shadow-soft);
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.4rem;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }

    .field--full {
      grid-column: 1 / -1;
    }

    .field label {
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
    }

    .field input,
    .field select,
    .field textarea {
      width: 100%;
      padding: 0.9rem 1.05rem;
      background-color: var(--color-ivory);
      border: 1px solid rgba(184, 149, 75, 0.3);
      border-radius: var(--radius-sm);
      font-size: 0.92rem;
      color: var(--color-black);
      transition: border-color var(--transition-fast), background-color var(--transition-fast), box-shadow var(--transition-fast);
    }

    .field input:focus,
    .field select:focus,
    .field textarea:focus {
      outline: none;
      background-color: var(--color-white);
      border-color: var(--color-gold-dark);
      box-shadow: 0 0 0 3px rgba(214, 189, 130, 0.2);
    }

    .field input.has-error,
    .field select.has-error,
    .field textarea.has-error {
      border-color: #B45353;
    }

    .field textarea {
      resize: vertical;
      min-height: 130px;
    }

    .err {
      font-size: 0.74rem;
      color: #A14A4A;
    }

    .form-submit {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.25rem;
      margin-top: 0.5rem;
    }

    .demo-note {
      font-size: 0.72rem;
      color: var(--color-subtle);
      letter-spacing: 0.06em;
    }

    .contact-success {
      text-align: center;
      padding: 3rem 1rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    .success-ring {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background-color: var(--color-lavender);
      border: 1px solid rgba(123, 96, 150, 0.3);
      color: #4D3566;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .contact-success h3 {
      font-family: var(--font-serif);
      font-size: 2rem;
      font-weight: 400;
    }

    .contact-success p {
      max-width: 440px;
      font-size: 0.92rem;
      color: var(--color-muted);
      line-height: 1.75;
    }

    @media (max-width: 640px) {
      .form-grid {
        grid-template-columns: 1fr;
      }
      .form-submit .btn {
        width: 100%;
      }
    }
  `],
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder);
  readonly CheckIcon = Check;
  readonly SendIcon = Send;

  readonly submitted = signal(false);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    subject: ['Purple Oud Availability', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  isInvalid(controlName: 'name' | 'email' | 'subject' | 'message'): boolean {
    const ctrl = this.form.controls[controlName];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submitted.set(true);
  }

  reset(): void {
    this.form.reset({ subject: 'Purple Oud Availability' });
    this.submitted.set(false);
  }
}
