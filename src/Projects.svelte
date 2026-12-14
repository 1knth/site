<script>
  import { fade } from 'svelte/transition'

  let { project, frame, go } = $props()
</script>

{#if project && frame}
  <article
    class="page"
    aria-label={project.name}
    style:left="{frame.left}px"
    style:top="{frame.top}px"
    style:width="{frame.width}px"
    style:height="{frame.height}px"
    style:--accent={project.folder.accent}
    transition:fade={{ duration: 250 }}
  >
    <nav class="bar">
      <button class="back" onclick={() => go('#/projects')}>← projects</button>
      <button class="close" onclick={() => go('#/projects')} aria-label="close project">esc</button>
    </nav>
    {#key project.slug}
      <div class="content" in:fade={{ duration: 250 }}>
        <header class="hero">
          {#if project.icon}
            <img class="mark" src={project.icon} alt="" />
          {/if}
          <p class="path">~/projects/{project.folder.name}/{project.slug}</p>
          <h2>{project.name}</h2>
          <p class="tagline">{project.tagline}</p>
          <div class="actions">
            {#each project.links as link (link.href)}
              <a class="button" href={link.href} target="_blank" rel="noopener">{link.label}</a>
            {/each}
          </div>
        </header>
        <hr class="rule" />
        <div class="body">
          <section>
            <h3>about</h3>
            <p>{project.about}</p>
            <h3>highlights</h3>
            <ul class="highlights">
              {#each project.highlights as line (line)}
                <li>{line}</li>
              {/each}
            </ul>
          </section>
          <dl class="meta">
            <dt>year</dt>
            <dd>{project.year}</dd>
            <dt>status</dt>
            <dd>{project.status}</dd>
            <dt>stack</dt>
            <dd>{project.stack.join(', ')}</dd>
          </dl>
        </div>
      </div>
    {/key}
  </article>
{/if}

<style>
  .page {
    position: absolute;
    box-sizing: border-box;
    overflow: auto;
    scrollbar-width: none;
    container-type: inline-size;
    mask-image: linear-gradient(
      rgb(0 0 0 / 0), rgb(0 0 0 / 0.1) 0.15rem, rgb(0 0 0 / 0.35) 0.35rem, rgb(0 0 0 / 0.65) 0.6rem, rgb(0 0 0 / 0.9) 0.85rem, #000 1rem,
      #000 calc(100% - 1rem), rgb(0 0 0 / 0.9) calc(100% - 0.85rem), rgb(0 0 0 / 0.65) calc(100% - 0.6rem), rgb(0 0 0 / 0.35) calc(100% - 0.35rem), rgb(0 0 0 / 0.1) calc(100% - 0.15rem), rgb(0 0 0 / 0)
    );
  }

  .content {
    padding: 0 0 4rem;
  }

  .bar {
    display: flex;
    justify-content: flex-end;
    padding: 1.25rem 0;
    font-family: var(--mono-font);
    font-size: 0.85rem;
  }

  button {
    font: inherit;
    color: var(--darkgray);
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
  }

  button:hover,
  button:focus-visible {
    color: var(--dark);
  }

  .back {
    display: none;
    margin-right: auto;
  }

  .hero {
    padding-bottom: 2.5rem;
    max-width: 46rem;
  }

  .rule {
    margin: 0;
    max-width: 46rem;
    border: 0;
    border-top: 1px solid var(--lightgray);
  }

  .mark {
    display: block;
    width: 4.5rem;
    height: 4.5rem;
    border-radius: 1rem;
    margin-bottom: 1.75rem;
  }

  .path {
    margin: 0 0 0.4rem;
    font-family: var(--mono-font);
    font-size: 0.85rem;
    color: var(--darkgray);
  }

  h2 {
    margin: 0;
    font-size: clamp(2.4rem, 5vw, 4rem);
    font-weight: 500;
    line-height: 1.05;
    letter-spacing: -0.02em;
  }

  .tagline {
    margin: 0.75rem 0 1.5rem;
    font-size: 1.25rem;
    color: var(--darkgray);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .button {
    padding: 0.45rem 0.9rem;
    border: 1px solid var(--gray);
    border-radius: 999px;
    text-decoration: none;
    color: var(--dark);
  }

  .button:hover {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 12%, transparent);
  }

  .body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 13rem;
    gap: 3rem;
    padding-top: 2.5rem;
    max-width: 46rem;
  }

  h3 {
    margin: 0 0 0.5rem;
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--darkgray);
  }

  .body p {
    margin: 0 0 2rem;
    font-size: 1.1rem;
    line-height: 1.6;
  }

  .highlights {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .highlights li {
    position: relative;
    padding: 0.55rem 0 0.55rem 1.4rem;
    border-top: 1px solid var(--lightgray);
  }

  .highlights li::before {
    content: '';
    position: absolute;
    left: 0.2rem;
    top: 1.15rem;
    width: 0.45rem;
    height: 0.45rem;
    border-radius: 50%;
    background: var(--accent);
  }

  .meta {
    margin: 0;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.6rem 1rem;
    align-content: start;
    font-size: 0.95rem;
  }

  .meta dt {
    color: var(--darkgray);
  }

  .meta dd {
    margin: 0;
  }

  @container (max-width: 36rem) {
    .body {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
  }

  @media (max-width: 1000px) {
    .back {
      display: inline-block;
    }

    .close {
      display: none;
    }

    .content {
      padding-bottom: 3rem;
    }
  }
</style>
