// 'use strict';


// const ARTICLES = [
//   {
//     id:'1', tag:'Salvation', date:'2026', ts: Date.parse('2026-05-18'),
//     readTime:'', source:'Bible', author:'',
//     title:'Deliverance Fom Sin',
//     excerpt:'"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur'
//   },
//   {
//     id:'2', tag:'Commandments', date:'2026', ts: Date.parse('2026-05-15'),
//     readTime:'', source:'Bible', author:'',
//     title:'Walk By Faith Not By Sight',
//     excerpt:'aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia.'
//   },
//   {
//     id:'3', tag:'Sin', date:'2026', ts: Date.parse('2026-05-12'),
//     readTime:'', source:'Bible', author:'',
//     title:'Sin Is Trangression Against Lawlessness',
//     excerpt:'quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur.'
//   },
//   {
//     id:'4', tag:'Disciple', date:'2026', ts: Date.parse('2026-05-10'),
//     readTime:'', source:'Bible', author:'',
//     title:'Testing pretium tellus',
//     excerpt:'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.'
//   },
//   {
//     id:'5', tag:'Type', date:'2026', ts: Date.parse('2026-05-08'),
//     readTime:'', source:'Bible', author:'',
//     title:'Testing Pulvinar vivamus fringilla',
//     excerpt:' Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.'
//   },
//   {
//     id:'6', tag:'Covenant', date:'2027', ts: Date.parse('2026-05-06'),
//     readTime:'', source:'Bible', author:'',
//     title:'Pulvinar vivamus fringilla',
//     excerpt:' Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.'
//   },
//   {
//     id:'7', tag:'Bible', date:'2027', ts: Date.parse('2026-05-03'),
//     readTime:'', source:'Bible', author:'',
//     title:'Lorem ipsum dolor sit',
//     excerpt:'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.'
//   },
//   {
//     id:'8', tag:'Commandments', date:'2027', ts: Date.parse('2026-04-29'),
//     readTime:'', source:'Bible', author:'',
//     title:'Iaculis massa nisl',
//     excerpt:'Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.'
//   },
//   {
//     id:'9', tag:'Salvation', date:'2026', ts: Date.parse('2026-04-25'),
//     readTime:'', source:'Bible', author:'',
//     title:'Laenean sed diam',
//     excerpt:'Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.'
//   },
//   {
//     id:'10', tag:'Heaven', date:'2027', ts: Date.parse('2026-04-22'),
//     readTime:'', source:'Bible', author:'',
//     title:'The heavens declare the glory of God',
//     excerpt:'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.'
//   },
//   {
//     id:'11', tag:'Patriarch', date:'2027', ts: Date.parse('2026-04-18'),
//     readTime:'', source:'Bible', author:'',
//     title:' Abraham, his son Isaac, and Jacob',
//     excerpt:' Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.'
//   },
//   {
//     id:'12', tag:'Salvation', date:'2027', ts: Date.parse('2026-04-14'),
//     readTime:'', source:'Bible', author:'',
//     title:'Testing Pulvinar vivamus fringilla test',
//     excerpt:' Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.'
//   }
// ];

//   /* Map tag → CSS variable slug */
// const TAG_SLUG = {
//   'Salvation':      'salvation',
//   'Commandments':   'commandments',
//   'Type':           'type',
//   'Sin':            'sin',
//   'Disciples':      'disciples',
//   'Covenant':       'covenant',
//   'Bible':          'bible',
//   'Heaven':         'heaven',
//   'Patriarchs':     'patriarchs',
// };

// /* 
//    STATE...
//     */
// function loadSet(k) {
//   try { return new Set(JSON.parse(localStorage.getItem(k) || '[]')); } catch { return new Set(); }
// }
// function saveSet(k, s) { localStorage.setItem(k, JSON.stringify([...s])); }

// const S = {
//   readIds:      loadSet('tf_readIds'),
//   savedIds:     loadSet('tf_savedIds'),
//   dismissedIds: loadSet('tf_dismissedIds'),
//   sort:   localStorage.getItem('tf_sort')  || 'newest',
//   view:   localStorage.getItem('tf_view')  || 'all',
//   tag:    localStorage.getItem('tf_tag')   || null,
//   theme:  localStorage.getItem('tf_theme') || 'system',
// };

