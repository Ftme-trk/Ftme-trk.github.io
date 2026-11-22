const graph = document.querySelector("#graph");
const panel = document.querySelector("#details");
const link = document.querySelector("#detail-link");
const motion = matchMedia("(prefers-reduced-motion: reduce)");

if (window.d3) {
  mountGraph();
} else {
  document.querySelector("#graph-error").hidden = false;
}

function mountGraph() {
  const svg = d3.select(graph);
  const patterns = svg.append("defs");
  const lines = svg.append("g").attr("aria-hidden", "true");
  const shapes = svg.append("g");
  const tree = d3.hierarchy(portfolio);
  const nodes = tree.descendants();
  const edges = tree.links();
  let activeNode;
  let hideTimer;
  let pinned = false;
  let width;
  let height;

  const line = lines.selectAll("line").data(edges).join("line").attr("class", "link")
    .style("--reveal-delay", (_, i) => (i + 1) * 170 + "ms");
  const node = shapes.selectAll("g").data(nodes).join("g")
    .attr("class", "node")
    .attr("tabindex", 0)
    .attr("role", "button")
    .style("--reveal-delay", (_, i) => i * 170 + "ms")
    .attr("aria-label", d => d.data.title)
    .attr("aria-controls", panel.id);

  nodes.forEach((d, i) => { d.patternId = "node-photo-" + i; });
  const art = node.append("g").attr("class", "node-art");
  const circle = art.append("circle").attr("fill", "#aec9e4");
  const imageNodes = nodes.filter(d => d.data.image);
  const pattern = patterns.selectAll("pattern").data(imageNodes).join("pattern")
    .attr("id", d => d.patternId)
    .attr("patternUnits", "userSpaceOnUse");
  const imageBackground = pattern.append("rect").attr("fill", "#fff");
  const image = pattern.append("image")
    .attr("preserveAspectRatio", "xMidYMid slice")
    .attr("href", d => d.data.image)
    .on("load", (_, d) => {
      circle.filter(candidate => candidate === d).attr("fill", "url(#" + d.patternId + ")");
      caption.filter(candidate => candidate === d && d.depth !== 0).attr("display", "none");
    });

  const caption = art.append("text").attr("text-anchor", "middle");
  caption.each(function (d) {
    const words = d.data.title.split(" ");
    const rows = words.length === 2 && d.data.title.length <= 12 ? [d.data.title] : words;
    d3.select(this).selectAll("tspan").data(rows).join("tspan")
      .attr("x", 0).attr("dy", (_, i) => i ? "1.05em" : (.35 - (rows.length - 1) * .525) + "em")
      .text(row => row);
  });

  const simulation = d3.forceSimulation(nodes)
    .velocityDecay(.05)
    .on("tick", render);

  node.call(d3.drag()
    .on("start", (event, d) => {
      if (!motion.matches && !event.active) simulation.alphaTarget(.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    })
    .on("drag", (event, d) => {
      d.x = d.fx = Math.max(d.radius, Math.min(width - d.radius, event.x));
      d.y = d.fy = Math.max(d.radius, Math.min(height - d.radius, event.y));
      render();
    })
    .on("end", (event, d) => {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = d.fy = null;
    }));

  function render() {
    node.attr("transform", d => "translate(" + d.x + "," + d.y + ")");
    line.attr("x1", d => d.source.x).attr("y1", d => d.source.y)
      .attr("x2", d => d.target.x).attr("y2", d => d.target.y);
    if (activeNode) placePanel();
  }

  function resize() {
    const firstLayout = width === undefined;
    width = graph.clientWidth;
    height = graph.clientHeight;
    if (firstLayout) {
      for (const d of nodes) {
        d.x += width / 2;
        d.y += height / 2;
      }
    }
    const scale = Math.min(width, height) / 1000;
    const radius = Math.max(30, 80 * scale);
    for (const d of nodes) {
      const layerScale = [.99, .65, .4225][Math.min(d.depth, 2)];
      d.radius = radius * layerScale * (d.children ? 1 : 1.1);
    }
    circle.attr("r", d => d.radius);
    caption.style("font-size", d => Math.min(13, d.radius / 2.2) + "px")
      .attr("y", d => d.depth === 0 && d.data.image ? d.radius + 13 : 0);
    pattern.attr("x", d => -d.radius).attr("y", d => -d.radius);
    for (const selection of [pattern, imageBackground, image]) {
      selection.attr("width", d => 2 * d.radius).attr("height", d => 2 * d.radius);
    }

    simulation
      .force("center", d3.forceCenter(width / 2, height / 2).strength(.1))
      .force("charge", d3.forceManyBody().strength(-60 * scale))
      .force("collision", d3.forceCollide(d => d.radius + 4))
      .force("link", d3.forceLink(edges).strength(.07)
        .distance(d => Math.max(d.source.radius + d.target.radius + 9, 200 * scale * .6 ** d.target.depth)))
      .force("bounds", alpha => {
        for (const d of nodes) {
          d.vx += (Math.max(d.radius, Math.min(width - d.radius, d.x)) - d.x) * .3 * alpha;
          d.vy += (Math.max(d.radius, Math.min(height - d.radius, d.y)) - d.y) * .3 * alpha;
        }
      })
      .alpha(1);

    if (motion.matches) simulation.stop().tick(200);
    else simulation.restart();
    render();
  }

  function placePanel() {
    const bounds = graph.getBoundingClientRect();
    const x = activeNode.x + bounds.left;
    const y = activeNode.y + bounds.top;
    const gap = activeNode.radius * 1.4;
    panel.style.left = Math.max(8, Math.min(innerWidth - panel.offsetWidth - 8, x - panel.offsetWidth / 2)) + "px";
    const above = y - gap - panel.offsetHeight;
    panel.style.top = Math.max(8, Math.min(innerHeight - panel.offsetHeight - 8, above < 8 ? y + gap : above)) + "px";
  }

  function show(d, keepOpen) {
    clearTimeout(hideTimer);
    if (pinned && !keepOpen) return;
    activeNode = d;
    pinned = keepOpen;
    document.querySelector("#detail-title").textContent = d.data.title;
    document.querySelector("#detail-description").textContent = d.data.description;
    link.hidden = !d.data.url;
    if (d.data.url) {
      link.href = d.data.url;
      link.textContent = d.data.linkLabel ?? "View on GitHub";
    } else {
      link.removeAttribute("href");
    }
    panel.hidden = false;
    placePanel();
  }

  function hide() {
    clearTimeout(hideTimer);
    panel.hidden = true;
    pinned = false;
    activeNode = null;
  }

  function deferHide() {
    clearTimeout(hideTimer);
    if (!pinned) hideTimer = setTimeout(hide, 800);
  }

  node.on("pointerenter", (event, d) => {
    if (event.pointerType !== "touch") show(d, false);
  })
    .on("pointerleave", deferHide)
    .on("focus", (_, d) => show(d, false))
    .on("blur", deferHide)
    .on("click", (_, d) => show(d, true))
    .on("keydown", (event, d) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      show(d, true);
      (link.hidden ? document.querySelector("#detail-close") : link).focus();
    });
  panel.addEventListener("pointerenter", () => clearTimeout(hideTimer));
  panel.addEventListener("pointerleave", deferHide);
  panel.addEventListener("focusin", () => clearTimeout(hideTimer));
  document.querySelector("#detail-close").addEventListener("click", hide);
  document.addEventListener("keydown", event => { if (event.key === "Escape") hide(); });
  graph.addEventListener("click", event => { if (!event.target.closest(".node")) hide(); });
  motion.addEventListener("change", resize);
  resize();
  new ResizeObserver(resize).observe(graph);
}
