/**
 * The videos in the study material.
 *
 * A chapter can carry a video. The video is an official recording that
 * shows the thing the chapter is about — a diagram drawn on a whiteboard,
 * a console session, a debugger stepping through code — so the reader
 * watches a demonstration rather than reading about one.
 *
 * Nothing is fetched from the provider until the reader asks for it. The
 * figure starts as a poster drawn with the site's own colours, and the
 * embedded player is only created when the poster is pressed. A chapter
 * can therefore carry a video without costing the reader a request to
 * YouTube, and a reader who never presses the poster never talks to the
 * provider at all.
 *
 * The link is read with the same parser the video room uses, so a link
 * that the room would refuse is refused here too. Only YouTube and
 * Bilibili are accepted, and the embed always comes from the
 * privacy-friendly host.
 */

import { parseVideo } from './watch/video.js';

export { parseVideo };

/**
 * The shape of a video in the material.
 *
 * A video needs a link and a title. The caption is optional but is what
 * tells the reader what they are about to watch, so it is worth writing.
 * The author may also name the channel, so the reader knows whose
 * recording it is before pressing play.
 *
 * @typedef {object} CourseVideo
 * @property {string} url the link to the video
 * @property {string} title what the video shows
 * @property {string} [caption] why the reader should watch it
 * @property {string} [author] who made the video
 * @property {number} [start] the second to begin at
 */

/**
 * The image of a poster, drawn with the site's own colours.
 *
 * A poster made of letters and a play triangle needs no image request
 * and no third-party host, so it costs the reader nothing and leaks
 * nothing about what they are about to watch.
 */
function posterFigure(video) {
  const poster = document.createElement('div');
  poster.className = 'course-video-poster';

  const play = document.createElement('span');
  play.className = 'course-video-play';
  play.setAttribute('aria-hidden', 'true');
  play.textContent = '▶';

  const text = document.createElement('span');
  text.className = 'course-video-poster-text';

  const name = document.createElement('strong');
  name.textContent = video.title;
  text.append(name);

  if (video.author) {
    const author = document.createElement('span');
    author.className = 'course-video-author';
    author.textContent = video.author;
    text.append(author);
  }

  poster.append(play, text);
  return poster;
}

/**
 * Draw a video.
 *
 * The figure is a heading, the poster, the player once it is asked for,
 * and a caption. The heading and the caption are real text, so they are
 * read out and they are found by a search.
 *
 * @param {CourseVideo} video the video to draw
 * @param {HTMLElement} [mount] where to put it; a new figure is made if it is missing
 * @returns {HTMLElement|null} the figure, or null when the link is not usable
 */
export function renderVideo(video, mount) {
  if (!video || typeof video !== 'object') return null;
  const link = String(video.url || '').trim();
  if (!link) return null;

  const parsed = parseVideo(link);
  if (!parsed) return null;

  const figure = document.createElement('figure');
  figure.className = 'course-video';

  const title = document.createElement('figcaption');
  title.className = 'course-video-title';
  title.textContent = video.title || `${parsed.provider} video`;
  figure.append(title);

  // The player is only made when the poster is pressed. Until then the
  // figure carries a button and nothing else, so no request leaves the
  // browser.
  const stage = document.createElement('div');
  stage.className = 'course-video-stage';
  figure.append(stage);

  const caption = document.createElement('p');
  caption.className = 'course-video-caption';
  caption.textContent = video.caption || '';
  if (video.caption) figure.append(caption);

  const source = document.createElement('a');
  source.className = 'course-video-source';
  source.href = parsed.original;
  source.target = '_blank';
  source.rel = 'noopener';
  source.textContent = `Watch on ${parsed.provider} ↗`;
  figure.append(source);

  let playing = false;

  function play() {
    if (playing) return;
    playing = true;

    const frame = document.createElement('iframe');
    frame.className = 'course-video-frame';
    frame.title = video.title || `${parsed.provider} video player`;
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.loading = 'lazy';
    frame.src = parsed.embed;

    stage.replaceChildren(frame);
    figure.className = 'course-video course-video-playing';
  }

  const poster = document.createElement('button');
  poster.type = 'button';
  poster.className = 'course-video-button';
  poster.append(posterFigure(video));
  const label = document.createElement('span');
  label.className = 'course-video-button-label';
  label.textContent = `Play the video (${parsed.provider})`;
  poster.append(label);

  poster.addEventListener('click', play);
  stage.append(poster);

  if (mount) {
    mount.appendChild(figure);
    return figure;
  }
  return figure;
}

/**
 * Put every video of a chapter into the study panel.
 *
 * The videos are looked for in the material, so a chapter author adds
 * one by giving a material block a `video`.
 *
 * @param {HTMLElement} panel the study panel
 * @param {object[]} material the chapter material
 * @returns {number} how many videos were drawn
 */
export function renderVideos(panel, material) {
  if (!panel || !Array.isArray(material)) return 0;
  let count = 0;
  for (const block of material) {
    if (!block?.video) continue;
    const figure = renderVideo(block.video);
    if (!figure) continue;
    // The video sits right after the text of the block it belongs to.
    const target = panel.querySelector(`[data-learn-block="${block.title || ''}"]`);
    if (target) target.after(figure);
    else panel.appendChild(figure);
    count += 1;
  }
  return count;
}
