import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Check, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  template: `
    <section class="newsletter diamond-lattice-lavender">
      <div class="container container--narrow">
        <div class="newsletter-box" data-reveal>
          <span class="eyebrow">Private Invitation</span>
          <h2 class="heading-lg newsletter-title">Be the First to Discover Luxury.</h2>
          <div class="gold-divider" data-gold-line>
            <span class="gold-divider__line"></span>
            <span class="gold-divider__diamond"></span>
            <span class="gold-divider__line"></span>
          </div>
          <p class="lead newsletter-lead">
            Receive quiet invitations to upcoming releases, limited editions, and private notes from the Al-Mohammad Perfume house.
          </p>

          @if (submitted()) {
            <div class="newsletter-success" role="status">
              <span class="success-icon">
                <lucide-icon [img]="CheckIcon" [size]="18" [strokeWidth]="2"></lucide-icon>
              </span>
              <div>
                <strong>Thank you for joining the list.</strong>
                <p>Demo confirmation saved locally for <em>{{ savedEmail() }}</em>. No external emails were sent.</p>
              </div>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="newsletter-form" novalidate>
              <div class="input-group">
                <input
                  type="email"
                  formControlName="email"
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  [class.has-error]="emailInvalid"
                />
                <button type="submit" class="btn btn--primary">
                  Subscribe
                </button>
              </div>
              @if (emailInvalid) {
                <p class="form-error" role="alert">Please enter a valid email address.</p>
              }
            </form>
            <p class="newsletter-note">Unsubscribe anytime · Frontend demonstration only</p>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .newsletter {
      padding: clamp(4.5rem, 8vw, 7rem) 0;
      border-top: 1px solid rgba(184, 149, 75, 0.2);
      border-bottom: 1px solid rgba(184, 149, 75, 0.2);
    }

    .newsletter-box {
      text-align: center;
      background-color: rgba(255, 255, 255, 0.86);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(184, 149, 75, 0.32);
      padding: clamp(2.5rem, 5vw, 4.25rem) clamp(1.5rem, 4vw, 3.5rem);
      box-shadow: var(--shadow-soft);
    }

    .newsletter-title {
      margin-top: 1rem;
      max-width: 580px;
      margin-left: auto;
      margin-right: auto;
    }

    .newsletter-lead {
      max-width: 520px;
      margin: 0 auto 2rem;
    }

    .newsletter-form {
      max-width: 520px;
      margin: 0 auto;
    }

    .input-group {
      display: flex;
      gap: 0.75rem;
    }

    .input-group input {
      flex: 1;
      height: 52px;
      padding: 0 1.25rem;
      background-color: var(--color-white);
      border: 1px solid rgba(184, 149, 75, 0.45);
      border-radius: var(--radius-sm);
      font-size: 0.9rem;
      color: var(--color-black);
      transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
    }

    .input-group input::placeholder {
      color: var(--color-subtle);
    }

    .input-group input:focus {
      outline: none;
      border-color: var(--color-gold-dark);
      box-shadow: 0 0 0 3px rgba(214, 189, 130, 0.2);
    }

    .input-group input.has-error {
      border-color: #B45353;
    }

    .form-error {
      text-align: left;
      font-size: 0.78rem;
      color: #A14A4A;
      margin-top: 0.55rem;
    }

    .newsletter-note {
      font-size: 0.7rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--color-subtle);
      margin-top: 1.25rem;
    }

    .newsletter-success {
      max-width: 500px;
      margin: 0 auto;
      padding: 1.25rem 1.5rem;
      background-color: var(--color-lavender-soft);
      border: 1px solid rgba(123, 96, 150, 0.3);
      display: flex;
      align-items: center;
      gap: 1rem;
      text-align: left;
    }

    .success-icon {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background-color: var(--color-gold-dark);
      color: var(--color-white);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .newsletter-success strong {
      font-family: var(--font-serif);
      font-size: 1.25rem;
      font-weight: 500;
      display: block;
    }

    .newsletter-success p {
      font-size: 0.82rem;
      color: var(--color-muted);
      margin-top: 0.15rem;
    }

    @media (max-width: 580px) {
      .input-group {
        flex-direction: column;
      }

      .input-group .btn {
        width: 100%;
        height: 50px;
      }
    }
  `],
})
export class NewsletterComponent {
  private readonly fb = inject(FormBuilder);
  readonly CheckIcon = Check;

  readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  readonly submitted = signal(false);
  readonly savedEmail = signal('');

  get emailInvalid(): boolean {
    const ctrl = this.form.controls.email;
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const email = (this.form.value.email ?? '').trim();
    this.savedEmail.set(email);
    this.submitted.set(true);
    try {
      localStorage.setItem('al_mohammad_newsletter_demo', email);
    } catch {
      // ignore storage errors
    }
  }
}
