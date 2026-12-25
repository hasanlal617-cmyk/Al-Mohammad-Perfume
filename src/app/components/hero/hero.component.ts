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
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_IDENTITY } from '../../data/catalog.data';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section #heroSection class="hero-atelier" aria-label="AL-MOHAMMAD PERFUME Hero Showcase">
      <!-- Subtle Architectural Backdrop -->
      <div class="hero-bg" data-h-bg aria-hidden="true">
        <div class="hero-lattice"></div>
        <div class="hero-glow hero-glow--gold" data-h-parallax="0.18"></div>
        <div class="hero-glow hero-glow--lavender" data-h-parallax="0.26"></div>
        <div class="hero-glow hero-glow--warm"></div>

        <!-- Delicate Architectural Frame & Gold Lines -->
        <div class="hero-gridline hero-gridline--top" data-h-line></div>
        <div class="hero-gridline hero-gridline--bottom" data-h-line></div>
        <div class="hero-gridline hero-gridline--axis" data-h-vline></div>

        <!-- Minimal Corner Details -->
        <span class="hero-corner hero-corner--tl"></span>
        <span class="hero-corner hero-corner--tr"></span>
        <span class="hero-corner hero-corner--bl"></span>
        <span class="hero-corner hero-corner--br"></span>
      </div>

      <!-- B. Vertical Editorial Text -->
      <div class="hero-vertical" data-h-vertical aria-hidden="true">
        <span class="hero-vertical__line"></span>
        <span class="hero-vertical__text">The Signature Collection</span>
        <span class="hero-vertical__diamond"></span>
      </div>

      <div class="container hero-canvas">
        <!-- Editorial Left-Anchored Composition -->
        <div class="hero-editorial">
          <!-- Top Brand Identity -->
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

          <!-- A. Floating Collection Indicator Badge -->
          <div class="hero-badge" data-h-badge>
            <span class="hero-badge__diamond" aria-hidden="true"></span>
            <span>18 Signature Fragrances</span>
          </div>

          <!-- Oversized Editorial Headline -->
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

          <!-- Thin Gold Rule Motif -->
          <div class="hero-rule" data-h-rule aria-hidden="true">
            <span class="hero-rule__line"></span>
            <span class="hero-rule__diamond"></span>
            <span class="hero-rule__line hero-rule__line--short"></span>
          </div>

          <!-- Supporting Editorial Copy -->
          <p class="hero-subtitle" data-h-subtitle>
            Discover 18 signature fragrances, crafted to express individuality, elegance, and timeless sophistication.
          </p>

          <!-- Campaign Actions -->
          <div class="hero-actions" data-h-actions>
            <a routerLink="/collections" class="hbtn hbtn--primary">
              <span class="hbtn__label">Explore Collection</span>
              <span class="hbtn__arrow" aria-hidden="true">→</span>
            </a>
            <a routerLink="/about" class="hbtn hbtn--outline">
              <span class="hbtn__label">Discover Our Story</span>
            </a>
          </div>

          <!-- Subtle Campaign Footnote -->
          <div class="hero-footnote" data-h-footnote>
            <span class="footnote-num">01</span>
            <span class="footnote-dash" aria-hidden="true"></span>
            <span class="footnote-text">Parisian Clarity · Arabian Soul · {{ brand.tagline }}</span>
          </div>
        </div>

        <!-- Asymmetrical Sculptural Product Showcase -->
        <div class="hero-stage" data-h-stage (mousemove)="onStageMove($event)" (mouseleave)="onStageLeave()">
          <!-- Subtle Architectural Arch Niche -->
          <div class="stage-arch" data-h-arch aria-hidden="true">
            <div class="stage-arch__inner"></div>
            <div class="stage-arch__halo"></div>
          </div>

          <!-- Atmospheric Packaging Box tucked softly in background depth -->
          <div class="stage-box" data-h-box data-h-depth="0.45" aria-hidden="true">
            <img
              src="images/products/hero/diamond-box.webp"
              alt=""
              class="stage-box__img"
              loading="eager"
              decoding="async"
            />
          </div>

          <!-- Sculptural Stepped Bottle Showcase -->
          <div class="stage-composition" data-h-composition>
            <!-- Left Supporting Bottle: Blue Channel -->
            <a
              routerLink="/product/blue-channel"
              class="bottle-slot bottle-slot--left"
              data-h-bottle-side
              data-h-depth="0.7"
              aria-label="Explore Blue Channel Eau de Parfum"
            >
              <div class="bottle-float bottle-float--left">
                <img
                  src="images/products/hero/blue-channel.webp"
                  alt="Al-Mohammad Perfume Blue Channel 20ml bottle"
                  class="bottle-img"
                  loading="eager"
                  decoding="async"
                />
                <img
                  src="images/products/hero/blue-channel.webp"
                  alt=""
                  class="bottle-reflection"
                  aria-hidden="true"
                />
                <span class="bottle-shadow bottle-shadow--side" aria-hidden="true"></span>
              </div>
              <span class="bottle-micro-tag">Blue Channel</span>
            </a>

            <!-- Center Hero Bottle: Purple Oud -->
            <a
              routerLink="/product/purple-oud"
              class="bottle-slot bottle-slot--center"
              data-h-bottle-hero
              data-h-depth="1.15"
              aria-label="Explore Purple Oud signature Eau de Parfum"
            >
              <div class="bottle-aura" aria-hidden="true"></div>
              <div class="bottle-float bottle-float--center">
                <img
                  src="images/products/hero/purple-oud.webp"
                  alt="Al-Mohammad Perfume Purple Oud 20ml signature bottle"
                  class="bottle-img bottle-img--hero"
                  loading="eager"
                  decoding="async"
                />
                <img
                  src="images/products/hero/purple-oud.webp"
                  alt=""
                  class="bottle-reflection bottle-reflection--hero"
                  aria-hidden="true"
                />
                <span class="bottle-shadow bottle-shadow--hero" aria-hidden="true"></span>
              </div>
            </a>

            <!-- Right Supporting Bottle: Gucci Oud -->
            <a
              routerLink="/product/gucci-oud"
              class="bottle-slot bottle-slot--right"
              data-h-bottle-side
              data-h-depth="0.78"
              aria-label="Explore Gucci Oud Eau de Parfum"
            >
              <div class="bottle-float bottle-float--right">
                <img
                  src="images/products/hero/gucci-oud.webp"
                  alt="Al-Mohammad Perfume Gucci Oud 20ml bottle"
                  class="bottle-img"
                  loading="eager"
                  decoding="async"
                />
                <img
                  src="images/products/hero/gucci-oud.webp"
                  alt=""
                  class="bottle-reflection"
                  aria-hidden="true"
                />
                <span class="bottle-shadow bottle-shadow--side" aria-hidden="true"></span>
              </div>
              <span class="bottle-micro-tag">Gucci Oud</span>
            </a>

            <!-- Architectural Travertine-Ivory Pedestal -->
            <div class="stage-pedestal" data-h-pedestal aria-hidden="true">
              <div class="pedestal-riser">
                <div class="pedestal-riser__top"></div>
                <div class="pedestal-riser__front">
                  <span class="pedestal-inlay"></span>
                </div>
              </div>
              <div class="pedestal-base">
                <div class="pedestal-base__top"></div>
                <div class="pedestal-base__front">
                  <span class="pedestal-base__glint"></span>
                </div>
              </div>
              <div class="pedestal-cast-shadow"></div>
            </div>
          </div>

          <!-- C. Floating Product Information Label -->
          <a routerLink="/product/purple-oud" class="hero-product-card" data-h-card>
            <span class="hpc-indicator" aria-hidden="true">
              <span class="hpc-dot"></span>
              <span class="hpc-line"></span>
            </span>
            <div class="hpc-body">
              <span class="hpc-kicker">Featured Signature</span>
              <strong class="hpc-name">PURPLE OUD</strong>
              <span class="hpc-tag">Luxury in Every Drop</span>
            </div>
            <span class="hpc-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <!-- Quiet Scroll Prompt -->
      <div class="hero-scroll" data-h-scroll aria-hidden="true">
        <span class="hero-scroll__label">Scroll</span>
        <span class="hero-scroll__track">
          <span class="hero-scroll__dot"></span>
        </span>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }

    .hero-atelier {
      --hi: #F8F6EF; --hc: #C5A568; --hs: #D8C69C; --hb: #171717; --hw: #FFFFFF;
      --hp: clamp(1.25rem, 4vw, 3.5rem); --hy: calc(var(--nav-height) + 18px);
      position: relative; width: 100%; min-height: clamp(680px, 100svh, 960px);
      padding: calc(var(--nav-height) + clamp(1.2rem, 2.5vw, 2.4rem)) 0 clamp(2.8rem, 4.5vw, 4rem);
      background: var(--hi); color: var(--hb); display: flex; align-items: center; overflow: clip; isolation: isolate;
    }

    .hero-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
    .hero-lattice {
      position: absolute; inset: 0; opacity: 0.5; background-size: 96px 96px;
      background-image: url("data:image/svg+xml,%3Csvg width='96' height='96' viewBox='0 0 96 96' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M48 0L96 48 48 96 0 48Z' fill='none' stroke='%23C5A568' stroke-opacity='.12' stroke-width='.7'/%3E%3Ccircle cx='48' cy='48' r='1.5' fill='%23D8C69C' fill-opacity='.38'/%3E%3C/svg%3E");
      mask-image: radial-gradient(ellipse 85% 78% at 62% 48%, #000, rgba(0, 0, 0, .1) 72%, transparent);
    }
    .hero-glow { position: absolute; border-radius: 50%; filter: blur(95px); will-change: transform; }
    .hero-glow--gold { width: min(44vw, 640px); height: min(44vw, 640px); top: -12%; right: 6%; background: radial-gradient(circle, rgba(216, 198, 156, .48), transparent 70%); }
    .hero-glow--lavender { width: min(34vw, 480px); height: min(34vw, 480px); bottom: 6%; right: 22%; background: radial-gradient(circle, rgba(233, 221, 245, .65), transparent 70%); }
    .hero-glow--warm { width: min(38vw, 520px); height: min(38vw, 520px); bottom: -14%; left: -6%; background: radial-gradient(circle, rgba(255, 255, 255, .85), transparent 70%); }
    .hero-gridline { position: absolute; background: rgba(197, 165, 104, .28); }
    .hero-gridline--top, .hero-gridline--bottom { left: var(--hp); right: var(--hp); height: 1px; }
    .hero-gridline--top { top: var(--hy); transform-origin: left; }
    .hero-gridline--bottom { bottom: 18px; transform-origin: right; }
    .hero-gridline--axis { top: var(--hy); bottom: 18px; left: 44%; width: 1px; background: linear-gradient(180deg, rgba(197, 165, 104, .26), rgba(197, 165, 104, .08) 55%, rgba(197, 165, 104, .22)); transform-origin: top; }
    .hero-corner { position: absolute; width: 12px; height: 12px; border: 0 solid rgba(197, 165, 104, .72); }
    .hero-corner--tl { top: var(--hy); left: var(--hp); border-width: 1.5px 0 0 1.5px; }
    .hero-corner--tr { top: var(--hy); right: var(--hp); border-width: 1.5px 1.5px 0 0; }
    .hero-corner--bl { bottom: 18px; left: var(--hp); border-width: 0 0 1.5px 1.5px; }
    .hero-corner--br { bottom: 18px; right: var(--hp); border-width: 0 1.5px 1.5px 0; }
    .hero-vertical { position: absolute; right: clamp(.75rem, 2vw, 1.85rem); top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; align-items: center; gap: .9rem; z-index: 4; pointer-events: none; }
    .hero-vertical__line { width: 1px; height: 44px; background: linear-gradient(transparent, var(--hc)); }
    .hero-vertical__text { writing-mode: vertical-rl; font: 500 .6rem/1 var(--font-sans); letter-spacing: .34em; text-transform: uppercase; color: var(--hc); white-space: nowrap; }
    .hero-vertical__diamond, .hero-badge__diamond, .hero-rule__diamond, .hpc-dot { width: 5px; height: 5px; background: var(--hc); transform: rotate(45deg); flex-shrink: 0; }
    .hero-canvas { position: relative; z-index: 2; display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); align-items: center; gap: clamp(1.5rem, 3vw, 2.5rem); width: 100%; }
    .hero-editorial { position: relative; z-index: 5; padding: clamp(1.25rem, 2vw, 2rem) 0; max-width: 590px; }
    .hero-identity { display: inline-flex; align-items: center; gap: .9rem; margin-bottom: 1.5rem; }
    .hero-identity__crest { height: 46px; width: auto; object-fit: contain; filter: drop-shadow(0 4px 12px rgba(197, 165, 104, .2)); }
    .hero-identity__meta { display: flex; flex-direction: column; gap: .38rem; }
    .hero-eyebrow { font: 500 .68rem/1 var(--font-sans); letter-spacing: .34em; text-transform: uppercase; color: var(--hc); }
    .hero-identity__rule { display: block; width: 56px; height: 1px; background: linear-gradient(90deg, var(--hc), transparent); }
    .hero-badge { display: inline-flex; align-items: center; gap: .6rem; padding: .42rem .95rem; margin: 0 0 1.25rem .15rem; background: rgba(255, 255, 255, .78); backdrop-filter: blur(8px); border: 1px solid rgba(197, 165, 104, .42); font: 500 .6rem/1 var(--font-sans); letter-spacing: .24em; text-transform: uppercase; }

    .hero-headline { margin: 0; display: flex; flex-direction: column; }
    .headline-mask { display: block; overflow: hidden; padding-bottom: 0.06em; }
    .headline-line { display: block; will-change: transform, opacity; }
    .headline-line--roman { font: 400 clamp(3.35rem, 6.8vw, 6.15rem)/0.94 var(--font-serif); letter-spacing: 0.04em; color: var(--hb); text-transform: uppercase; }
    .headline-line--italic { font: italic 300 clamp(3.15rem, 6.3vw, 5.75rem)/1.02 var(--font-serif); letter-spacing: 0.01em; color: var(--hc); padding-left: clamp(0.6rem, 3.2vw, 2.75rem); white-space: nowrap; }
    .headline-dot { color: var(--hb); }

    .hero-rule { display: flex; align-items: center; gap: 0.85rem; margin: clamp(1.35rem, 2.4vw, 1.9rem) 0 clamp(1.2rem, 2vw, 1.6rem); max-width: 240px; transform-origin: left center; }
    .hero-rule__line { flex: 1; height: 1px; background: linear-gradient(90deg, var(--hc), var(--hs)); }
    .hero-rule__line--short { max-width: 44px; background: linear-gradient(90deg, var(--hs), transparent); }
    .hero-rule__diamond { width: 6px; height: 6px; }
    .hero-subtitle { font: 300 clamp(0.95rem, 1.18vw, 1.08rem)/1.82 var(--font-sans); color: #4A463F; max-width: 430px; margin: 0; }

    /* Campaign Buttons */
    .hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem; margin-top: clamp(1.7rem, 2.8vw, 2.3rem); }
    .hbtn {
      position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 0.7rem;
      padding: 1rem 2rem; font: 500 0.68rem/1 var(--font-sans); letter-spacing: 0.22em; text-transform: uppercase;
      border-radius: 1px; overflow: hidden; white-space: nowrap; transition: .35s var(--ease-luxury);
    }
    .hbtn::before { content: ''; position: absolute; inset: 0; transform: translateX(-101%); transition: transform 0.55s var(--ease-luxury); z-index: 0; }
    .hbtn__label, .hbtn__arrow { position: relative; z-index: 1; }
    .hbtn__arrow { transition: transform 0.35s var(--ease-luxury); }
    .hbtn--primary { background: var(--hb); color: var(--hw); border: 1px solid var(--hb); }
    .hbtn--primary::before { background: linear-gradient(120deg, var(--hc), #9E7E43); }
    .hbtn--primary:hover { border-color: var(--hc); transform: translateY(-2px); box-shadow: 0 14px 32px rgba(197, 165, 104, 0.28); }
    .hbtn--primary:hover::before, .hbtn--outline:hover::before { transform: translateX(0); }
    .hbtn--primary:hover .hbtn__arrow { transform: translateX(4px); }
    .hbtn--outline { background: rgba(255, 255, 255, 0.55); color: var(--hb); border: 1px solid rgba(197, 165, 104, 0.72); }
    .hbtn--outline::before { background: var(--hw); }
    .hbtn--outline:hover { border-color: var(--hb); transform: translateY(-2px); box-shadow: 0 10px 24px rgba(23, 23, 23, 0.06); }

    .hero-footnote { display: flex; align-items: center; gap: 0.75rem; margin-top: clamp(2rem, 3vw, 2.75rem); font-size: 0.64rem; letter-spacing: 0.18em; text-transform: uppercase; color: #7D7669; }
    .footnote-num { font: italic 1rem/1 var(--font-serif); color: var(--hc); letter-spacing: 0; }
    .footnote-dash { width: 24px; height: 1px; background: var(--hs); }

    /* Sculptural Product Showcase */
    .hero-stage { position: relative; display: flex; align-items: flex-end; justify-content: center; min-height: clamp(460px, 68svh, 640px); margin-left: clamp(-3.2rem, -4vw, 0rem); padding: 2rem 0 1.2rem; z-index: 3; }
    .stage-arch { position: absolute; left: 0; right: 0; top: 0; margin: 0 auto; width: min(92%, 520px); height: 92%; border-radius: 999px 999px 0 0; border: 1px solid rgba(197, 165, 104, 0.32); background: linear-gradient(180deg, rgba(255, 255, 255, 0.76), rgba(248, 246, 239, 0.3) 68%, rgba(216, 198, 156, 0.12)); pointer-events: none; overflow: hidden; }
    .stage-arch__inner { position: absolute; inset: 12px 12px 0; border-radius: 999px 999px 0 0; border: 1px solid rgba(216, 198, 156, 0.36); border-bottom: none; }
    .stage-arch__halo { position: absolute; left: 11%; right: 11%; bottom: 8%; height: 55%; border-radius: 50%; background: radial-gradient(circle, rgba(233, 221, 245, 0.55), rgba(216, 198, 156, 0.22) 45%, transparent 74%); filter: blur(28px); }

    .stage-box { position: absolute; right: 3%; bottom: 14%; width: clamp(110px, 14vw, 178px); opacity: 0.42; z-index: 1; pointer-events: none; filter: blur(0.4px) saturate(0.92); will-change: transform, opacity; }
    .stage-box__img { width: 100%; height: auto; display: block; transform: rotate(3deg); mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.92) 72%, rgba(0, 0, 0, 0.08)); }

    .stage-composition { position: relative; width: 100%; max-width: 590px; height: clamp(410px, 56svh, 540px); z-index: 2; }
    .bottle-slot { position: absolute; display: flex; flex-direction: column; align-items: center; text-decoration: none; will-change: transform, opacity; cursor: pointer; }
    .bottle-slot--left { left: 3%; bottom: 19%; width: 28%; z-index: 3; }
    .bottle-slot--right { right: 6%; bottom: 19%; width: 28%; z-index: 3; }
    .bottle-slot--center { left: 0; right: 0; margin: 0 auto; bottom: 24.5%; width: 34.5%; z-index: 5; }
    .bottle-float { position: relative; width: 100%; display: flex; flex-direction: column; align-items: center; }

    .bottle-aura { position: absolute; left: -27%; right: -27%; top: 1%; height: 82%; border-radius: 50%; background: radial-gradient(circle, rgba(233, 221, 245, 0.72), rgba(216, 198, 156, 0.25) 48%, transparent 74%); filter: blur(26px); pointer-events: none; z-index: -1; }
    .bottle-img { position: relative; z-index: 2; width: 100%; height: auto; display: block; object-fit: contain; filter: drop-shadow(0 20px 26px rgba(23, 23, 23, .14)); transition: transform .55s var(--ease-luxury); }
    .bottle-img--hero { filter: drop-shadow(0 26px 34px rgba(83, 58, 110, .22)) drop-shadow(0 8px 18px rgba(197, 165, 104, .16)); }
    .bottle-slot:hover .bottle-img { transform: translateY(-8px); }
    .bottle-reflection { position: absolute; inset: 97.5% 0 auto; width: 100%; height: auto; transform: scaleY(-.28); transform-origin: top; opacity: .2; filter: blur(1.2px); pointer-events: none; mask-image: linear-gradient(rgba(0, 0, 0, .75), transparent 72%); z-index: 1; }
    .bottle-reflection--hero { opacity: .24; }
    .bottle-shadow { position: absolute; bottom: -8px; left: 9%; right: 9%; height: 16px; border-radius: 50%; pointer-events: none; background: radial-gradient(ellipse, rgba(23, 23, 23, .34), rgba(23, 23, 23, .08) 56%, transparent 78%); filter: blur(4px); }
    .bottle-shadow--hero { left: 6%; right: 6%; height: 20px; background: radial-gradient(ellipse, rgba(44, 30, 58, .36), rgba(23, 23, 23, .1) 58%, transparent 80%); filter: blur(5px); }
    .bottle-micro-tag { position: absolute; top: -1.45rem; font: 500 .56rem/1 var(--font-sans); letter-spacing: .22em; text-transform: uppercase; color: #8E7A55; white-space: nowrap; opacity: 0; transform: translateY(4px); transition: .3s; pointer-events: none; }
    .bottle-slot:hover .bottle-micro-tag { opacity: 1; transform: none; }

    /* Architectural Stepped Pedestal */
    .stage-pedestal { position: absolute; inset: auto 0 0; height: 26%; pointer-events: none; z-index: 1; }
    .pedestal-riser { position: absolute; left: 28%; right: 28%; bottom: 52%; height: 46%; }
    .pedestal-base { position: absolute; inset: auto 0 18%; height: 54%; }
    .pedestal-riser__top, .pedestal-base__top { position: absolute; inset: 0 0 auto; background: linear-gradient(#FFFFFF, #F4F0E6); }
    .pedestal-riser__top { height: 42%; clip-path: polygon(8% 0, 92% 0, 100% 100%, 0 100%); box-shadow: inset 0 1px 0 #FFFFFF; }
    .pedestal-base__top { height: 44%; clip-path: polygon(5% 0, 95% 0, 100% 100%, 0 100%); }
    .pedestal-riser__front, .pedestal-base__front { position: absolute; border-top: 1px solid rgba(197, 165, 104, .52); }
    .pedestal-riser__front { inset: 41% 0 0; background: linear-gradient(#EFE9DC, #E5DCCB); display: flex; align-items: center; justify-content: center; box-shadow: 0 12px 24px rgba(23, 23, 23, .08); }
    .pedestal-base__front { inset: 43% 0 0; background: linear-gradient(#EAE3D5, #DED4C1); border-bottom: 1px solid rgba(197, 165, 104, .35); overflow: hidden; }
    .pedestal-inlay { width: 46%; height: 1px; background: linear-gradient(90deg, transparent, var(--hc), transparent); }
    .pedestal-base__glint { position: absolute; inset: 0; background: linear-gradient(90deg, transparent 8%, rgba(255, 255, 255, .45) 48%, transparent 88%); }
    .pedestal-cast-shadow { position: absolute; left: 6%; right: 6%; bottom: 2%; height: 22px; border-radius: 50%; background: radial-gradient(ellipse, rgba(23, 23, 23, .18), transparent 72%); filter: blur(8px); }

    /* Floating Product Information Label */
    .hero-product-card { position: absolute; right: -0.75rem; top: 22%; z-index: 6; display: inline-flex; align-items: center; gap: 0.75rem; padding: 0.8rem 1.05rem 0.8rem 0.9rem; background: rgba(255, 255, 255, .92); backdrop-filter: blur(12px); border: 1px solid rgba(197, 165, 104, .45); box-shadow: 0 18px 42px rgba(23, 23, 23, .08); text-decoration: none; transition: .35s var(--ease-luxury); }
    .hero-product-card:hover { transform: translateY(-3px); border-color: var(--hc); box-shadow: 0 22px 48px rgba(197, 165, 104, 0.2); }
    .hpc-indicator { display: inline-flex; align-items: center; }
    .hpc-dot { width: 7px; height: 7px; }
    .hpc-line { width: 14px; height: 1px; background: rgba(197, 165, 104, 0.65); }
    .hpc-body { display: flex; flex-direction: column; gap: 0.1rem; }
    .hpc-kicker { font: 500 0.52rem/1.2 var(--font-sans); letter-spacing: 0.22em; text-transform: uppercase; color: var(--hc); }
    .hpc-name { font: 500 0.86rem/1.2 var(--font-display); letter-spacing: 0.14em; color: var(--hb); }
    .hpc-tag { font: italic 0.92rem/1.15 var(--font-serif); color: #6B6456; }
    .hpc-arrow { font-size: 0.9rem; color: var(--hc); transition: transform 0.3s var(--ease-luxury); }
    .hero-product-card:hover .hpc-arrow { transform: translateX(3px); }

    /* Scroll Prompt */
    .hero-scroll { position: absolute; bottom: 32px; left: clamp(1.25rem, 4vw, 3.5rem); display: flex; align-items: center; gap: 0.7rem; pointer-events: none; z-index: 4; }
    .hero-scroll__label { font: 500 0.56rem/1 var(--font-sans); letter-spacing: 0.3em; text-transform: uppercase; color: var(--hc); }
    .hero-scroll__track { position: relative; width: 44px; height: 1px; background: rgba(197, 165, 104, 0.38); overflow: hidden; }
    .hero-scroll__dot { position: absolute; inset: 0 auto auto 0; width: 14px; height: 1px; background: var(--hc); animation: scrollPulse 2.4s ease-in-out infinite; }
    @keyframes scrollPulse { 0% { transform: translateX(-14px); opacity: 0; } 35% { opacity: 1; } 100% { transform: translateX(44px); opacity: 0; } }

    /* Tablet */
    @media (max-width: 1080px) {
      .hero-gridline--axis, .hero-vertical, .hero-scroll { display: none; }
      .hero-canvas { grid-template-columns: 1fr; gap: 2.25rem; text-align: center; }
      .hero-editorial { max-width: 640px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; padding-bottom: 0; }
      .hero-identity { margin-bottom: 1.15rem; }
      .hero-identity__rule { margin: 0 auto; background: linear-gradient(90deg, transparent, var(--hc), transparent); }
      .hero-badge, .headline-line--italic { margin-left: 0; padding-left: 0; }
      .hero-rule { justify-content: center; margin-left: auto; margin-right: auto; }
      .hero-rule__line--short { max-width: none; background: linear-gradient(90deg, var(--hs), transparent); }
      .hero-subtitle { max-width: 520px; }
      .hero-actions, .hero-footnote { justify-content: center; }
      .hero-stage { min-height: 460px; max-width: 580px; width: 100%; margin: 0 auto; }
      .hero-product-card { right: 0; top: 10%; }
    }

    /* Mobile */
    @media (max-width: 640px) {
      .hero-atelier { --hp: 0.9rem; --hy: calc(var(--nav-height) + 8px); min-height: auto; padding: calc(var(--nav-height) + 1.35rem) 0 2.5rem; }
      .hero-gridline--bottom { bottom: 10px; }
      .hero-corner { width: 9px; height: 9px; }
      .hero-corner--bl, .hero-corner--br { bottom: 10px; }
      .hero-canvas { gap: 1.75rem; }
      .hero-editorial { padding-top: 0.65rem; }
      .hero-identity { gap: 0.65rem; margin-bottom: 0.95rem; }
      .hero-identity__crest { height: 36px; }
      .hero-eyebrow { font-size: 0.58rem; letter-spacing: 0.25em; }
      .hero-badge { padding: 0.34rem 0.78rem; font-size: 0.52rem; letter-spacing: 0.2em; margin-bottom: 1rem; }
      .headline-line--roman { font-size: clamp(2.65rem, 12.2vw, 3.6rem); line-height: 0.96; }
      .headline-line--italic { font-size: clamp(2.4rem, 11vw, 3.25rem); white-space: normal; }
      .hero-rule { margin: 1rem auto 0.95rem; max-width: 170px; }
      .hero-subtitle { font-size: 0.88rem; line-height: 1.68; max-width: 330px; }
      .hero-actions { width: 100%; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.6rem; margin-top: 1.4rem; }
      .hbtn { width: 100%; padding: 0.82rem 0.45rem; font-size: 0.56rem; letter-spacing: 0.12em; white-space: normal; text-align: center; line-height: 1.25; gap: 0.35rem; }
      .hero-footnote { margin-top: 1.25rem; font-size: 0.54rem; letter-spacing: 0.14em; gap: 0.45rem; flex-wrap: wrap; }
      .footnote-dash { width: 14px; }
      .hero-stage { min-height: auto; flex-direction: column; align-items: center; padding: 1rem 0 0.5rem; }
      .stage-arch { width: 96%; height: 82%; }
      .stage-box { right: 1%; bottom: 24%; width: 84px; opacity: 0.28; }
      .stage-composition { height: 315px; max-width: 360px; }
      .bottle-slot--left { left: 1%; bottom: 20%; width: 29.5%; }
      .bottle-slot--right { right: 1%; bottom: 20%; width: 29.5%; }
      .bottle-slot--center { bottom: 25%; width: 35.5%; }
      .bottle-micro-tag { display: none; }
      .stage-pedestal { height: 27%; }
      .hero-product-card { position: relative; top: auto; right: auto; margin-top: 0.65rem; padding: 0.65rem 1rem; max-width: 100%; }
      .hpc-line { width: 8px; }
      .hpc-name { font-size: 0.8rem; }
      .hpc-tag { font-size: 0.84rem; }
    }

    @media (prefers-reduced-motion: reduce) {
      .hero-scroll__dot { animation: none; }
      .hbtn::before { transition: none; }
    }
  `],
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('heroSection', { static: true }) heroSection!: ElementRef<HTMLElement>;

  private readonly zone = inject(NgZone);
  private ctx?: gsap.Context;
  private depthTargets: Array<{ el: HTMLElement; factor: number }> = [];
  private isDesktop = false;

  readonly brand = BRAND_IDENTITY;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    this.isDesktop = window.innerWidth >= 1024;
    const root = this.heroSection.nativeElement;

    this.zone.runOutsideAngular(() => {
      this.ctx = gsap.context(() => {
        const mobile = window.innerWidth < 768;

        // Gather parallax layers
        this.depthTargets = Array.from(
          root.querySelectorAll<HTMLElement>('[data-h-depth], [data-h-parallax]')
        ).map((el) => ({
          el,
          factor: parseFloat(el.dataset['hDepth'] || el.dataset['hParallax'] || '0.5'),
        }));

        // Initial Luxury Entrance Timeline
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // 1. Background & architectural hairlines fade / draw in smoothly
        tl.from('[data-h-bg]', { opacity: 0, duration: 0.9, ease: 'power2.out' }, 0)
          .from(
            '[data-h-line]',
            { scaleX: 0, opacity: 0, duration: 1.15, ease: 'power3.inOut', stagger: 0.12 },
            0.08
          )
          .from(
            '[data-h-vline]',
            { scaleY: 0, opacity: 0, duration: 1.2, ease: 'power3.inOut' },
            0.12
          )
          .from(
            '[data-h-arch]',
            { scale: 0.96, opacity: 0, duration: 1.2, ease: 'power2.out' },
            0.15
          )
          // 2. Brand logo & eyebrow
          .from(
            '[data-h-identity]',
            { y: mobile ? 10 : 18, opacity: 0, duration: 0.85 },
            0.2
          )
          .from(
            '[data-h-badge]',
            { y: 12, opacity: 0, duration: 0.7 },
            0.34
          )
          // 3. Headline line-by-line mask reveal
          .from(
            '[data-h-title]',
            { yPercent: 108, opacity: 0, duration: 1.05, ease: 'power4.out' },
            0.38
          )
          // 4. Champagne-gold italic typography glides into position
          .from(
            '[data-h-italic]',
            { yPercent: 100, x: mobile ? 0 : -14, opacity: 0, duration: 1.1, ease: 'power4.out' },
            0.54
          )
          .from(
            '[data-h-rule]',
            { scaleX: 0, opacity: 0, duration: 0.9, ease: 'power3.inOut' },
            0.78
          )
          .from(
            '[data-h-subtitle]',
            { y: 16, opacity: 0, duration: 0.8 },
            0.84
          )
          // Pedestal & packaging box settle in
          .from(
            '[data-h-pedestal]',
            { y: mobile ? 18 : 30, opacity: 0, duration: 1.05, ease: 'power3.out' },
            0.38
          )
          .from(
            '[data-h-box]',
            { x: mobile ? 10 : 28, y: 16, opacity: 0, duration: 1.2, ease: 'power2.out' },
            0.5
          )
          // 5. Supporting bottles stagger into depth
          .from(
            '[data-h-bottle-side]',
            {
              y: mobile ? 24 : 46,
              opacity: 0,
              scale: 0.95,
              duration: 1.1,
              stagger: 0.14,
              ease: 'power3.out',
            },
            0.48
          )
          // 6. Central Purple Oud receives refined scale + lift reveal
          .from(
            '[data-h-bottle-hero]',
            {
              y: mobile ? 26 : 52,
              opacity: 0,
              scale: 0.9,
              duration: 1.3,
              ease: 'power3.out',
            },
            0.56
          )
          // 7. Product label, vertical editorial text, and CTAs appear softly
          .from(
            '[data-h-card]',
            { x: mobile ? 0 : 20, y: 14, opacity: 0, duration: 0.85 },
            0.98
          )
          .from(
            '[data-h-actions] > *',
            { y: 14, opacity: 0, duration: 0.72, stagger: 0.12 },
            0.95
          )
          .from(
            '[data-h-footnote]',
            { y: 10, opacity: 0, duration: 0.65 },
            1.1
          )
          .from(
            '[data-h-vertical]',
            { opacity: 0, y: 18, duration: 0.9 },
            1.02
          )
          .from(
            '[data-h-scroll]',
            { opacity: 0, x: -12, duration: 0.75 },
            1.15
          );

        // Continuous subtle luxury floating movement (desktop & tablet only)
        if (!mobile) {
          gsap.to('.bottle-float--center', {
            y: -7,
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 1.8,
          });
          gsap.to('.bottle-float--left', {
            y: -5,
            duration: 4.3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 2.1,
          });
          gsap.to('.bottle-float--right', {
            y: -5.5,
            duration: 4.1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 2.4,
          });
        }

        // Smooth scroll-out transition to the next section (desktop)
        if (!mobile) {
          gsap.to('[data-h-composition]', {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          });
          gsap.to('[data-h-box]', {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.9,
            },
          });
        }
      }, root);
    });
  }

  onStageMove(event: MouseEvent): void {
    if (!this.isDesktop || !this.depthTargets.length) return;
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - rect.left) / rect.width - 0.5;
    const dy = (event.clientY - rect.top) / rect.height - 0.5;

    this.zone.runOutsideAngular(() => {
      for (const target of this.depthTargets) {
        gsap.to(target.el, {
          x: dx * 18 * target.factor,
          y: dy * 10 * target.factor,
          duration: 0.9,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });
  }

  onStageLeave(): void {
    if (!this.isDesktop || !this.depthTargets.length) return;
    this.zone.runOutsideAngular(() => {
      for (const target of this.depthTargets) {
        gsap.to(target.el, {
          x: 0,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    });
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
