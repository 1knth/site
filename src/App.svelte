<script>
  import Links from './Links.svelte'
  import Projects from './Projects.svelte'
  import { projectsBySlug } from './projects.js'

  let route = $state(location.hash)
  const projectSlug = $derived(route.startsWith('#/projects/') ? route.slice('#/projects/'.length) : null)
  const projectsOpen = $derived(route.startsWith('#/projects'))
  const project = $derived(projectsBySlug[projectSlug])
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
    const place = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const tree = offset(drop)
      const origin = offset(landing)
      const room = innerHeight - drop.offsetHeight
      const centered = tree.y - scrollY + (room > 4 * rem ? -room / 2 : -2 * rem)
      if (!project) {
        camera = { x: 0, y: centered }
        return
      }
      const copy = drop.closest('.copy')
      const photo = landing.querySelector('.photo')
      const photoRight = offset(photo).x + photo.offsetWidth
      const copyLeft = offset(copy).x
      if (photoRight > copyLeft) {
        const peek = innerHeight * 0.16
        const pageTop = tree.y + drop.offsetHeight + 2 * rem
        camera = { x: 0, y: pageTop - scrollY - peek }
        frame = {
          left: copyLeft - origin.x,
          top: pageTop - origin.y,
          width: copy.offsetWidth,
          height: innerHeight - peek - rem,
        }
        return
      }
      const side = innerWidth * 0.06
      const edge = innerHeight * 0.06
      const pageLeft = copyLeft + copy.offsetWidth + 3 * rem
      const x = Math.max(photoRight - side, pageLeft + 24 * rem + side - innerWidth)
      camera = { x, y: centered }
      frame = {
        left: pageLeft - origin.x,
        top: scrollY + centered + edge - origin.y,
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

  function back() {
    go(projectSlug ? '#/projects' : '')
  }

  function onkeydown(event) {
    if (event.key === 'Escape' && projectsOpen) back()
  }

  function onclick(event) {
    if (projectsOpen && !event.target.closest('a, .page, .links')) back()
  }

  $effect(() => {
    if (!projectsOpen) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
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
</script>

<svelte:window {onkeydown} {onclick} />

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
