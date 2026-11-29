/**
 * The Ghostty terminal look for the lab code window.
 *
 * The lab already has a textarea the learner types into. This module wraps
 * it in a window that looks like a Ghostty terminal: a title bar with the
 * traffic lights, a file list down the left, a line-number gutter, syntax
 * highlighting over the code, and a prompt line at the bottom.
 *
 * The textarea stays real and stays where it was. The painted code sits
 * behind it and the field is made transparent, so the learner types into a
 * normal textarea and sees the highlighted version of what they typed.
 */

const KEYWORDS = {
  bash: ['if', 'then', 'else', 'elif', 'fi', 'for', 'while', 'until', 'do', 'done',
    'case', 'esac', 'function', 'return', 'exit', 'local', 'export', 'readonly',
    'declare', 'source', 'alias', 'set', 'unset', 'shift', 'trap', 'select',
    'in', 'time', 'coproc'],
  js: ['async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
    'default', 'delete', 'do', 'else', 'export', 'extends', 'finally', 'for',
    'function', 'if', 'import', 'in', 'instanceof', 'let', 'new', 'of', 'return',
    'static', 'super', 'switch', 'this', 'throw', 'try', 'typeof', 'var',
    'void', 'while', 'with', 'yield'],
  json: ['true', 'false', 'null'],
  html: ['DOCTYPE', 'html', 'head', 'body', 'div', 'span', 'a', 'p', 'h1', 'h2',
    'h3', 'h4', 'h5', 'h6', 'section', 'article', 'nav', 'header', 'footer',
    'main', 'aside', 'ul', 'ol', 'li', 'table', 'tr', 'td', 'th', 'thead',
    'tbody', 'form', 'input', 'button', 'select', 'option', 'label', 'img',
    'script', 'style', 'link', 'meta', 'title', 'template', 'figure'],
  css: ['important', 'inherit', 'initial', 'unset', 'auto', 'none', 'flex',
    'grid', 'block', 'inline', 'inline-block', 'absolute', 'relative',
    'fixed', 'sticky', 'var']
};

const BUILTINS = {
  bash: ['echo', 'cd', 'ls', 'pwd', 'mkdir', 'rm', 'cp', 'mv', 'cat', 'touch',
    'grep', 'sed', 'awk', 'cut', 'sort', 'uniq', 'head', 'tail', 'wc', 'find',
    'chmod', 'chown', 'chgrp', 'ln', 'df', 'du', 'ps', 'top', 'kill', 'killall',
    'systemctl', 'journalctl', 'service', 'apt', 'apt-get', 'dpkg', 'snap',
    'curl', 'wget', 'ssh', 'scp', 'rsync', 'tar', 'gzip', 'unzip', 'docker',
    'podman', 'git', 'useradd', 'usermod', 'groupadd', 'passwd', 'sudo', 'su',
    'ip', 'ping', 'ss', 'netstat', 'dig', 'nslookup', 'host', 'traceroute',
    'tee', 'xargs', 'jq', 'man', 'which', 'type', 'history', 'alias', 'sleep',
    'date', 'cal', 'whoami', 'hostname', 'uname', 'uptime', 'free', 'lscpu',
    'lsblk', 'mount', 'umount', 'crontab', 'nano', 'vim', 'less', 'more'],
  js: ['console', 'Math', 'JSON', 'Object', 'Array', 'String', 'Number',
    'Boolean', 'Promise', 'Symbol', 'Map', 'Set', 'WeakMap', 'WeakSet',
    'Date', 'RegExp', 'Error', 'document', 'window', 'fetch', 'setTimeout',
    'setInterval', 'clearTimeout', 'clearInterval', 'require', 'module',
    'exports', 'process', 'Buffer', 'globalThis', 'parseInt', 'parseFloat',
    'isNaN', 'encodeURIComponent', 'decodeURIComponent', 'structuredClone']
};