// /* 
//    DERIVED STATE
//     */
// function getFiltered() {
//   let list = ARTICLES.filter(a => !S.dismissedIds.has(a.id));
//   if (S.view === 'unread') list = list.filter(a => !S.readIds.has(a.id));
//   if (S.tag) list = list.filter(a => a.tag === S.tag);
//   return list.sort((a, b) => S.sort === 'newest' ? b.ts - a.ts : a.ts - b.ts);
// }
// function getSaved() {
//   return ARTICLES.filter(a => S.savedIds.has(a.id)).sort((a, b) => b.ts - a.ts);
// }

// /* 
//    MUTATIONS...
//     */
// window.toggleRead = function(id) {
//   S.readIds.has(id) ? S.readIds.delete(id) : S.readIds.add(id);
//   saveSet('tf_readIds', S.readIds);
//   render();
// };
// window.toggleSaved = function(id) {
//   S.savedIds.has(id) ? S.savedIds.delete(id) : S.savedIds.add(id);
//   saveSet('tf_savedIds', S.savedIds);
//   render();
// };
// window.dismissArticle = function(id) {
//   const el = document.querySelector('[data-aid="' + id + '"]');
//   if (el) {
//     el.style.transition = 'opacity 0.18s, transform 0.18s';
//     el.style.opacity = '0';
//     el.style.transform = 'translateX(-18px)';
//     setTimeout(() => { S.dismissedIds.add(id); saveSet('tf_dismissedIds', S.dismissedIds); render(); }, 200);
//     return;
//   }
//   S.dismissedIds.add(id); saveSet('tf_dismissedIds', S.dismissedIds); render();
// };
// window.setTag  = function(t) { S.tag  = t || null; localStorage.setItem('tf_tag', t || ''); render(); };
// window.setView = function(v) { S.view = v;         localStorage.setItem('tf_view', v);      render(); };
// window.setSort = function(s) { S.sort = s;         localStorage.setItem('tf_sort', s);      render(); };

// /* 
//    HTML BUILDERS...
//     */
// function tagPillHTML(tag) {
//   const slug = TAG_SLUG[tag] || 'css';
//   return `<span class="tag-pill" style="background:var(--tag-${slug}-bg);color:var(--tag-${slug}-text);border:1px solid var(--tag-${slug}-border)">${tag}</span>`;
// }

// const SVG = {
//   check:        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
//   bookmarkOff:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
//   bookmarkOn:   `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/><path d="m9 11 2 2 4-4" fill="none" stroke="var(--bg)" stroke-width="1.8"/></svg>`,
//   x:            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
//   arrowRight:   `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10M7 17 17 7"/></svg>`,
//   bookmarkBig:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
//   savedSmall:   `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
// };

// function actionsHTML(id) {
//   const isRead  = S.readIds.has(id);
//   const isSaved = S.savedIds.has(id);
//   return `<div class="article-actions">
//     <button class="act-btn ${isSaved ? 'is-active' : ''}" onclick="toggleSaved('${id}')" title="${isSaved ? 'Remove bookmark' : 'Save for later'}">${isSaved ? SVG.bookmarkOn : SVG.bookmarkOff}</button>
//     <button class="act-btn ${isRead  ? 'is-active' : ''}" onclick="toggleRead('${id}')"  title="${isRead  ? 'Mark unread'      : 'Mark read'}">${SVG.check}</button>
   
//   </div>`;
// }
// //  <button class="act-btn danger"                        onclick="dismissArticle('${id}')" title="Dismiss">${SVG.x}</button>
// function featuredHTML(a) {
//   const isRead  = S.readIds.has(a.id);
//   const slug    = TAG_SLUG[a.tag] || 'css';
//   return `
//     <div class="featured-article ${isRead ? 'is-read' : ''}" data-aid="${a.id}" style="--featured-line-color:var(--tag-${slug}-text)">
//       <div class="featured-meta">
//         <span class="meta-label">Latest</span>
//         <span class="meta-dash"></span>
//         ${tagPillHTML(a.tag)}
//         <span class="meta-dash"></span>
//         <span class="meta-date">${a.date}</span>
//         <span class="meta-readtime">${a.readTime} read</span>
//       </div>
//       <div class="featured-header">
//         <h2 class="featured-title ${isRead ? 'is-read' : ''}">${a.title}</h2>
//         ${actionsHTML(a.id)}
//       </div>
//       <p class="featured-excerpt ${isRead ? 'is-read' : ''}">${a.excerpt}</p>
//       <div class="article-footer">
//         <span class="source-name">${a.source}</span>
//         <span class="dot">&middot;</span>
//         <span class="author-name">${a.author}</span>
//         <button class="read-full">Read full ${SVG.arrowRight}</button>
//       </div>
//     </div>`;
// }

