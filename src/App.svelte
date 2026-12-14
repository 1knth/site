<script>
  import Links from './Links.svelte'
  import Projects from './Projects.svelte'
  import { projectsBySlug } from './projects.js'

  let route = $state(location.hash)
  const projectSlug = $derived(route.startsWith('#/projects/') ? route.slice('#/projects/'.length) : null)
  const projectsOpen = $derived(route.startsWith('#/projects'))
  const project = $derived(projectSlug ? (projectsBySlug[projectSlug] ?? null) : null)
  let landing = $state()
  let drop = $state()
  let camera = $state({ x: 0, y: 0 })
  let frame = $state(null)

  function offset(element) {
    let x = 0
    let y = 0
    for (let node = element; node; node = node.offsetParent) {
      x += node.offsetLeft
      y += node.offsetTop
    }
    return { x, y }
  }

  $effect(() => {
    if (!drop) return
    const open = project
    const place = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const tree = offset(drop)
      const origin = offset(landing)
      const room = innerHeight - drop.offsetHeight
      const y = tree.y - scrollY + (room > 4 * rem ? -room / 2 : -2 * rem)
      if (!open) {
        camera = { x: 0, y }
        return
      }
      const wide = innerWidth > 760
      const side = wide ? innerWidth * 0.06 : innerWidth * 0.05
      const edge = wide ? innerHeight * 0.06 : innerHeight * 0.04
      const copy = drop.closest('.copy')
      const photo = landing.querySelector('.photo')
      const photoRight = offset(photo).x + photo.offsetWidth
      const beside = photoRight <= offset(copy).x
      const pageLeft = offset(copy).x + copy.offsetWidth + (beside ? 3 : 4) * rem
      const minWidth = Math.min((beside ? 24 : 40) * rem, innerWidth - 2 * side)
      const peek = beside ? photoRight - innerWidth * 0.06 : tree.x - 2 * rem
      const x = wide ? Math.max(Math.min(peek, tree.x - 2 * rem), pageLeft + minWidth + side - innerWidth) : pageLeft - side
      camera = { x, y }
      frame = {
        left: pageLeft - origin.x,
        top: scrollY + y + edge - origin.y,
        width: innerWidth - side - (pageLeft - x),
        height: innerHeight - 2 * edge,
      }
    }
    place()
    addEventListener('resize', place)
    return () => removeEventListener('resize', place)
  })

  function go(hash) {
    if (hash === route) return
    history.pushState(null, '', hash || location.pathname + location.search)
    route = hash
  }

  function onkeydown(event) {
    if (event.key !== 'Escape' || !projectsOpen) return
    go(projectSlug ? '#/projects' : '')
  }

  $effect(() => {
    if (!projectsOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  })

  $effect(() => {
    const sync = () => (route = location.hash)
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  })

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Kenneth Yang',
    url: 'https://knthyang.xyz',
    image: 'https://knthyang.xyz/me.jpeg',
    sameAs: [
      'https://github.com/1knth',
      'https://open.spotify.com/user/31q3fbmkgoh52x3k7ku2tvrrmqwq'
    ]
  }
</script>

<svelte:head>
  <title>knthyang.xyz</title>
  <meta name="description" content="projects, about me" />
  <meta property="og:title" content="Kenneth" />
  <meta property="og:description" content="Kenneth Yang — personal website, projects, music, and links." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://knthyang.xyz" />
  <meta property="og:image" content="https://knthyang.xyz/me.jpeg" />
  {@html `<script type="application/ld+json">${JSON.stringify(personJsonLd)}</script>`}
</svelte:head>

<svelte:window {onkeydown} />

<main
  class="landing"
  class:canvas={projectsOpen}
  bind:this={landing}
  style:transform={projectsOpen ? `translate(${-camera.x}px, ${-camera.y}px)` : null}
>
  <h1 class="sr-only">Kenneth Yang</h1>
  <div class="split">
    <img class="photo" src="/me.jpeg" alt="kenneth looking out over the toronto skyline at night" />
    <div class="copy">
      <article>
        <p>
          hi, i'm kenneth. i'm best reached via
          <a href="mailto:knthyang@gmail.com">email</a> or
          <a href="https://github.com/1knth" target="_blank" rel="noopener">github</a>.
        </p>
        <p>
          most of what i build starts as a small annoyance. my notes couldn't tell me what i'd
          <em>actually</em> forgotten, so i'm building
          <a href="https://usestorm.dev" target="_blank" rel="noopener">storm</a>, an ai-assisted notes app.
          raycast wanted a subscription, so i wrote my own
          <a href="https://github.com/1knth/macos-launcher" target="_blank" rel="noopener">launcher</a>.
          macos wouldn't tile windows the way i wanted, so now there's
          <a href="https://github.com/1knth/ring-wm" target="_blank" rel="noopener">ring</a>.
        </p>
        <p>it's how i look at most problems, not just software:</p>
        <figure class="quote">
          <blockquote>
            <p>
              “it
              <strong>
                doesn't have to be
                <svg class="scribble" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 4 C 50 1.5, 120 6, 197 3" />
                  <path d="M12 9.5 C 70 6.5, 140 10, 188 7.5" />
                </svg>
              </strong>
              like this.”
            </p>
          </blockquote>
          <figcaption>
            — <cite>mitchell hashimoto</cite>, co-founder of
            <a href="https://mitchellh.com/writing/superlogical" target="_blank" rel="noopener">superlogical</a>,
            creator of
            <a href="https://ghostty.org" target="_blank" rel="noopener">libghostty</a>
          </figcaption>
        </figure>
        <p>
          i care, probably too much, about software feeling <em>instant</em> and the spacing being right.
          i'll happily spend a night making something a hundred times faster that was already fast enough.
        </p>
        <p>
          the first real thing i made was a
          <a href="https://github.com/1knth/five-nights-at-chows" target="_blank" rel="noopener">horror game</a>
          for my grade 11 final project, in java swing. i haven't really stopped since.
        </p>
        <p>
          there's usually music on. here's what i'm
          <a href="https://open.spotify.com/user/31q3fbmkgoh52x3k7ku2tvrrmqwq" target="_blank" rel="noopener">listening to</a>.
        </p>
      </article>
      <Links expanded={projectsOpen} slug={projectSlug} {go} bind:drop />
    </div>
  </div>
  <Projects {project} {frame} {go} />
</main>
