<script>
  import Tree from './Tree.svelte'
  import { fade } from 'svelte/transition'
  import { grow } from './tree.svelte.js'

  let { expanded, slug, go, drop = $bindable() } = $props()

  function toggle(event) {
    event.preventDefault()
    go(expanded ? '' : '#/projects')
  }
</script>

<nav class="links" aria-label="more">
  <a href="#/projects" aria-expanded={expanded} onclick={toggle}>projects</a>
  {#if expanded}
    <div class="drop" bind:this={drop} in:grow out:fade={{ duration: 250 }}>
      <Tree {slug} {go} />
    </div>
  {/if}
</nav>

<style>
  .links {
    position: relative;
    margin-top: 1.5rem;
  }

  .drop {
    position: absolute;
    top: 100%;
    left: 0.05rem;
    padding-top: 0.2rem;
  }
</style>
