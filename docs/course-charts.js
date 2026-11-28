/**
 * The charts in the study material.
 *
 * A chapter can carry a chart. A chart is drawn as SVG, so it needs no
 * library, scales to the page, and is readable when it is printed. The
 * kinds are the ones a course actually needs: a bar chart for counts, a
 * line chart for a trend, a pie chart for a share, and a set of meters
 * for a comparison.
 *
 * A chart always has a title and a caption, and it always has a text
 * fallback for a screen reader, so the number it shows is available to
 * someone who cannot see the drawing.
 *
 * The charts are drawn from the data in the chapter file, so they are
 * part of the lesson rather than decoration around it.
 */

const NS = 'http://www.w3.org/2000/svg';

/**
 * The colours of the charts.
 *
 * They are the site's own palette, so a chart sits with the rest of the
 * page rather than looking like a picture dropped into it.
 */
export const CHART_COLORS = {
  ink: '#e6ecf7',
  muted: '#94a3b8',
  line: '#2a3049',
  grid: 'rgba(148, 163, 184, 0.16)',
  series: ['#65b2ff', '#95ffa4', '#ffb86c', '#b9a6ff', '#63f2f1', '#f92672', '#f3dda9', '#a7ff80']
};

/**
 * Make an SVG element.
 */
function svg(name, attributes = {}) {
  const node = document.createElementNS(NS, name);
  for (const [key, value] of Object.entries(attributes)) {
    if (value === undefined || value === null) continue;
    node.setAttribute(key, String(value));
  }
  return node;
}

/**
 * The text a screen reader reads for a chart.
 *
 * Every chart is described in one sentence, so the numbers are available
 * without seeing the drawing.
 */
function describe(kind, data, options = {}) {
  const title = options.title || 'Chart';
  const rows = Array.isArray(data) ? data : [];
  if (kind === 'pie') {
    const total = rows.reduce((sum, row) => sum + (Number(row.value) || 0), 0);
    const parts = rows.map(row => `${row.label} ${formatValue(row.value)} (${percent(row.value, total)})`);
    return `${title}. ${parts.join(', ')}.`;
  }
  if (kind === 'meters') {
    const parts = rows.map(row => `${row.label} ${formatValue(row.value)}${row.max ? ` of ${formatValue(row.max)}` : ''}`);
    return `${title}. ${parts.join(', ')}.`;
  }
  const parts = rows.map(row => `${row.label} ${formatValue(row.value)}`);
  return `${title}. ${parts.join(', ')}.`;
}

/**
 * A number as it should be read.
 */
function formatValue(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return String(value ?? '');
  if (Number.isInteger(number)) return String(number);
  return String(Math.round(number * 100) / 100);
}

/**
 * A share of a total, as a percentage.
 */
function percent(value, total) {
  const number = Number(value) || 0;
  if (!total) return '0%';
  return Math.round((number / total) * 100) + '%';
}

/**
 * The frame every chart is drawn in.
 *
 * The chart is a figure with a heading, the drawing, and a caption. The
 * heading and the caption are real text, so they are read out and they
 * are found by a search.
 */
function frame(options) {
  const figure = document.createElement('figure');
  figure.className = 'course-chart';

  const title = document.createElement('figcaption');
  title.className = 'course-chart-title';
  title.textContent = options.title || '';
  figure.appendChild(title);

  const holder = document.createElement('div');
  holder.className = 'course-chart-body';
  figure.appendChild(holder);

  if (options.caption) {
    const caption = document.createElement('p');
    caption.className = 'course-chart-caption';
    caption.textContent = options.caption;
    figure.appendChild(caption);
  }

  return { figure, holder };
}

/**
 * Draw a bar chart.
 *
 * The bars are drawn vertically when there are few of them and
 * horizontally when there are many, so the labels stay readable.
 */