const TYPES = {
  bash: ['string', 'int', 'integer', 'array', 'local', 'declare'],
  js: ['String', 'Number', 'Boolean', 'Array', 'Object', 'Promise', 'Symbol',
    'Map', 'Set', 'Date', 'RegExp', 'Error', 'BigInt', 'undefined', 'null',
    'true', 'false']
};

/** The language of the code, guessed from the file name. */
function languageOf(fileName) {
  const name = String(fileName || '').toLowerCase();
  if (name.endsWith('.sh') || name.endsWith('.bash') || name.endsWith('.zsh')) return 'bash';
  if (name.endsWith('.json')) return 'json';
  if (name.endsWith('.css')) return 'css';
  if (name.endsWith('.html') || name.endsWith('.htm')) return 'html';
  if (name.endsWith('.py')) return 'py';
  return 'js';
}

/**
 * Turn a line of code into coloured spans.
 *
 * The scanner walks the line once, looking for the next interesting thing
 * in this order: a string, a comment, a number, a word. Strings and
 * comments win because a `#` inside a string is not a comment.
 */
function highlightLine(line, language) {
  const keywords = KEYWORDS[language] || KEYWORDS.js;
  const builtins = BUILTINS[language] || [];
  const types = TYPES[language] || TYPES.js;

  const parts = [];
  let plain = '';
  let index = 0;

  const flush = () => {
    if (plain) {
      parts.push({ text: plain });
      plain = '';
    }
  };

  while (index < line.length) {
    const rest = line.slice(index);

    // A comment runs to the end of the line. In a shell script that is `#`,
    // in the other languages it is `//`, or `/* ... */` for the block form.
    let comment = null;
    if (rest.startsWith('#')) {
      comment = rest;
    } else if (rest.startsWith('//')) {
      comment = rest;
    } else if (rest.startsWith('/*')) {
      const close = rest.indexOf('*/');
      comment = close === -1 ? rest : rest.slice(0, close + 2);
    }
    if (comment) {
      flush();
      parts.push({ text: comment, cls: 'tok-comment' });
      index = line.length;
      break;
    }

    // A string.
    const quote = line[index];
    if (quote === '"' || quote === "'" || quote === '`') {
      let end = index + 1;
      while (end < line.length) {
        if (line[end] === '\\') { end += 2; continue; }
        if (line[end] === quote) { end += 1; break; }
        end += 1;
      }
      flush();
      parts.push({ text: line.slice(index, end), cls: 'tok-string' });
      index = end;
      continue;
    }

    // A number.
    if (/[0-9]/.test(quote) && !/[\w]/.test(line[index - 1] || '')) {
      const match = rest.match(/^0[xXbBoO][0-9a-fA-F]+|^\d+(\.\d+)?([eE][+-]?\d+)?/);
      if (match) {
        flush();
        parts.push({ text: match[0], cls: 'tok-number' });
        index += match[0].length;
        continue;
      }
    }

    // A word.
    if (/[A-Za-z_$]/.test(quote)) {
      const match = rest.match(/^[A-Za-z_$][\w$]*/);
      const word = match ? match[0] : '';
      const after = line.slice(index + word.length);
      let cls = null;
      if (keywords.includes(word)) cls = 'tok-keyword';
      else if (builtins.includes(word)) cls = 'tok-builtin';
      else if (types.includes(word)) cls = 'tok-type';
      else if (/^\s*\(/.test(after) && word) cls = 'tok-func';
      if (cls) {
        flush();
        parts.push({ text: word, cls });
      } else {
        plain += word;
      }
      index += word.length;
      continue;
    }

    // A shell flag: a word that starts with a dash.
    if (quote === '-' && /[-\w]/.test(line[index - 1] || ' ')) {
      const match = rest.match(/^--?[A-Za-z][\w-]*/);
      if (match) {
        flush();
        parts.push({ text: match[0], cls: 'tok-flag' });
        index += match[0].length;
        continue;
      }
    }

    plain += quote;
    index += 1;
  }
  flush();
  return parts;
}

/** Build the coloured HTML for a block of code. */
function highlight(code, language) {
  const lines = String(code ?? '').split('\n');
  const html = lines.map((line) => {
    const parts = highlightLine(line, language);
    if (!parts.length) return '';
    return parts.map((part) => {
      const text = escapeHtml(part.text);
      return part.cls ? `<span class="${part.cls}">${text}</span>` : text;
    }).join('');
  });
  return html.join('\n');
}

/** Escape the characters that would otherwise be read as markup. */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Build the window around the editor.
 *
 * `options.fileName` is the name on the tab, `options.files` the list the
 * sidebar shows, and `options.prompt` the line at the bottom.
 *
 * A file in the sidebar is either a string (the name) or an object with a
 * `name` and a `count`, which is how a chapter shows how many labs it
 * holds. `options.currentSection` names the one that is open, and
 * `options.onSelectSection` is called when another one is clicked.
 */
export function buildGhosttyWindow(editor, options = {}) {
  let fileName = options.fileName || 'script.sh';
  let currentSection = options.currentSection || fileName;
  const language = languageOf(fileName);
  const files = options.files && options.files.length
    ? options.files
    : [fileName];

  const window = document.createElement('div');
  window.className = 'ghostty-window';

  const titlebar = document.createElement('div');
  titlebar.className = 'ghostty-titlebar';
  titlebar.innerHTML = `
    <span class="ghostty-lights" aria-hidden="true"><span></span><span></span><span></span></span>
    <p class="ghostty-title"><span class="ghostty-ghost" aria-hidden="true">👻</span> ${escapeHtml(options.title || 'Ghostty')} ${escapeHtml(fileName)}</p>
  `;

  const body = document.createElement('div');
  body.className = 'ghostty-body';

  const sidebar = document.createElement('div');
  sidebar.className = 'ghostty-sidebar';
  sidebar.setAttribute('role', 'list');
  for (const entry of files) {
    const name = typeof entry === 'string' ? entry : entry.name;
    const count = typeof entry === 'string' ? 0 : Number(entry.count || 0);
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'ghostty-sidebar-item';
    item.setAttribute('role', 'listitem');
    // The name is kept on the element so the marker can find the right
    // chapter without reading the text back out of the button.
    item.dataset.section = name;
    // The sidebar holds the chapters of the track, so the one that is
    // current is the chapter the learner is in.
    const current = name === currentSection;
    item.setAttribute('aria-current', current ? 'true' : 'false');
    item.innerHTML = current
      ? `<span class="ghostty-arrow" aria-hidden="true">❯</span>${escapeHtml(name)}`
      : escapeHtml(name);
    if (count) {
      const badge = document.createElement('span');
      badge.className = 'ghostty-count';
      badge.textContent = String(count);
      item.appendChild(badge);
    }
    item.addEventListener('click', () => {
      if (name === currentSection) return;
      options.onSelectSection?.(name);
    });
    sidebar.appendChild(item);
  }

  const code = document.createElement('div');
  code.className = 'ghostty-code';

  const file = document.createElement('div');
  file.className = 'ghostty-file';
  file.innerHTML = `File: <strong>${escapeHtml(fileName)}</strong>`;

  const scroll = document.createElement('div');
  scroll.className = 'ghostty-editor';

  const gutter = document.createElement('div');
  gutter.className = 'ghostty-gutter';
  gutter.setAttribute('aria-hidden', 'true');

  const source = document.createElement('pre');
  source.className = 'ghostty-source';
  const codeEl = document.createElement('code');
  source.appendChild(codeEl);

  // The source sits in a holder so the textarea can be laid over the
  // code alone, leaving the line numbers clear of it.
  const holder = document.createElement('div');
  holder.className = 'ghostty-holder';
  holder.appendChild(source);

  scroll.appendChild(gutter);
  scroll.appendChild(holder);

  code.appendChild(file);
  code.appendChild(scroll);

  const status = document.createElement('div');
  status.className = 'ghostty-status';
  status.innerHTML = statusHtml(options.prompt || '', language);

  code.appendChild(status);
  body.appendChild(sidebar);
  body.appendChild(code);
  window.appendChild(titlebar);
  window.appendChild(body);

  return {
    window,
    editor,
    gutter,
    source: codeEl,
    holder,
    scroll,
    language,
    /** Repaint the code and the line numbers from the textarea. */
    paint(value) {
      const text = String(value ?? '');
      codeEl.innerHTML = highlight(text, language);
      const count = text.split('\n').length;
      let numbers = '';
      for (let i = 1; i <= count; i += 1) numbers += `${i}\n`;
      gutter.textContent = numbers;
      // The field is the scroller, so it has to be tall enough for the
      // whole file and wide enough for the widest line. The painted code
      // then takes its size from the field.
      const lines = text.split('\n');
      let widest = 0;
      for (const line of lines) widest = Math.max(widest, line.length);
      editor.style.height = 'auto';
      const needed = lines.length * 21.45 + 28;
      editor.style.height = Math.max(needed, editor.parentElement?.clientHeight || 0) + 'px';
      editor.style.width = Math.max(widest * 7.8 + 36, 400) + 'px';
      holder.style.width = editor.style.width;
    },
    /** Move the painted code with the field's scroll. */
    sync() {
      holder.style.transform = `translate(${-editor.scrollLeft}px, ${-editor.scrollTop}px)`;
      gutter.scrollTop = editor.scrollTop;
    },
    setStatus(html) {
      status.innerHTML = html;
    },
    setTitle(text) {
      titlebar.querySelector('.ghostty-title').innerHTML =
        `<span class="ghostty-ghost" aria-hidden="true">👻</span> ${escapeHtml(text)}`;
    },
    /**
     * Rename the file the window is showing.
     *
     * A track can teach more than one language, so the name of the file
     * changes as the learner moves between exercises. The title bar and
     * the file line follow it. The sidebar is left alone: it holds the
     * chapters of the track, not the files, and overwriting it would
     * replace the lesson list with one name.
     *
     * @param {string} name the new file name
     */
    setFile(name) {
      if (!name || name === fileName) return;
      fileName = name;
      titlebar.querySelector('.ghostty-title').innerHTML =
        `<span class="ghostty-ghost" aria-hidden="true">👻</span> ${escapeHtml(options.title || 'Ghostty')} ${escapeHtml(name)}`;
      file.innerHTML = `File: <strong>${escapeHtml(name)}</strong>`;
    },
    /**
     * Move the sidebar to another chapter.
     *
     * The sidebar is the chapter list of the track, so it follows the
     * learner rather than the file.
     *
     * @param {string} name the chapter that is open
     */
    setSection(name) {
      if (!name || name === currentSection) return;
      currentSection = name;
      for (const item of sidebar.querySelectorAll('.ghostty-sidebar-item')) {
        const isCurrent = item.dataset.section === name;
        item.setAttribute('aria-current', isCurrent ? 'true' : 'false');
        const arrow = item.querySelector('.ghostty-arrow');
        if (isCurrent && !arrow) {
          const mark = document.createElement('span');
          mark.className = 'ghostty-arrow';
          mark.setAttribute('aria-hidden', 'true');
          mark.textContent = '❯';
          item.insertBefore(mark, item.firstChild);
        } else if (!isCurrent && arrow) {
          arrow.remove();
        }
      }
    }
  };
}

/** The prompt line, in the colours of the theme. */
function statusHtml(prompt, language) {
  const shell = language === 'bash' ? 'bash' : 'node';
  return `<span class="tok-ok">ghostty</span> on <span class="tok-keyword">❯</span> main
    <span class="tok-func">[+]</span> via <span class="tok-type">v1.2.0</span>
    <span class="tok-prompt">via 🐚 imon (imon-env)</span>
    <br>${prompt ? `<span class="tok-prompt">${escapeHtml(prompt)}</span>` : ''}
    <span class="ghostty-cursor" aria-hidden="true"></span>`;
}

export { highlight, languageOf };