// function rowHTML(a, i) {
//   const isRead  = S.readIds.has(a.id);
//   const isSaved = S.savedIds.has(a.id);
//   const slug    = TAG_SLUG[a.tag] || 'css';
//   return `
//     <article class="article-row article-enter ${isRead ? 'is-read' : ''} ${isSaved ? 'is-saved' : ''}"
//              data-aid="${a.id}"
//              style="animation-delay:${i * 38}ms; --accent-line:var(--tag-${slug}-text)">
//       <div class="article-meta-col">
//         ${tagPillHTML(a.tag)}
//         <span class="small-date">${a.date}</span>
//         <span class="small-readtime">${a.readTime}</span>
//         <span class="saved-star">${SVG.savedSmall}</span>
//       </div>
//       <div class="article-content-col">
//         <div class="article-title-row">
//           <h3 class="article-title ${isRead ? 'is-read' : ''}">${a.title}</h3>
//           ${actionsHTML(a.id)}
//         </div>
//         <p class="article-excerpt ${isRead ? 'is-read' : ''}">${a.excerpt}</p>
//         <div class="article-byline">
//           <span class="source-name">${a.source}</span>
//           <span class="dot">&middot;</span>
//           <span class="author-name">${a.author}</span>
//           <button class="read-full" style="margin-left:auto">Read ${SVG.arrowRight}</button>
//         </div>
//       </div>
//     </article>`;
// }

// /* 
//    RENDER...
//     */
// function render() {
//   const activeList    = ARTICLES.filter(a => !S.dismissedIds.has(a.id));
//   const readCount     = activeList.filter(a => S.readIds.has(a.id)).length;
//   const savedCount    = S.savedIds.size;

//   /* Header counters */
//   const rc = document.getElementById('js-read-count');
//   rc.textContent = readCount > 0 ? `${readCount} / ${activeList.length} read` : '';

//   const sp = document.getElementById('js-saved-pill');
//   sp.textContent = `${savedCount} saved`;
//   sp.classList.toggle('visible', savedCount > 0);

//   const main = document.getElementById('js-main');

//     /* SAVED VIEW */
//   if (S.view === 'saved') {
//     const saved = getSaved();
//     let h = `
//       <button class="back-link" onclick="setView('all')">
//         <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
//         Back to feed
//       </button>
//       <div class="saved-view-header">
//         <h2><em>Saved</em> for Later</h2>
//         <p>${saved.length === 0 ? 'Your reading list is empty' : `${saved.length} article${saved.length !== 1 ? 's' : ''} bookmarked`}</p>
//       </div>`;
//     if (saved.length === 0) {
//       h += `<div class="empty-state">${SVG.bookmarkBig}<p>No bookmarks yet</p><small>Bookmark articles to save them for later</small></div>`;
//     } else {
//       saved.forEach((a, i) => { h += rowHTML(a, i); });
//     }
//     main.innerHTML = h;
//     return;
//   }

//                  /* FEED VIEW */
//   const displayed = getFiltered();
//   const allTags   = [...new Set(ARTICLES.map(a => a.tag))];
//   const showFeatured = S.view === 'all' && !S.tag && displayed.length > 0;
//   const featured  = showFeatured ? displayed[0] : null;
//   const listItems = showFeatured ? displayed.slice(1) : displayed;

//   let h = `
//     <div class="filter-bar">
//       <div class="tag-filters">
//         <button class="tag-filter-btn ${!S.tag ? 'active' : ''}" onclick="setTag(null)">All Tags</button>
//         ${allTags.map(t => `<button class="tag-filter-btn ${S.tag === t ? 'active' : ''}" onclick="setTag('${t}')">${t}</button>`).join('')}
//       </div>
//       <div class="controls-row">
//         <span class="article-count">${displayed.length} article${displayed.length !== 1 ? 's' : ''}${S.tag ? ' \u00b7 ' + S.tag : ''}</span>
//         <div class="control-buttons">
//           <div class="btn-group">
//             <button class="${S.view === 'all'    ? 'active' : ''}" onclick="setView('all')">All</button>
           
