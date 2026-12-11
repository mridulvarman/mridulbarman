<template>
  <main id="top" class="about-page">
    <section class="about-section">
      <div class="about-container">
        <div class="about-image">
          <img src="/images/about-portrait.svg" alt="Mridul Barman" />
        </div>
        <div class="about-content">
          <h1 class="about-headline">Code, Cameras & Poems.</h1>
          <div class="about-letter">
            <p>I’m Mridul. I study Computer Science at the University of North Bengal, while somewhere between code, cameras, timelines, and notebooks, I’m slowly figuring out what I really want to make.</p>
            <p>I’m a developer and visual editor, but outside the screen full of code, you’ll probably find me buried in an editing timeline, trying to make a shot feel just right. I love films, and I love the process behind them: the framing, the rhythm, the sound, the silence, and all those tiny choices that can turn a scene into a memory.</p>
            <p>I make videos. I experiment with filmmaking. I mess around with ideas that sometimes work beautifully and sometimes absolutely do not.</p>
            <p>And then there are poems. I write them when ordinary sentences feel too small. A thought, a person, a place, a late night, a feeling that refuses to leave; sometimes that’s enough to fill a page.</p>
            <p>I suppose I’m interested in stories, regardless of the medium.</p>
            <p class="poetic-stanza">
              A piece of code can solve a problem.<br>
              A film can hold a moment.<br>
              A poem can hold a feeling.
            </p>
            <p>I like all three. There’s still a lot I want to learn, and probably even more I want to make. I don’t have everything figured out, and honestly, I’m not sure I want to.</p>
            <p>Maybe someday there’ll be a book with my name on it. But that’s a story for another day.</p>
            <p>For now, welcome to my little corner of the internet.</p>
          </div>
          <div class="about-signature">
            <img src="/images/logo.png" alt="Mridul Barman Logo" class="signature-logo" />
            <p>Mridul Barman</p>
          </div>
        </div>
      </div>
    </section>

    <section class="credentials-section">
      <div class="credentials-grid">
        <div class="credential-group">
          <h2 class="credential-heading">EDUCATION</h2>
          <ul class="credential-list">
            <li>
              <strong>Bachelor of Science - BS, Computer Science</strong>
              <span>University of North Bengal (NBU)</span>
            </li>
          </ul>
        </div>
        <div class="credential-group">
          <h2 class="credential-heading">CERTIFICATIONS</h2>
          <ul class="credential-list">
            <li>
              <strong>Adobe Premiere Pro</strong>
              <span>Udemy</span>
              <a href="https://www.udemy.com/certificate/UC-33acc329-e348-45d1-8e5f-aa0ad63c65a4/" target="_blank" rel="noopener noreferrer" class="view-cert-btn">
                View Certificate ↗
              </a>
            </li>
            <li>
              <strong>Adobe After Effects</strong>
              <span>Udemy</span>
              <a href="https://www.udemy.com/certificate/UC-d74235b8-c659-4236-b100-c3fa60be7d06/" target="_blank" rel="noopener noreferrer" class="view-cert-btn">
                View Certificate ↗
              </a>
            </li>
          </ul>
        </div>
        <div class="credential-group">
          <h2 class="credential-heading">LANGUAGES</h2>
          <ul class="credential-list">
            <li>
              <strong>English</strong>
              <span>Full Professional</span>
            </li>
            <li>
              <strong>Hindi</strong>
              <span>Native or Bilingual</span>
            </li>
            <li>
              <strong>Bengali</strong>
              <span>Native or Bilingual</span>
            </li>
            <li>
              <strong>Kamtapuri (Rajbongshi)</strong>
              <span>Native or Bilingual</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
useSeoMeta({ title: 'About | Mridul Barman' })
</script>

<style scoped>
.about-page { width: min(90%, 68rem); margin: auto; padding-block: clamp(7rem, 10vw, 10rem) clamp(4rem, 7vw, 7rem); }
.about-container { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr); align-items: start; gap: clamp(2rem, 6vw, 6rem); }
.about-image img { width: 100%; height: auto; border-radius: .65rem; }
.about-headline { max-width: 14ch; margin-bottom: 1.75rem; font-size: clamp(2.3rem, 4.4vw, 4rem); line-height: 1.02; letter-spacing: -.045em; }
.about-letter { display: grid; gap: 1rem; max-width: 62ch; font-size: clamp(1rem, 1.35vw, 1.14rem); line-height: 1.65; }
.poetic-stanza { margin-block: .6rem; padding-left: 1rem; border-left: 2px solid var(--brand); }
.about-signature { margin-top: 1.75rem; }
.signature-logo { max-width: 8rem; height: auto; }
.credentials-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2rem; margin-top: clamp(3rem, 6vw, 6rem); border-top: 1px solid var(--rule); padding-top: 2rem; }
.credential-heading { font-size: .85rem; letter-spacing: .045em; color: var(--brand-text); }
.credential-list { display: grid; gap: 1rem; list-style: none; margin: 1rem 0 0; padding: 0; }
.credential-list li { display: grid; gap: .25rem; }
.credential-list span, .view-cert-btn { font-size: .94rem; }
.view-cert-btn { width: fit-content; color: var(--brand-text); text-decoration: underline; text-underline-offset: .2em; }
@media (max-width: 700px) {
  .about-container, .credentials-grid { grid-template-columns: 1fr; }
  .about-image img { max-width: 11rem; }
}
</style>