function drawBars(holder, data, options) {
  const rows = data.map(row => ({
    label: String(row.label ?? ''),
    value: Number(row.value) || 0,
    color: row.color
  }));
  const width = options.width || 520;
  const height = options.height || 220;
  const padding = { top: 12, right: 12, bottom: 34, left: 44 };
  const plotW = width - padding.left - padding.right;
  const plotH = height - padding.top - padding.bottom;
  const max = Math.max(1, ...rows.map(row => row.value));

  const root = svg('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'course-chart-svg',
    role: 'presentation'
  });

  // The grid and the axis labels.
  const steps = 4;
  for (let i = 0; i <= steps; i += 1) {
    const value = (max / steps) * i;
    const y = padding.top + plotH - (value / max) * plotH;
    root.appendChild(svg('line', {
      x1: padding.left, x2: width - padding.right, y1: y, y2: y,
      stroke: CHART_COLORS.grid, 'stroke-width': 1
    }));
    const label = svg('text', {
      x: padding.left - 8, y: y + 4,
      'text-anchor': 'end', class: 'course-chart-axis'
    });
    label.textContent = formatValue(Math.round(value * 100) / 100);
    root.appendChild(label);
  }

  const slot = plotW / Math.max(1, rows.length);
  const barW = Math.max(6, Math.min(46, slot * 0.62));
  rows.forEach((row, index) => {
    const barH = (row.value / max) * plotH;
    const x = padding.left + slot * index + (slot - barW) / 2;
    const y = padding.top + plotH - barH;
    root.appendChild(svg('rect', {
      x, y, width: barW, height: Math.max(1, barH), rx: 3,
      fill: row.color || CHART_COLORS.series[index % CHART_COLORS.series.length]
    }));
    const value = svg('text', {
      x: x + barW / 2, y: Math.max(10, y - 5),
      'text-anchor': 'middle', class: 'course-chart-value'
    });
    value.textContent = formatValue(row.value);
    root.appendChild(value);
    const name = svg('text', {
      x: x + barW / 2, y: height - 12,
      'text-anchor': 'middle', class: 'course-chart-axis'
    });
    name.textContent = row.label.length > 14 ? row.label.slice(0, 13) + '…' : row.label;
    root.appendChild(name);
  });

  root.appendChild(svg('line', {
    x1: padding.left, x2: width - padding.right,
    y1: padding.top + plotH, y2: padding.top + plotH,
    stroke: CHART_COLORS.line, 'stroke-width': 1
  }));

  holder.appendChild(root);
}

/**
 * Draw a line chart.
 *
 * The data is a list of points. More than one series is drawn when the
 * rows carry a `group`.
 */
function drawLines(holder, data, options) {
  const width = options.width || 520;
  const height = options.height || 220;
  const padding = { top: 12, right: 12, bottom: 34, left: 44 };
  const plotW = width - padding.left - padding.right;
  const plotH = height - padding.top - padding.bottom;

  const groups = new Map();
  for (const row of data) {
    const name = row.group || '';
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(row);
  }
  const series = [...groups.values()];
  const values = data.map(row => Number(row.value) || 0);
  const max = Math.max(1, ...values);
  const min = Math.min(0, ...values);

  const root = svg('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'course-chart-svg',
    role: 'presentation'
  });

  const steps = 4;
  for (let i = 0; i <= steps; i += 1) {
    const value = min + ((max - min) / steps) * i;
    const y = padding.top + plotH - ((value - min) / (max - min || 1)) * plotH;
    root.appendChild(svg('line', {
      x1: padding.left, x2: width - padding.right, y1: y, y2: y,
      stroke: CHART_COLORS.grid, 'stroke-width': 1
    }));
    const label = svg('text', {
      x: padding.left - 8, y: y + 4, 'text-anchor': 'end', class: 'course-chart-axis'
    });
    label.textContent = formatValue(Math.round(value * 100) / 100);
    root.appendChild(label);
  }

  const labels = [...new Set(data.map(row => String(row.label ?? '')))];
  series.forEach((rows, index) => {
    const color = rows[0]?.color || CHART_COLORS.series[index % CHART_COLORS.series.length];
    const points = rows.map(row => {
      const x = padding.left + (labels.length > 1 ? labels.indexOf(String(row.label)) / (labels.length - 1) : 0.5) * plotW;
      const y = padding.top + plotH - ((Number(row.value) || 0 - min) / (max - min || 1)) * plotH;
      return [x, y];
    });
    const path = svg('path', {
      d: points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' '),
      fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linejoin': 'round'
    });
    root.appendChild(path);
    for (const [x, y] of points) {
      root.appendChild(svg('circle', { cx: x, cy: y, r: 3, fill: color }));
    }
  });

  labels.forEach((label, index) => {
    const x = padding.left + (labels.length > 1 ? index / (labels.length - 1) : 0.5) * plotW;
    const name = svg('text', {
      x, y: height - 12, 'text-anchor': 'middle', class: 'course-chart-axis'
    });
    name.textContent = label.length > 12 ? label.slice(0, 11) + '…' : label;
    root.appendChild(name);
  });

  root.appendChild(svg('line', {
    x1: padding.left, x2: width - padding.right,
    y1: padding.top + plotH, y2: padding.top + plotH,
    stroke: CHART_COLORS.line, 'stroke-width': 1
  }));

  holder.appendChild(root);
}

/**
 * Draw a pie chart.
 */
