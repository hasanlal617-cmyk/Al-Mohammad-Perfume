import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';
import { BRAND_IDENTITY } from '../../data/catalog.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section #heroSection class="hero-atelier" aria-label="AL-MOHAMMAD PERFUME Hero Showcase">
      <!-- Pure-Gradient Lightweight Architectural Backdrop (Zero GPU blur filters) -->
      <div class="hero-bg" data-h-bg aria-hidden="true">
        <div class="hero-lattice"></div>
        <div class="hero-glow hero-glow--gold"></div>
        <div class="hero-glow hero-glow--lavender"></div>

        <div class="hero-gridline hero-gridline--top" data-h-line></div>
        <div class="hero-gridline hero-gridline--bottom" data-h-line></div>
        <div class="hero-gridline hero-gridline--axis" data-h-vline></div>

        <span class="hero-corner hero-corner--tl"></span>
        <span class="hero-corner hero-corner--tr"></span>
        <span class="hero-corner hero-corner--bl"></span>
        <span class="hero-corner hero-corner--br"></span>
      </div>

      <!-- Vertical Editorial Label -->
      <div class="hero-vertical" data-h-vertical aria-hidden="true">
        <span class="hero-vertical__line"></span>
        <span class="hero-vertical__text">The Signature Collection</span>
        <span class="hero-vertical__diamond"></span>
      </div>

      <div class="container hero-canvas">
        <!-- Editorial Left Column -->
        <div class="hero-editorial">
          <div class="hero-identity" data-h-identity>
            <img
              [src]="brand.monogram"
              alt="Al-Mohammad Perfume crowned gold monogram"
              class="hero-identity__crest"
            />
            <div class="hero-identity__meta">
              <span class="hero-eyebrow">AL-MOHAMMAD PERFUME</span>
              <span class="hero-identity__rule" aria-hidden="true"></span>
            </div>
          </div>

          <div class="hero-badge" data-h-badge>
            <span class="hero-badge__diamond" aria-hidden="true"></span>
            <span>18 Signature Fragrances</span>
          </div>

          <h1 class="hero-headline">
            <span class="headline-mask">
              <span class="headline-line headline-line--roman" data-h-title>THE ART</span>
            </span>
            <span class="headline-mask">
              <span class="headline-line headline-line--italic" data-h-italic>
                of Fragrance<span class="headline-dot">.</span>
              </span>
            </span>
          </h1>

          <div class="hero-rule" data-h-rule aria-hidden="true">
            <span class="hero-rule__line"></span>
            <span class="hero-rule__diamond"></span>
            <span class="hero-rule__line hero-rule__line--short"></span>
          </div>

          <p class="hero-subtitle" data-h-subtitle>
            Discover 18 signature fragrances, crafted to express individuality, elegance, and timeless sophistication.
          </p>

          <div class="hero-actions" data-h-actions>
            <a routerLink="/collections" class="hbtn hbtn--primary">
              <span class="hbtn__label">Explore Collection</span>
              <span class="hbtn__arrow" aria-hidden="true">→</span>
            </a>
            <a routerLink="/about" class="hbtn hbtn--outline">
              <span class="hbtn__label">Discover Our Story</span>
            </a>
          </div>

          <div class="hero-footnote" data-h-footnote>
            <span class="footnote-num">01</span>
            <span class="footnote-dash" aria-hidden="true"></span>
            <span class="footnote-text">Arabian Soul · {{ brand.tagline }}</span>
          </div>
        </div>

        <!-- Asymmetrical Sculptural Product Showcase -->
        <div class="hero-stage" data-h-stage>
          <!-- Architectural Arched Niche -->
          <div class="stage-arch" data-h-arch aria-hidden="true">
            <div class="stage-arch__inner"></div>
            <div class="stage-arch__halo"></div>
          </div>

          <!-- Properly Proportioned Trio Composition (Height-locked so bottles NEVER overflow) -->
          <div class="stage-composition" data-h-composition>
            <!-- Real Packaging Box tucked cleanly back-right -->
            <img
              src="images/products/hero/diamond-box.webp"
              alt=""
              class="stage-box"
              data-h-box
              aria-hidden="true"
              loading="eager"
              decoding="async"
            />

            <!-- Left Supporting Bottle: Blue Channel -->
            <a
              routerLink="/product/blue-channel"
              class="bottle bottle--left"
              data-h-bottle-side
              aria-label="Explore Blue Channel Eau de Parfum"
            >
              <img
                src="images/products/hero/blue-channel.webp"
                alt="Al-Mohammad Perfume Blue Channel 20ml bottle"
                class="bottle__img"
                loading="eager"
                decoding="async"
              />
              <span class="bottle__shadow" aria-hidden="true"></span>
              <span class="bottle__tag">Blue Channel</span>
            </a>

            <!-- Center Hero Bottle: Purple Oud -->
            <a
              routerLink="/product/purple-oud"
              class="bottle bottle--center"
              data-h-bottle-hero
              aria-label="Explore Purple Oud signature Eau de Parfum"
            >
              <span class="bottle__aura" aria-hidden="true"></span>
              <img
                src="images/products/hero/purple-oud.webp"
                alt="Al-Mohammad Perfume Purple Oud 20ml signature bottle"
                class="bottle__img bottle__img--hero"
                loading="eager"
                decoding="async"
              />
              <span class="bottle__shadow bottle__shadow--hero" aria-hidden="true"></span>
            </a>

            <!-- Right Supporting Bottle: Gucci Oud -->
            <a
              routerLink="/product/gucci-oud"
              class="bottle bottle--right"
              data-h-bottle-side
              aria-label="Explore Gucci Oud Eau de Parfum"
            >
              <img
                src="images/products/hero/gucci-oud.webp"
                alt="Al-Mohammad Perfume Gucci Oud 20ml bottle"
                class="bottle__img"
                loading="eager"
                decoding="async"
              />
              <span class="bottle__shadow" aria-hidden="true"></span>
              <span class="bottle__tag">Gucci Oud</span>
            </a>

            <!-- Architectural Stepped Ivory Pedestal -->
            <div class="stage-pedestal" data-h-pedestal aria-hidden="true">
              <div class="pedestal-riser">
                <div class="pedestal-riser__top"></div>
                <div class="pedestal-riser__front"><span class="pedestal-inlay"></span></div>
              </div>
              <div class="pedestal-base">
                <div class="pedestal-base__top"></div>
                <div class="pedestal-base__front"><span class="pedestal-base__glint"></span></div>
              </div>
              <div class="pedestal-cast-shadow"></div>
            </div>
          </div>

          <!-- Floating Product Info Label (Positioned clear of bottles AND WhatsApp/Instagram pills) -->
          <a routerLink="/product/purple-oud" class="hero-product-card" data-h-card>
            <span class="hpc-dot" aria-hidden="true"></span>
            <span class="hpc-line" aria-hidden="true"></span>
            <div class="hpc-body">
              <span class="hpc-kicker">Featured Signature</span>
              <strong class="hpc-name">PURPLE OUD</strong>
              <span class="hpc-tag">Luxury in Every Drop</span>
            </div>
            <span class="hpc-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }

    .hero-atelier {
      --hi: #F8F6EF; --hc: #C5A568; --hs: #D8C69C; --hb: #171717; --hw: #FFFFFF;
      --hp: clamp(1.25rem, 4vw, 3.25rem); --hy: calc(var(--nav-height) + 14px);
      position: relative; width: 100%;
      padding: calc(var(--nav-height) + 1.5rem) 0 2.5rem;
      min-height: min(100svh, 800px);
      background: var(--hi); color: var(--hb);
      display: flex; align-items: center; overflow: clip;
    }

    /* Lightweight Pure-Gradient Backdrop */
    .hero-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
    .hero-lattice {
      position: absolute; inset: 0; opacity: 0.48; background-size: 96px 96px;
      background-image: url("data:image/svg+xml,%3Csvg width='96' height='96' viewBox='0 0 96 96' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M48 0L96 48 48 96 0 48Z' fill='none' stroke='%23C5A568' stroke-opacity='.11' stroke-width='.7'/%3E%3Ccircle cx='48' cy='48' r='1.4' fill='%23D8C69C' fill-opacity='.34'/%3E%3C/svg%3E");
    }
    .hero-glow { position: absolute; inset: 0; pointer-events: none; }
    .hero-glow--gold { background: radial-gradient(circle at 78% 18%, rgba(216, 198, 156, .34), transparent 44%); }
    .hero-glow--lavender { background: radial-gradient(circle at 68% 68%, rgba(233, 221, 245, .48), transparent 42%); }
    .hero-gridline { position: absolute; background: rgba(197, 165, 104, .26); }
    .hero-gridline--top, .hero-gridline--bottom { left: var(--hp); right: var(--hp); height: 1px; }
    .hero-gridline--top { top: var(--hy); transform-origin: left; }
    .hero-gridline--bottom { bottom: 14px; transform-origin: right; }
    .hero-gridline--axis { top: var(--hy); bottom: 14px; left: 46%; width: 1px; background: rgba(197, 165, 104, .18); transform-origin: top; }
    .hero-corner { position: absolute; width: 11px; height: 11px; border: 0 solid rgba(197, 165, 104, .7); }
    .hero-corner--tl { top: var(--hy); left: var(--hp); border-width: 1.5px 0 0 1.5px; }
    .hero-corner--tr { top: var(--hy); right: var(--hp); border-width: 1.5px 1.5px 0 0; }
    .hero-corner--bl { bottom: 14px; left: var(--hp); border-width: 0 0 1.5px 1.5px; }
    .hero-corner--br { bottom: 14px; right: var(--hp); border-width: 0 1.5px 1.5px 0; }

    /* Vertical Editorial Text */
    .hero-vertical { position: absolute; right: clamp(.7rem, 1.8vw, 1.65rem); top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; align-items: center; gap: .8rem; z-index: 4; pointer-events: none; }
    .hero-vertical__line { width: 1px; height: 38px; background: linear-gradient(transparent, var(--hc)); }
    .hero-vertical__text { writing-mode: vertical-rl; font: 500 .56rem/1 var(--font-sans); letter-spacing: .32em; text-transform: uppercase; color: var(--hc); white-space: nowrap; }
    .hero-vertical__diamond, .hero-badge__diamond, .hero-rule__diamond, .hpc-dot { width: 5px; height: 5px; background: var(--hc); transform: rotate(45deg); flex-shrink: 0; }

    /* Grid Layout */
    .hero-canvas { position: relative; z-index: 2; display: grid; grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); align-items: center; gap: clamp(1.25rem, 3vw, 2.5rem); width: 100%; }
    .hero-editorial { position: relative; z-index: 5; max-width: 560px; }

    .hero-identity { display: inline-flex; align-items: center; gap: .8rem; margin-bottom: 1.05rem; }
    .hero-identity__crest { height: 42px; width: auto; object-fit: contain; }
    .hero-identity__meta { display: flex; flex-direction: column; gap: .32rem; }
    .hero-eyebrow { font: 500 .64rem/1 var(--font-sans); letter-spacing: .32em; text-transform: uppercase; color: var(--hc); }
    .hero-identity__rule { width: 48px; height: 1px; background: linear-gradient(90deg, var(--hc), transparent); }

    .hero-badge { display: inline-flex; align-items: center; gap: .55rem; padding: .38rem .85rem; margin: 0 0 1rem; background: rgba(255, 255, 255, .9); border: 1px solid rgba(197, 165, 104, .42); font: 500 .58rem/1 var(--font-sans); letter-spacing: .22em; text-transform: uppercase; }

    .hero-headline { margin: 0; display: flex; flex-direction: column; }
    .headline-mask { display: block; overflow: hidden; padding-bottom: .05em; }
    .headline-line { display: block; }
    .headline-line--roman { font: 400 clamp(2.85rem, 5.4vw, 4.95rem)/.95 var(--font-serif); letter-spacing: .04em; color: var(--hb); text-transform: uppercase; }
    .headline-line--italic { font: italic 300 clamp(2.65rem, 5vw, 4.65rem)/1.03 var(--font-serif); letter-spacing: .01em; color: var(--hc); padding-left: clamp(.4rem, 2.4vw, 2.1rem); white-space: nowrap; }
    .headline-dot { color: var(--hb); }

    .hero-rule { display: flex; align-items: center; gap: .75rem; margin: 1.15rem 0 1rem; max-width: 220px; transform-origin: left; }
    .hero-rule__line { flex: 1; height: 1px; background: linear-gradient(90deg, var(--hc), var(--hs)); }
    .hero-rule__line--short { max-width: 40px; background: linear-gradient(90deg, var(--hs), transparent); }
    .hero-subtitle { font: 300 clamp(.9rem, 1.08vw, 1.02rem)/1.72 var(--font-sans); color: #4A463F; max-width: 430px; margin: 0; }

    .hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: .85rem; margin-top: 1.5rem; }
    .hbtn { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: .6rem; padding: .92rem 1.8rem; font: 500 .65rem/1 var(--font-sans); letter-spacing: .2em; text-transform: uppercase; border-radius: 1px; overflow: hidden; white-space: nowrap; transition: transform .25s ease, border-color .25s ease, background-color .25s ease; }
    .hbtn::before { content: ''; position: absolute; inset: 0; transform: translateX(-101%); transition: transform .4s ease; z-index: 0; }
    .hbtn__label, .hbtn__arrow { position: relative; z-index: 1; }
    .hbtn__arrow { transition: transform .25s ease; }
    .hbtn--primary { background: var(--hb); color: var(--hw); border: 1px solid var(--hb); }
    .hbtn--primary::before { background: linear-gradient(120deg, var(--hc), #9E7E43); }
    .hbtn--primary:hover { border-color: var(--hc); transform: translateY(-2px); }
    .hbtn--primary:hover::before, .hbtn--outline:hover::before { transform: translateX(0); }
    .hbtn--primary:hover .hbtn__arrow { transform: translateX(3px); }
    .hbtn--outline { background: rgba(255, 255, 255, .7); color: var(--hb); border: 1px solid rgba(197, 165, 104, .75); }
    .hbtn--outline::before { background: var(--hw); }
    .hbtn--outline:hover { border-color: var(--hb); transform: translateY(-2px); }

    .hero-footnote { display: flex; align-items: center; gap: .65rem; margin-top: 1.45rem; font-size: .6rem; letter-spacing: .18em; text-transform: uppercase; color: #7D7669; }
    .footnote-num { font: italic .95rem/1 var(--font-serif); color: var(--hc); letter-spacing: 0; }
    .footnote-dash { width: 20px; height: 1px; background: var(--hs); }

    /* Properly Proportioned Sculptural Product Stage */
    .hero-stage { position: relative; display: flex; align-items: flex-end; justify-content: center; width: 100%; z-index: 3; }
    .stage-arch { position: absolute; left: 0; right: 0; top: 0; bottom: 6px; margin: 0 auto; width: min(92%, 470px); border-radius: 999px 999px 0 0; border: 1px solid rgba(197, 165, 104, .34); background: linear-gradient(180deg, rgba(255, 255, 255, .82), rgba(248, 246, 239, .35) 70%, rgba(216, 198, 156, .14)); pointer-events: none; z-index: 0; }
    .stage-arch__inner { position: absolute; inset: 11px 11px 0; border-radius: 999px 999px 0 0; border: 1px solid rgba(216, 198, 156, .35); border-bottom: none; }
    .stage-arch__halo { position: absolute; inset: 18% 8% 8%; background: radial-gradient(circle, rgba(233, 221, 245, .52), rgba(216, 198, 156, .16) 52%, transparent 74%); }

    /* Height-Locked Composition — Keeps all 3 caps 100% BELOW the navbar on every screen! */
    .stage-composition { position: relative; width: 100%; max-width: 540px; height: clamp(390px, 64svh, 510px); z-index: 2; }

    .stage-box { position: absolute; right: 2%; bottom: 11%; height: 68%; width: auto; opacity: .48; pointer-events: none; z-index: 1; transform: rotate(3deg); }

    .bottle { position: absolute; display: flex; flex-direction: column; align-items: center; text-decoration: none; cursor: pointer; }
    .bottle--left { left: 10%; bottom: 11%; height: 70%; z-index: 3; }
    .bottle--right { right: 12%; bottom: 11%; height: 70%; z-index: 3; }
    .bottle--center { left: 0; right: 0; margin: 0 auto; width: fit-content; bottom: 16.5%; height: 77%; z-index: 5; }

    .bottle__img { position: relative; z-index: 2; height: 100%; width: auto; max-width: none; display: block; object-fit: contain; transition: transform .35s ease; }
    .bottle:hover .bottle__img { transform: translateY(-6px); }

    .bottle__aura { position: absolute; left: -60%; right: -60%; top: 8%; bottom: 4%; background: radial-gradient(ellipse, rgba(233, 221, 245, .62), rgba(216, 198, 156, .18) 46%, transparent 72%); pointer-events: none; z-index: 0; }
    .bottle__shadow { position: absolute; bottom: -5px; left: -10%; right: -10%; height: 14px; border-radius: 50%; background: radial-gradient(ellipse, rgba(23, 23, 23, .32), rgba(23, 23, 23, .08) 56%, transparent 76%); pointer-events: none; z-index: 1; }
    .bottle__shadow--hero { left: -14%; right: -14%; height: 16px; background: radial-gradient(ellipse, rgba(44, 30, 58, .34), rgba(23, 23, 23, .08) 58%, transparent 78%); }

    .bottle__tag { position: absolute; top: -1.35rem; font: 500 .54rem/1 var(--font-sans); letter-spacing: .2em; text-transform: uppercase; color: #8E7A55; white-space: nowrap; opacity: 0; transform: translateY(3px); transition: .25s ease; pointer-events: none; }
    .bottle:hover .bottle__tag { opacity: 1; transform: none; }

    /* Architectural Stepped Ivory Pedestal */
    .stage-pedestal { position: absolute; inset: auto 0 0; height: 22%; pointer-events: none; z-index: 1; }
    .pedestal-riser { position: absolute; left: 30%; right: 30%; bottom: 52%; height: 48%; }
    .pedestal-base { position: absolute; inset: auto 3% 16%; height: 54%; }
    .pedestal-riser__top, .pedestal-base__top { position: absolute; inset: 0 0 auto; background: linear-gradient(#FFFFFF, #F4F0E6); }
    .pedestal-riser__top { height: 44%; clip-path: polygon(8% 0, 92% 0, 100% 100%, 0 100%); }
    .pedestal-base__top { height: 46%; clip-path: polygon(4% 0, 96% 0, 100% 100%, 0 100%); }
    .pedestal-riser__front, .pedestal-base__front { position: absolute; border-top: 1px solid rgba(197, 165, 104, .52); }
    .pedestal-riser__front { inset: 43% 0 0; background: linear-gradient(#EFE9DC, #E4DBCA); display: flex; align-items: center; justify-content: center; }
    .pedestal-base__front { inset: 45% 0 0; background: linear-gradient(#EAE3D5, #DDD3C0); border-bottom: 1px solid rgba(197, 165, 104, .35); }
    .pedestal-inlay { width: 46%; height: 1px; background: linear-gradient(90deg, transparent, var(--hc), transparent); }
    .pedestal-base__glint { position: absolute; inset: 0; background: linear-gradient(90deg, transparent 10%, rgba(255, 255, 255, .42) 50%, transparent 90%); }
    .pedestal-cast-shadow { position: absolute; left: 7%; right: 7%; bottom: 4%; height: 14px; border-radius: 50%; background: radial-gradient(ellipse, rgba(23, 23, 23, .16), transparent 72%); }

    /* Floating Product Label (Top-right clear of bottles & floating WhatsApp/IG pills) */
    .hero-product-card { position: absolute; right: 0; top: 4%; z-index: 6; display: inline-flex; align-items: center; gap: .6rem; padding: .62rem .9rem; background: rgba(255, 255, 255, .94); border: 1px solid rgba(197, 165, 104, .48); box-shadow: 0 12px 28px rgba(23, 23, 23, .07); text-decoration: none; transition: transform .25s ease, border-color .25s ease; }
    .hero-product-card:hover { transform: translateY(-2px); border-color: var(--hc); }
    .hpc-line { width: 10px; height: 1px; background: rgba(197, 165, 104, .65); }
    .hpc-body { display: flex; flex-direction: column; gap: .08rem; }
    .hpc-kicker { font: 500 .5rem/1.15 var(--font-sans); letter-spacing: .2em; text-transform: uppercase; color: var(--hc); }
    .hpc-name { font: 500 .8rem/1.15 var(--font-display); letter-spacing: .12em; color: var(--hb); }
    .hpc-tag { font: italic .84rem/1.1 var(--font-serif); color: #6B6456; }
    .hpc-arrow { font-size: .85rem; color: var(--hc); }

    /* Tablet */
    @media (max-width: 1024px) {
      .hero-gridline--axis, .hero-vertical { display: none; }
      .hero-atelier { min-height: auto; padding: calc(var(--nav-height) + 1.5rem) 0 2.75rem; }
      .hero-canvas { grid-template-columns: 1fr; gap: 1.75rem; text-align: center; }
      .hero-editorial { max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; }
      .hero-identity__rule { margin: 0 auto; background: linear-gradient(90deg, transparent, var(--hc), transparent); }
      .headline-line--italic { padding-left: 0; }
      .hero-rule { justify-content: center; margin-inline: auto; }
      .hero-rule__line--short { max-width: none; background: linear-gradient(90deg, var(--hs), transparent); }
      .hero-actions, .hero-footnote { justify-content: center; }
      .stage-composition { height: 400px; max-width: 490px; }
      .hero-product-card { top: 2%; right: 2%; }
    }

    /* Mobile */
    @media (max-width: 640px) {
      .hero-atelier { --hp: .9rem; --hy: calc(var(--nav-height) + 8px); padding: calc(var(--nav-height) + 1.25rem) 0 2rem; }
      .hero-gridline--bottom, .hero-corner--bl, .hero-corner--br { bottom: 8px; }
      .hero-corner { width: 8px; height: 8px; }
      .hero-canvas { gap: 1.5rem; }
      .hero-identity { gap: .6rem; margin-bottom: .85rem; }
      .hero-identity__crest { height: 34px; }
      .hero-eyebrow { font-size: .56rem; letter-spacing: .24em; }
      .hero-badge { padding: .32rem .72rem; font-size: .5rem; letter-spacing: .18em; margin-bottom: .85rem; }
      .headline-line--roman { font-size: clamp(2.4rem, 11vw, 3.3rem); }
      .headline-line--italic { font-size: clamp(2.2rem, 10vw, 3rem); white-space: normal; }
      .hero-rule { margin: .9rem auto .8rem; max-width: 160px; }
      .hero-subtitle { font-size: .86rem; max-width: 320px; }
      .hero-actions { width: 100%; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .55rem; margin-top: 1.2rem; }
      .hbtn { width: 100%; padding: .8rem .45rem; font-size: .55rem; letter-spacing: .11em; white-space: normal; text-align: center; line-height: 1.25; }
      .hero-footnote { margin-top: 1.05rem; font-size: .52rem; }
      .hero-stage { flex-direction: column; align-items: center; }
      .stage-arch { width: 94%; bottom: 48px; }
      .stage-composition { height: 300px; max-width: 340px; }
      .stage-box { right: 0; bottom: 12%; height: 62%; opacity: .34; }
      .bottle--left { left: 8%; bottom: 11%; height: 69%; }
      .bottle--right { right: 8%; bottom: 11%; height: 69%; }
      .bottle--center { bottom: 16%; height: 76%; }
      .bottle__tag { display: none; }
      .hero-product-card { position: relative; top: auto; right: auto; margin-top: .75rem; }
    }

    @media (prefers-reduced-motion: reduce) {
      .hbtn::before { transition: none; }
    }
  `],
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('heroSection', { static: true }) heroSection!: ElementRef<HTMLElement>;
  private readonly zone = inject(NgZone);
  private ctx?: gsap.Context;
  readonly brand = BRAND_IDENTITY;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = this.heroSection.nativeElement;
    const mobile = window.innerWidth < 768;

    this.zone.runOutsideAngular(() => {
      this.ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out', clearProps: 'transform,opacity' },
        });

        tl.from('[data-h-bg]', { opacity: 0, duration: 0.65 }, 0)
          .from('[data-h-line]', { scaleX: 0, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.05)
          .from('[data-h-vline]', { scaleY: 0, opacity: 0, duration: 0.8 }, 0.08)
          .from('[data-h-arch]', { opacity: 0, scale: 0.98, duration: 0.85 }, 0.08)
          .from('[data-h-identity]', { y: 12, opacity: 0, duration: 0.65 }, 0.12)
          .from('[data-h-badge]', { y: 10, opacity: 0, duration: 0.55 }, 0.2)
          .from('[data-h-title]', { yPercent: 105, opacity: 0, duration: 0.85, ease: 'power4.out' }, 0.22)
          .from('[data-h-italic]', { yPercent: 100, opacity: 0, duration: 0.9, ease: 'power4.out' }, 0.34)
          .from('[data-h-rule]', { scaleX: 0, opacity: 0, duration: 0.65 }, 0.5)
          .from('[data-h-subtitle]', { y: 12, opacity: 0, duration: 0.6 }, 0.55)
          .from('[data-h-actions] > *', { y: 10, opacity: 0, duration: 0.55, stagger: 0.08 }, 0.62)
          .from('[data-h-footnote]', { opacity: 0, duration: 0.5 }, 0.72)
          .from('[data-h-pedestal]', { y: mobile ? 12 : 20, opacity: 0, duration: 0.75 }, 0.2)
          .from('[data-h-box]', { opacity: 0, x: 16, duration: 0.85 }, 0.35)
          .from('[data-h-bottle-side]', { y: mobile ? 18 : 30, opacity: 0, duration: 0.85, stagger: 0.1 }, 0.3)
          .from('[data-h-bottle-hero]', { y: mobile ? 20 : 34, opacity: 0, scale: 0.94, duration: 0.95 }, 0.38)
          .from('[data-h-card]', { opacity: 0, y: 10, duration: 0.6 }, 0.7)
          .from('[data-h-vertical]', { opacity: 0, duration: 0.65 }, 0.72);
      }, root);
    });
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
