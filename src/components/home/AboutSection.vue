<template>
  <section id="nosotros" class="about-page" aria-labelledby="about-title">
    <div class="about-shell">
      <header class="about-kicker">
        <p class="eyebrow">Nosotros</p>
        <span aria-hidden="true"></span>
        <p>Más que imágenes<br />trayectorias</p>
      </header>

      <div class="about-composition">
        <article class="profile profile-saioa">
          <figure class="profile-portrait">
            <img
              src="/images/projects/saioa.jpg"
              alt="Retrato de Saioa Martín"
              width="1113"
              height="1977"
            />
          </figure>
          <div class="profile-copy">
            <h2>Saioa<br />Martín</h2>
            <p class="profile-role">CEO · Dirección creativa<br />Producción audiovisual</p>
            <p>
              Me mueve el poder de las historias, la estética y las personas con algo que decir.
              Dirijo, produzco y acompaño proyectos que buscan algo más que visibilidad: buscan una
              identidad real. Creo en el talento que aún no ha tenido su oportunidad y en el
              audiovisual como herramienta para abrir caminos.
            </p>
            <blockquote>
              «Cada proyecto tiene algo único; mi trabajo es hacerlo visible.»
            </blockquote>
          </div>
        </article>

        <div class="about-manifesto">
          <p class="manifesto-overline">Dos miradas · Una dirección</p>
          <h1 id="about-title">Las ideas también necesitan <em>personas.</em></h1>
          <p class="manifesto-lead">
            The Eye Code nace de la unión de dos miradas complementarias. Una visión creativa y una
            visión técnica. Una misma dirección: dar forma a lo que merece ser visto.
          </p>
          <span class="manifesto-line" aria-hidden="true"></span>
          <ul aria-label="Nuestros valores">
            <li>Creatividad</li>
            <li>Estrategia</li>
            <li>Tecnología</li>
            <li>Historias reales</li>
          </ul>
        </div>

        <article class="profile profile-hector">
          <figure class="profile-portrait">
            <img
              src="/images/projects/hector.JPG"
              alt="Retrato de Héctor Hernández"
              width="1366"
              height="2048"
            />
          </figure>
          <div class="profile-copy">
            <h2>Héctor<br />Hernández</h2>
            <p class="profile-role">Desarrollo web · Tecnología<br />Producción digital</p>
            <p>
              Me encargo de que las ideas funcionen. Desarrollo, implemento y doy soporte técnico a
              los proyectos de The Eye Code, creando soluciones digitales que conecten con la visión
              creativa y la hagan realidad. La tecnología es una herramienta para que las buenas
              ideas lleguen más lejos.
            </p>
            <blockquote>
              «Detrás de cada gran historia también hay una estructura que la sostiene.»
            </blockquote>
          </div>
        </article>
      </div>

      <footer class="about-signature">
        <p>Dos perspectivas<br />una misma dirección</p>
        <div class="signature-brand">
          <span class="signature-eye" aria-hidden="true"><i></i></span>
          <strong>The Eye Code</strong>
          <small>Productora audiovisual</small>
        </div>
        <p>Talento<br />sin límites</p>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.about-page {
  position: relative;
  overflow: hidden;
  padding: clamp(8.5rem, 13vw, 12rem) var(--space-gutter) clamp(5rem, 8vw, 8rem);
  color: #eee6dc;
  background:
    radial-gradient(circle at 50% 28%, #443930 0, #241f1b 30%, transparent 54%),
    linear-gradient(115deg, #121110, #211d19 48%, #0e0e0d);
}
.about-page::before {
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    90deg,
    transparent 0,
    transparent calc(20% - 1px),
    #fff 20%
  );
  opacity: 0.018;
  content: '';
  pointer-events: none;
}
.about-shell {
  position: relative;
  width: min(100%, 88rem);
  margin-inline: auto;
}
.about-kicker {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1.5rem;
  align-items: start;
  margin-bottom: clamp(3.5rem, 6vw, 6rem);
}
.about-kicker p {
  margin: 0;
  color: #d7c4af;
  font-size: 0.61rem;
  letter-spacing: 0.28em;
  line-height: 1.7;
  text-transform: uppercase;
}
.about-kicker p:last-child {
  text-align: right;
}
.about-kicker > span {
  height: 1px;
  margin-top: 0.55rem;
  background: linear-gradient(90deg, #a77c55, transparent 75%);
}
.about-composition {
  display: grid;
  grid-template-areas: 'saioa manifesto hector';
  grid-template-columns: minmax(0, 1fr) minmax(17rem, 0.72fr) minmax(0, 1fr);
  gap: clamp(2rem, 4vw, 5rem);
  align-items: start;
}
.profile-saioa {
  grid-area: saioa;
}
.profile-hector {
  grid-area: hector;
}
.profile-portrait {
  position: relative;
  aspect-ratio: 0.72;
  overflow: visible;
  margin: 0;
  background: transparent;
}
.profile-portrait::after {
  position: absolute;
  inset: -1px;
  background:
    linear-gradient(180deg, transparent 55%, #12110fcc 86%, #12110f 100%),
    radial-gradient(ellipse at center, transparent 52%, #171411b3 83%, #171411 100%);
  content: '';
  pointer-events: none;
}
.profile-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.7) contrast(1.03) brightness(0.8);
  -webkit-mask-image: radial-gradient(
    ellipse 76% 92% at 50% 48%,
    #000 48%,
    #000c 68%,
    transparent 100%
  );
  mask-image: radial-gradient(ellipse 76% 92% at 50% 48%, #000 48%, #000c 68%, transparent 100%);
  transition:
    transform 1.2s var(--ease-cinematic),
    filter 1.2s var(--ease-cinematic);
}
.profile-saioa img {
  object-position: center 43%;
}
.profile-hector img {
  object-position: center 38%;
  filter: saturate(0.55) sepia(0.08) contrast(1.04) brightness(0.68);
}
.profile-copy {
  position: relative;
  z-index: 1;
  margin-top: -3.8rem;
}
.profile-copy h2 {
  display: flex;
  gap: 0.2em;
  align-items: end;
  margin: 0 0 1.2rem;
  color: #f7f0e8;
  font: 400 clamp(2.6rem, 4.2vw, 4.5rem) / 0.78 var(--font-display);
  letter-spacing: -0.035em;
  text-transform: uppercase;
}
.profile-hector .profile-copy,
.profile-hector .profile-copy h2 {
  text-align: right;
}
.profile-hector .profile-copy h2 {
  justify-content: flex-end;
}
.profile-copy h2::after {
  width: 4rem;
  height: 1px;
  margin-bottom: 0.35rem;
  background: #a77c55;
  content: '';
}
.profile-hector .profile-copy h2::after {
  order: -1;
}
.profile-role {
  margin: 0 0 1.5rem !important;
  color: #d7c4af !important;
  font-size: 0.62rem !important;
  letter-spacing: 0.21em;
  line-height: 1.8 !important;
  text-transform: uppercase;
}
.profile-copy > p:not(.profile-role) {
  max-width: 30rem;
  margin: 0;
  color: #bdb4aa;
  font-size: clamp(0.76rem, 0.9vw, 0.88rem);
  line-height: 1.75;
}
.profile-hector .profile-copy > p:not(.profile-role) {
  margin-left: auto;
}
.profile-copy blockquote {
  max-width: 28rem;
  margin: 1.6rem 0 0;
  color: #e4d5c5;
  font: italic 400 clamp(1.15rem, 1.7vw, 1.5rem) / 1.2 var(--font-display);
}
.profile-hector blockquote {
  margin-left: auto;
}
.about-manifesto {
  grid-area: manifesto;
  padding-top: clamp(1rem, 3vw, 3.5rem);
  text-align: center;
}
.manifesto-overline {
  margin: 0 0 1.4rem;
  color: #b89575;
  font-size: 0.58rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
.about-manifesto h1 {
  margin: 0;
  color: #f4eee7;
  font: 400 clamp(2.8rem, 4.2vw, 4.5rem) / 0.88 var(--font-display);
  letter-spacing: -0.04em;
  text-transform: uppercase;
}
.about-manifesto h1 em {
  color: #c6a17e;
  font-weight: 400;
  text-transform: none;
}
.manifesto-lead {
  max-width: 25rem;
  margin: 1.7rem auto 0;
  color: #c6beb6;
  font-size: clamp(0.76rem, 0.9vw, 0.9rem);
  line-height: 1.8;
}
.manifesto-line {
  display: block;
  width: 1px;
  height: 5rem;
  margin: 2.2rem auto;
  background: linear-gradient(#a77c55, #a77c5500);
}
.about-manifesto ul {
  margin: 0;
  padding: 0;
  color: #d7c4af;
  font-size: 0.62rem;
  letter-spacing: 0.3em;
  line-height: 2;
  list-style: none;
  text-transform: uppercase;
}
.about-signature {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 3rem;
  align-items: center;
  margin-top: clamp(4.5rem, 8vw, 8rem);
  padding-top: 2.2rem;
  border-top: 1px solid #d9cbbb30;
}
.about-signature > p {
  margin: 0;
  color: #c7b39f;
  font-size: 0.58rem;
  letter-spacing: 0.27em;
  line-height: 1.8;
  text-transform: uppercase;
}
.about-signature > p:last-child {
  text-align: right;
}
.signature-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.signature-brand strong {
  margin-top: 0.85rem;
  color: #e9ded1;
  font: 400 1.7rem/1 var(--font-display);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.signature-brand small {
  margin-top: 0.55rem;
  color: #9f8d7c;
  font-size: 0.45rem;
  letter-spacing: 0.27em;
  text-transform: uppercase;
}
.signature-eye {
  position: relative;
  display: block;
  width: 6rem;
  height: 3.2rem;
}
.signature-eye::before,
.signature-eye::after {
  position: absolute;
  left: 0.25rem;
  width: 5.5rem;
  height: 1.8rem;
  content: '';
}
.signature-eye::before {
  top: 0;
  border-top: 1px solid #b89575;
  border-radius: 50% 50% 0 0;
}
.signature-eye::after {
  bottom: 0;
  border-bottom: 1px solid #b89575;
  border-radius: 0 0 50% 50%;
}
.signature-eye i {
  position: absolute;
  inset: 0.65rem 2rem;
  border: 1px solid #d7c4af;
  border-radius: 50%;
  box-shadow:
    0 0 0 3px #171513,
    0 0 0 4px #a77c55;
}
@media (hover: hover) and (pointer: fine) {
  .profile:hover img {
    filter: saturate(0.88) contrast(1.03) brightness(0.9);
    transform: scale(1.025);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .about-kicker,
  .about-manifesto,
  .profile {
    animation: about-rise 0.9s var(--ease-cinematic) both;
  }
  .about-manifesto {
    animation-delay: 120ms;
  }
  .profile-hector {
    animation-delay: 220ms;
  }
}
@keyframes about-rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@media (max-width: 980px) {
  .about-composition {
    grid-template-areas: 'manifesto manifesto' 'saioa hector';
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .about-manifesto {
    width: min(100%, 38rem);
    margin: 0 auto 2rem;
    padding-top: 0;
  }
  .manifesto-line {
    height: 3.5rem;
  }
}
@media (max-width: 680px) {
  .about-page {
    padding-top: 7.5rem;
  }
  .about-kicker {
    grid-template-columns: auto 1fr;
    margin-bottom: 3rem;
  }
  .about-kicker p:last-child {
    display: none;
  }
  .about-composition {
    grid-template-areas: 'manifesto' 'saioa' 'hector';
    grid-template-columns: minmax(0, 1fr);
    gap: 4.5rem;
  }
  .about-manifesto {
    margin-bottom: 0;
  }
  .about-manifesto h1 {
    font-size: clamp(3rem, 14vw, 4.6rem);
  }
  .profile-portrait {
    aspect-ratio: 0.82;
  }
  .profile-copy {
    margin-top: -2.5rem;
  }
  .profile-copy h2 {
    display: block;
    font-size: clamp(3rem, 15vw, 4.8rem);
    line-height: 0.78;
  }
  .profile-copy h2::after {
    display: block;
    margin: 1.2rem 0 0;
  }
  .profile-hector .profile-copy h2::after {
    margin-left: auto;
  }
  .profile-copy > p:not(.profile-role) {
    font-size: 0.85rem;
  }
  .about-signature {
    grid-template-columns: 1fr 1fr;
  }
  .signature-brand {
    grid-column: 1 / -1;
    grid-row: 1;
    margin-bottom: 1rem;
  }
}
</style>
