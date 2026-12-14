<script>
  import { fly } from 'svelte/transition'
  import { folders } from './projects.js'
  import { collapsed } from './tree.svelte.js'

  let { slug = null, go } = $props()
</script>

<ul class="tree">
  {#each folders as folder (folder.name)}
    <li style="--accent: {folder.accent}">
      <button
        class="dir"
        onclick={() => (collapsed[folder.name] = !collapsed[folder.name])}
        aria-expanded={!collapsed[folder.name]}
      >
        <span class="glyph">{collapsed[folder.name] ? '▸' : '▾'}</span>{folder.name}/
      </button>
      {#if !collapsed[folder.name]}
        <ul transition:fly={{ y: -4, duration: 160 }}>
          {#each folder.projects as item (item.slug)}
            <li>
              <button class="file" class:active={item.slug === slug} onclick={() => go(`#/projects/${item.slug}`)}>
                {item.name}
              </button>
            </li>
          {/each}
        </ul>
      {/if}
    </li>
  {/each}
</ul>

<style>
  .tree,
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .tree {
    font-family: var(--mono-font);
    font-size: 0.95rem;
    line-height: 2.1;
    white-space: nowrap;
  }

  li {
    position: relative;
    padding-left: 1.6em;
  }

  li::before {
    content: '';
    position: absolute;
    left: 0.45em;
    top: 0;
    width: 0.9em;
    height: 1.05em;
    border-left: 1px solid var(--gray);
    border-bottom: 1px solid var(--gray);
  }

  li:not(:last-child)::after {
    content: '';
    position: absolute;
    left: 0.45em;
    top: 1.05em;
    bottom: 0;
    border-left: 1px solid var(--gray);
  }

  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
  }

  .dir {
    color: var(--dark);
  }

  .glyph {
    display: inline-block;
    width: 1em;
    color: var(--accent);
  }

  .file {
    color: var(--darkgray);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.2em;
  }

  .file:hover,
  .file:focus-visible,
  .file.active {
    color: var(--dark);
  }

  .file.active {
    text-decoration-color: var(--accent);
    text-decoration-thickness: 2px;
  }
</style>