//             <button class="${S.view === 'saved'  ? 'active' : ''}" onclick="setView('saved')">Saved${savedCount > 0 ? `<span class="saved-badge-pill">${savedCount}</span>` : ''}</button>
//           </div>
//           <div class="btn-group">
//             <button class="${S.sort === 'newest' ? 'active' : ''}" onclick="setSort('newest')">NT</button>
//             <button class="${S.sort === 'oldest' ? 'active' : ''}" onclick="setSort('oldest')">OT</button>
//           </div>
//         </div>
//       </div>
//     </div>`;
//   //  <button class="${S.view === 'unread' ? 'active' : ''}" onclick="setView('unread')">Unread</button>
//   if (featured) {
//     h += featuredHTML(featured);
//     if (listItems.length > 0) {
//       h += `<div class="more-divider"><div class="more-divider-line"></div><span class="more-divider-text">More Spiritual Food For Thought</span><div class="more-divider-line"></div></div>`;
//     }
//   }

//   if (displayed.length === 0) {
//     h += `<div class="empty-state"><p>Nothing here</p><small>${S.view === 'unread' ? 'All caught up' : 'Try a different filter'}</small></div>`;
//   } else {
//     listItems.forEach((a, i) => { h += rowHTML(a, i); });
//   }

//   main.innerHTML = h;
// }

// /* 
//    THEME...
//     */
// function applyTheme() {
//   const sys = window.matchMedia('(prefers-color-scheme: dark)').matches;
//   const dark = S.theme === 'dark' || (S.theme === 'system' && sys);
//   document.documentElement.classList.toggle('dark', dark);
// }

// document.getElementById('js-theme').addEventListener('click', () => {
//   S.theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
//   localStorage.setItem('tf_theme', S.theme);
//   applyTheme();
// });

// document.getElementById('js-home').addEventListener('click', () => { S.tag = null; setView('all'); });
// document.getElementById('js-saved-pill').addEventListener('click', () => setView('saved'));

// /* 
//    READING PROGRESS...
//     */
// window.addEventListener('scroll', () => {
//   const h = document.documentElement.scrollHeight - window.innerHeight;
//   document.getElementById('progress-bar').style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
// }, { passive: true });

// /* 
//    INIT...
//     */
// document.getElementById('js-date').textContent = new Date().toLocaleDateString('en-US', {
//   weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
// });

// applyTheme();
// render();

/********
   GLOSSARY...
    *******/
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const sections = document.querySelectorAll('.letter-group');
  const noResults = document.getElementById('no-results');
  const nav = document.querySelector('.alphabet-index');

  // 1. Live Search Filter
  function filterEntries() {
    const query = searchInput.value.toLowerCase().trim();
    let anyVisible = false;

    sections.forEach((sec) => {
      let hasMatch = false;
      sec.querySelectorAll('.entry-row').forEach((row) => {
        const match = row.textContent.toLowerCase().includes(query);
        row.style.display = match ? '' : 'none';
        if (match) hasMatch = true;
      });
      sec.style.display = hasMatch ? '' : 'none';
      if (hasMatch) anyVisible = true;
    });

    noResults.hidden = anyVisible;
  }

  searchInput.addEventListener('input', filterEntries);

  // 2. Smooth Jump & Gentle Warm Highlight
  nav.addEventListener('click', (e) => {
    if (e.target.tagName !== 'A') return;
    e.preventDefault();

    if (searchInput.value) {
      searchInput.value = '';
      filterEntries();
    }

    const target = document.querySelector(e.target.getAttribute('href'));
    if (!target) return;

    window.scrollTo({ top: target.offsetTop - 32, behavior: 'smooth' });

    target.querySelector('h2').animate(
      [{ color: '#222621', backgroundColor: '#efece6' }, { color: '#849181', backgroundColor: 'transparent' }],
      { duration: 800, easing: 'ease-out' }
    );
  });

  // 3. Auto-disable unused letters
  nav.querySelectorAll('a').forEach((link) => {
    if (!document.querySelector(link.getAttribute('href'))) link.classList.add('disabled');
  });
});
