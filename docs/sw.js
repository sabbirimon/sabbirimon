// A fresh version is stamped by the daily deployment workflow.
const VERSION = 'imon-world-art-v35';
const SCOPE = self.registration.scope;
const CACHE = VERSION + ':' + SCOPE;
const FILES = ['academy.css','art/academy.svg','scene-gallery.css','scene-gallery.js','art/scene-atlas.webp','art/basalt-lighthouse.webp','art/bamboo-tram.webp','art/orbital-garden.webp','art/desert-observatory.webp','art/destination-signs.png','art/course-valley.webp','course-world.css','data/ai-news.json','handheld.css','handheld.js','gridworks/panels.css','gridworks/console.css','lab-form-engineering.js','learning-modules.js','topic-check.js','./','index.html','style.css','studio.css','lesson-controls.js','arcade/','arcade/index.html','arcade/games.css','arcade/games.js','arcade/play.js','meshlit/','hyperl/','project-downloads.css','player-card.css','player-card.js','app.js','world.js','art/neon-coast.webp','art/waterfall-valley.webp','art/twilight-lake.webp','art/neon-forest.webp','weather.js','hail.js','weather-icons.js','experience.js','experience.css','sound-mixer.js','sound-mixer.css','local-context.js','ambient.js','home.css','study-nav.css','catalog-filter.js','arcade/puzzles/index.html','arcade/puzzles/puzzles.css','arcade/puzzles/puzzles.js','guide/index.html','guide/book.css','guide/panel-1.webp','guide/panel-2.webp','guide/panel-3.webp','watch/index.html','watch/player.css','watch/player.js','watch/video.js','art/coastal-boardwalk.webp','art/jungle-camp.webp','exams/index.html','art/exam-room.gif','art/exam-room.png','picture-motion.js','exams/exam.css','exams/cases.js','exams/cases-extra.js','exams/exam.js','field-audio.js','audio.js','arcade.js','arcade-sprites.js','arcade.css','ludo.js','ludo.css','puzzle.js','puzzle.css','slots.js','slots.css','racer.js','racer.css','quiz.js','quiz.css','news.js','news.css','orbs.js','orbs.css','art/orbs.svg','github-stats.js','github-stats.css','data/github-stats.json','world-map.js','world-map-ui.js','world-map.css','command-palette.js','command-palette-ui.js','command-palette.css','site-header.css','site-nav.js','achievements.js','achievements-ui.js','achievements.css','art/world-countries.json','auth.js','auth.css','auth-callback.html','login.html','privacy.html','privacy.css','credits.html','credits.css','credits-data.js','data/credits.json','sitemap.xml','pixel-art.js','pixel-art.css','nes.css','lab.js','lab.css','lab-output.js','lab-quiz.js','lab-quiz-ui.js','lab.html','lab-curriculum.js','lab-notes.js','lab-layout.css','lab-chapters.js','lab-chapters-js.js','lab-environment.js','lab-feedback.js','lab-reward.js','lab-progress.js','lab-lookup.js','lab-preferred.js','ai-lab.js','ai-lab-ui.js','ai-lab.css','ai-lab.html','ai-lab.webmanifest','ai-lab-chapters.js','ai-api.js','ai-sql.js','data/ai-course.json','circuits.js','circuits-ui.js','circuits-chapters.js','circuits.css','circuits.html','data/circuits-course.json','logo.js','pixel-type.js','pixel-display.js','pixel-display.css','wordmark.css','data/lab-curriculum.json','data/lab-course-w3.json','data/news.json','data/science.json','data/quiz.json','data/quiz-bank.json','gridworks/','gridworks/index.html','gridworks/engine.js','gridworks/view.js','gridworks/story.js','gridworks/globe.js','gridworks/globe-renderer.js','gridworks/globe.css','gridworks/style.css','tools/','tools/index.html','tools/style.css','tools/tools.js','site-services.js','site-choices.js','site-public.js','site-public.css','quests.js','quests.css','quests.html','sitemap.html','fonts/silkscreen-regular.ttf','courses.html','progress.html','leaderboard.html','systems.html','systems.css','systems-scene.js','art/tower-grid.gif','art/tower-grid.png','art/lab-systems.webp','systems-ui.js','systems-models.js','mastery.js','learning-results.js','data/exercism-license.txt','data/mdn-license.txt','course-quiz.js','learning-art.js','tools/library.js','art/learning-meadow.webp','art/lab-code.webp','art/lab-ai.webp','art/lab-circuits.webp','data/course-index.json','llms.txt','.well-known/agents.json','icon.svg','manifest.webmanifest','fonts/press-start-2p.ttf','fonts/mulish-regular.ttf','fonts/mulish-extra-bold.ttf','networking.html','support.html','networking-chapters.js','support-chapters.js','course-access.js','course-access.css','course-gate.js','course-modules.js','ghostty.css','ghostty-ui.js','ghostty-logo.js','ghostty-animation.js','track-lab.js','track-lab.html','data/lab-track-networking.json','data/lab-track-support.json','art/lab-networking.webp','art/lab-support.webp','sql.html','typescript.html','node.html','react.html','django.html','devops.html','python.html','mobile.html','php.html','java.html','c.html','frontend.html','tooling.html','linux.html','linux-chapters.js','data/lab-track-sql.json','data/lab-track-typescript.json','data/lab-track-node.json','data/lab-track-react.json','data/lab-track-django.json','data/lab-track-devops.json','data/lab-track-python.json','data/lab-track-mobile.json','data/lab-track-php.json','data/lab-track-java.json','data/lab-track-frontend.json','data/lab-track-tooling.json','data/lab-track-linux.json','sql-chapters.js','typescript-chapters.js','node-chapters.js','react-chapters.js','django-chapters.js','devops-chapters.js','python-chapters.js','mobile-chapters.js','php-chapters.js','java-chapters.js','c-chapters.js','frontend-chapters.js','tooling-chapters.js','course-charts.js','course-charts.css','course-charts-data.js','systems-chapters.js','systems-chapters-ui.js','data/lab-track-systems-c.json','progress-store.js','learning-export.js','networking-blueprint.js','aws-sim.html','aws-sim.css','aws-sim.js','lab-tracks.js','lab-checker.js','library.html','library.js','sounds/','sounds/index.html','sounds/listen.js','sounds/sounds.css','sounds/crickets.mp3','sounds/fire.mp3','sounds/forest.mp3','sounds/owl.mp3','sounds/rain.mp3','sounds/thunder.mp3','meshlit/index.html','hyperl/index.html','search.html','search.js','course-search.js','course-search.css','data/search-index.json','cloudflare.html','cloudflare-chapters.js','data/lab-track-cloudflare.json','art/lab-sql.webp','art/lab-typescript.webp','art/lab-node.webp','art/lab-react.webp','art/lab-django.webp','art/lab-devops.webp','art/lab-python.webp','art/lab-mobile.webp','art/lab-php.webp','art/lab-java.webp','art/lab-systems-c.webp','art/lab-frontend.webp','art/lab-tooling.webp','art/lab-linux.webp','art/lab-cloudflare.webp','edge-api.js','course-video.js','course-video.css','data-engineering.html','data-engineering-chapters.js','data/lab-track-data-engineering.json','cloud.html','cloud-chapters.js','data/lab-track-cloud.json','kubernetes.html','kubernetes-chapters.js','data/lab-track-kubernetes.json','security.html','security-chapters.js','data/lab-track-security.json','art/lab-data-engineering.webp','art/lab-cloud.webp','art/lab-kubernetes.webp','art/lab-security.webp','service-worker.js','build-version.js','syllabus.html','language-syllabi.html','language-syllabi.css','syllabus.css','syllabus-ui.js','syllabus-data.js','data/syllabus.json','ml-engineering.html','llm-engineering.html','ml-chapters.js','llm-chapters.js','art/lab-ml-engineering.webp','art/lab-llm-engineering.webp','data/lab-track-ml-engineering.json','data/lab-track-llm-engineering.json','ai-engineering.html','data/kubernetes-license.txt','data/openssf-license.txt','ticket-rush/','ticket-rush/index.html','ticket-rush/ticket-rush.css','ticket-rush/ticket-rush.js','ticket-rush/alert.js','ticket-rush/days-incidents.js','ticket-rush/days-ransom.js','ticket-rush/days-bec.js','ticket-rush/days-identity.js','ticket-rush/days-supply.js','ticket-rush/days-ai.js','ticket-rush/guide.html','ticket-rush/audio/intro.mp3','ticket-rush/audio/office.mp3','ticket-rush/audio/tense.mp3','ticket-rush/audio/title.mp3','ticket-rush/img/apple-touch-icon.png','ticket-rush/img/directory.jpg','ticket-rush/img/favicon.png','ticket-rush/img/fixflow.jpg','ticket-rush/img/phone-pc.jpg','ticket-rush/img/phone.jpg','ticket-rush/img/tablet.jpg','ticket-rush/img/teach.jpg','ticket-rush/img/troubleshoot.jpg','ticket-rush/img/workbench.jpg'];
// The precache is built one file at a time. `cache.addAll` is all or
// nothing: a single name that is not on the server rejects the whole
// promise, and the install fails, and the site loses its offline copy
// entirely. One missing file must not take the other two hundred with
// it, so each file is added on its own and a failure is counted and
// reported rather than thrown.
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    let added = 0;
    const failed = [];
    await Promise.all(FILES.map(async file => {
      const url = new URL(file, SCOPE).href;
      try {
        // The fetch asks the network to reload rather than answer from
        // the browser's own cache. A server that keeps a file for ten
        // minutes would otherwise fill the new cache with the copy the
        // reader already had, and the version bump would change
        // nothing.
        const response = await fetch(new Request(url, { cache: 'reload' }));
        if (!response.ok) throw new Error('status ' + response.status);
        await cache.put(url, response);
        added += 1;
      } catch {
        failed.push(file);
      }
    }));
    if (failed.length) console.warn('[sw] precached ' + added + ' of ' + FILES.length + ' files; unavailable: ' + failed.join(', '));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const legacy = keys.some(key => key.startsWith('workbox-precache-') && key.endsWith(SCOPE));
    await Promise.all(keys.filter(key => key !== CACHE && (((key.startsWith('sabbir-world-') || key.startsWith('imon-world-')) && key.endsWith(':' + SCOPE)) || (key.startsWith('workbox-precache-') && key.endsWith(SCOPE)))).map(key => caches.delete(key)));
    await self.clients.claim();
    // The old bundled application cannot receive our update message; refresh only its scope once.
    if (legacy) for (const client of await self.clients.matchAll({type:'window'})) if (client.url.startsWith(SCOPE)) await client.navigate(client.url).catch(() => {});
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.href.startsWith(SCOPE) || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.includes('/admin/')) return;
  if(url.pathname.endsWith('/auth-callback.html') && url.search) return;
  event.respondWith((async () => {
    let response;
    try {
      // The network is asked for a fresh copy of the file. A server
      // that keeps a module for ten minutes would otherwise hand back
      // the copy the reader already has, and a deploy would not be
      // seen until the clock ran out.
      const request = event.request.mode === 'navigate'
        ? event.request
        : new Request(event.request.url, {
            headers: event.request.headers,
            credentials: event.request.credentials,
            redirect: event.request.redirect,
            cache: 'reload'
          });
      response = await fetch(request);
      if (response.status === 200 && (FILES.some(file => new URL(file,SCOPE).pathname === url.pathname) || event.request.mode === 'navigate')) await (await caches.open(CACHE)).put(event.request,response.clone());
      return response;
    } catch {
      if (response) return response;
      const cache = await caches.open(CACHE);
      const hit = await cache.match(event.request,{ignoreSearch:true});
      if (hit) return hit;
      if (event.request.mode === 'navigate') {
        if (url.pathname.endsWith('/')) {
          const index = await cache.match(new URL('index.html',url).href);
          if (index) return index;
        }
        return new Response('This page is unavailable offline. Reconnect and reload, or go back to the previous page.', {
          status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}
        });
      }
      return Response.error();
    }
  })());
});
