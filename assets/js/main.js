/* ==========================================================================
   Renders projects and news from assets/js/data.js.
   You normally never need to edit this file.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- helpers ---------- */

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Adds a period unless the text already ends in . ? or !
  function withPeriod(text) {
    return /[.?!]$/.test(text.trim()) ? text.trim() : text.trim() + ".";
  }

  // Escapes the author list, then wraps your name in <strong>
  function formatAuthors(authors) {
    var safe = esc(authors);
    var name = esc(SITE_DATA.boldAuthor || "");
    if (name) {
      safe = safe.split(name).join("<strong>" + name + "</strong>");
    }
    return withPeriod(safe);
  }

  function publicationHTML(pub) {
    return (
      "<li>" +
      formatAuthors(pub.authors) + " " +
      '<a class="pub-title" href="' + esc(pub.url) + '" target="_blank" rel="noopener">' +
      esc(withPeriod(pub.title)) + "</a> " +
      "<em>" + esc(pub.venue) + "</em>, " + esc(pub.year) + "." +
      "</li>"
    );
  }

  /* ---------- Research page ---------- */

  function renderProjects(container) {
    container.innerHTML = SITE_DATA.projects.map(function (project) {
      var figure = project.image
        ? '<figure><img src="' + esc(project.image.src) + '" alt="' + esc(project.image.alt || "") +
          '" loading="lazy"></figure>'
        : "";

      var pubs = project.publications && project.publications.length
        ? '<ul class="pubs">' + project.publications.map(publicationHTML).join("") + "</ul>"
        : '<p class="pubs-empty">Publication in preparation.</p>';

      return (
        '<section class="project">' +
        '<h2 class="section-title">' + esc(project.title) + "</h2>" +
        '<div class="project-body' + (project.image ? " has-figure" : "") + '">' +
        "<div>" +
        '<div class="prose"><p>' + esc(project.description) + "</p></div>" +
        '<h3 class="pubs-label">Related publications</h3>' + pubs +
        "</div>" + figure +
        "</div></section>"
      );
    }).join("");
  }

  /* ---------- News ---------- */

  function newsItemHTML(item) {
    return (
      '<li class="news-item">' +
      '<span class="news-date">' + esc(item.date) + "</span>" +
      '<span class="news-type' + (item.highlight ? " is-highlight" : "") + '">' + esc(item.type) + "</span>" +
      '<div class="news-text"><span class="news-title">' + esc(item.title) + "</span>" +
      (item.where ? '<span class="news-where">' + esc(item.where) + "</span>" : "") +
      "</div></li>"
    );
  }

  // Full News & Events page: one section per year
  function renderNews(container) {
    if (!SITE_DATA.news || !SITE_DATA.news.length) {
      container.innerHTML = '<p class="empty-note">No news yet.</p>';
      return;
    }
    container.innerHTML = SITE_DATA.news.map(function (block) {
      return (
        '<section class="section">' +
        '<h2 class="section-title">' + esc(block.year) + "</h2>" +
        '<ul class="news-list">' + block.items.map(newsItemHTML).join("") + "</ul>" +
        "</section>"
      );
    }).join("");
  }

  // Optional home-page feed: shows the most recent N items.
  // Only runs if the page contains <ul id="news-feed">; see the commented-out
  // block in index.html.
  function renderNewsFeed(list) {
    var limit = parseInt(list.getAttribute("data-count"), 10) || 3;
    var items = [];
    (SITE_DATA.news || []).forEach(function (block) {
      items = items.concat(block.items);
    });
    list.innerHTML = items.slice(0, limit).map(newsItemHTML).join("");
  }

  /* ---------- run ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    var projects = document.getElementById("projects");
    if (projects) renderProjects(projects);

    var news = document.getElementById("news");
    if (news) renderNews(news);

    var feed = document.getElementById("news-feed");
    if (feed) renderNewsFeed(feed);

    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  });
})();