function drawPie(holder, data, options) {
  const width = options.width || 320;
  const height = options.height || 220;
  const radius = Math.min(width, height) / 2 - 8;
  const cx = width / 2;
  const cy = height / 2;
  const total = data.reduce((sum, row) => sum + (Number(row.value) || 0), 0);

  const root = svg('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'course-chart-svg',
    role: 'presentation'
  });

  let angle = -Math.PI / 2;
  data.forEach((row, index) => {
    const value = Number(row.value) || 0;
    const slice = total ? (value / total) * Math.PI * 2 : 0;
    const end = angle + slice;
    const x1 = cx + Math.cos(angle) * radius;
    const y1 = cy + Math.sin(angle) * radius;
    const x2 = cx + Math.cos(end) * radius;
    const y2 = cy + Math.sin(end) * radius;
    const large = slice > Math.PI ? 1 : 0;
    if (value > 0) {
      root.appendChild(svg('path', {
        d: `M${cx} ${cy} L${x1} ${y1} A${radius} ${radius} 0 ${large} 1 ${x2} ${y2} Z`,
        fill: row.color || CHART_COLORS.series[index % CHART_COLORS.series.length]
      }));
    }
    angle = end;
  });

  holder.appendChild(root);

  // The legend is real text, so the share of each slice is readable.
  const legend = document.createElement('ul');
  legend.className = 'course-chart-legend';
  data.forEach((row, index) => {
    const item = document.createElement('li');
    const swatch = document.createElement('span');
    swatch.className = 'course-chart-swatch';
    swatch.style.background = row.color || CHART_COLORS.series[index % CHART_COLORS.series.length];
    const text = document.createElement('span');
    text.textContent = `${row.label} — ${formatValue(row.value)} (${percent(row.value, total)})`;
    item.append(swatch, text);
    legend.appendChild(item);
  });
  holder.appendChild(legend);
}

/**
 * Draw a set of meters.
 */
function drawMeters(holder, data, options) {
  const width = options.width || 520;
  const rowH = 34;
  const height = Math.max(rowH, data.length * rowH) + 8;
  const labelW = 150;
  const barW = width - labelW - 64;

  const root = svg('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'course-chart-svg',
    role: 'presentation'
  });

  data.forEach((row, index) => {
    const value = Number(row.value) || 0;
    const max = Number(row.max) || Math.max(1, value);
    const y = index * rowH + 10;
    const name = svg('text', { x: 0, y: y + 14, class: 'course-chart-axis' });
    name.textContent = String(row.label ?? '');
    root.appendChild(name);
    root.appendChild(svg('rect', {
      x: labelW, y: y + 3, width: barW, height: 14, rx: 4,
      fill: 'rgba(148, 163, 184, 0.14)'
    }));
    root.appendChild(svg('rect', {
      x: labelW, y: y + 3, width: Math.max(2, (value / max) * barW), height: 14, rx: 4,
      fill: row.color || CHART_COLORS.series[index % CHART_COLORS.series.length]
    }));
    const text = svg('text', { x: width - 4, y: y + 14, 'text-anchor': 'end', class: 'course-chart-value' });
    text.textContent = row.max ? `${formatValue(value)} / ${formatValue(row.max)}` : formatValue(value);
    root.appendChild(text);
  });

  holder.appendChild(root);
}

/**
 * Draw a chart.
 *
 * @param {object} chart
 * @param {HTMLElement} [mount] where to put it; a new figure is made if it is missing
 * @returns {HTMLElement|null}
 */
export function renderChart(chart, mount) {
  if (!chart || typeof chart !== 'object') return null;
  const kind = String(chart.kind || 'bar');
  const data = Array.isArray(chart.data) ? chart.data : [];
  if (!data.length) return null;

  const { figure, holder } = frame(chart);
  figure.setAttribute('role', 'img');
  figure.setAttribute('aria-label', describe(kind, data, chart));

  if (kind === 'pie') drawPie(holder, data, chart);
  else if (kind === 'line') drawLines(holder, data, chart);
  else if (kind === 'meters') drawMeters(holder, data, chart);
  else drawBars(holder, data, chart);

  if (mount) {
    mount.appendChild(figure);
    return figure;
  }
  return figure;
}

/**
 * Put every chart of a chapter into the study panel.
 *
 * The charts are looked for in the material, so a chapter author adds
 * one by giving a material block a `chart`.
 *
 * @param {HTMLElement} panel the study panel
 * @param {object[]} material the chapter material
 */
export function renderCharts(panel, material) {
  if (!panel || !Array.isArray(material)) return 0;
  let count = 0;
  for (const block of material) {
    if (!block?.chart) continue;
    const figure = renderChart(block.chart);
    if (!figure) continue;
    // The chart sits right after the text of the block it belongs to.
    const target = panel.querySelector(`[data-learn-block="${block.title || ''}"]`);
    if (target) target.after(figure);
    else panel.appendChild(figure);
    count += 1;
  }
  return count;
}
