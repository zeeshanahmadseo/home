/**
 * Zeeshan Ahmad - SEO Portfolio Vanilla JS
 * Handles mobile menu, dynamic year, FAQ accordion, blog search/filter/pagination,
 * and real contact form integration (Formspree + direct WhatsApp fallback).
 */
(function () {
  'use strict';

  // 1. Dynamic Copyright Year
  document.querySelectorAll('.current-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // 2. Mobile Navigation Toggle
  var mobileBtn = document.getElementById('mobile-menu-toggle');
  var navMenu = document.getElementById('primary-nav');
  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', function (e) {
      if (!navMenu.contains(e.target) && !mobileBtn.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. Accessible FAQ Accordion
  var faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        var q = openItem.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 4. Central blogs.json Loader (enhances static HTML fallback on blog.html & index.html)
  var blogGrid = document.getElementById('blog-posts-grid');
  var homeBlogGrid = document.getElementById('home-latest-blogs');
  var searchInput = document.getElementById('blog-search');
  var categoryContainer = document.getElementById('blog-categories');
  var loadMoreBtn = document.getElementById('load-more-blogs');
  var blogCountLabel = document.getElementById('blog-results-count');

  function formatDate(dateStr) {
    var d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderBlogCard(post) {
    var thumbnail = post.image
      ? '<a href="' + escapeHTML(post.url) + '" class="blog-thumb" aria-label="Read ' + escapeHTML(post.title) + '">' +
          '<img src="' + escapeHTML(post.image) + '" alt="' + escapeHTML(post.imageAlt || post.title) + '" width="1200" height="675" loading="lazy">' +
        '</a>'
      : '';
    return (
      '<article class="blog-card" data-category="' + escapeHTML(post.category) + '">' +
        thumbnail +
        '<div class="blog-body">' +
          '<div class="blog-meta">' +
            '<span class="blog-tag">' + escapeHTML(post.category) + '</span>' +
            '<time class="blog-date" datetime="' + escapeHTML(post.publishedDate) + '">' + formatDate(post.publishedDate) + '</time>' +
          '</div>' +
          '<h3><a href="' + escapeHTML(post.url) + '">' + escapeHTML(post.title) + '</a></h3>' +
          '<p>' + escapeHTML(post.excerpt) + '</p>' +
          '<a href="' + escapeHTML(post.url) + '" class="card-link">Read Full Article <span aria-hidden="true">&rarr;</span></a>' +
        '</div>' +
      '</article>'
    );
  }

  if (blogGrid || homeBlogGrid) {
    fetch('blogs.json')
      .then(function (res) {
        if (!res.ok) throw new Error('Failed to load blogs.json');
        return res.json();
      })
      .then(function (data) {
        var posts = (data && Array.isArray(data.posts)) ? data.posts : [];
        posts.sort(function (a, b) {
          return new Date(b.publishedDate) - new Date(a.publishedDate);
        });

        // Homepage latest 3 posts
        if (homeBlogGrid && posts.length > 0) {
          homeBlogGrid.innerHTML = posts.slice(0, 3).map(renderBlogCard).join('');
        }

        // Blog listing page with Search, Category Filter & Load More Pagination
        if (blogGrid && posts.length > 0) {
          var activeCategory = 'All';
          var searchQuery = '';
          var perPage = 6;
          var visibleCount = perPage;

          if (categoryContainer) {
            var categories = ['All'];
            posts.forEach(function (p) {
              if (p.category && categories.indexOf(p.category) === -1) {
                categories.push(p.category);
              }
            });
            categoryContainer.innerHTML = categories.map(function (cat) {
              var cls = cat === 'All' ? 'filter-btn active' : 'filter-btn';
              return '<button type="button" class="' + cls + '" data-cat="' + escapeHTML(cat) + '">' + escapeHTML(cat) + '</button>';
            }).join('');

            categoryContainer.addEventListener('click', function (e) {
              var btn = e.target.closest('.filter-btn');
              if (!btn) return;
              activeCategory = btn.getAttribute('data-cat');
              visibleCount = perPage;
              categoryContainer.querySelectorAll('.filter-btn').forEach(function (b) {
                b.classList.remove('active');
              });
              btn.classList.add('active');
              updateBlogList();
            });
          }

          if (searchInput) {
            searchInput.addEventListener('input', function () {
              searchQuery = searchInput.value.trim().toLowerCase();
              visibleCount = perPage;
              updateBlogList();
            });
          }

          if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', function () {
              visibleCount += perPage;
              updateBlogList();
            });
          }

          function updateBlogList() {
            var filtered = posts.filter(function (post) {
              var matchesCat = activeCategory === 'All' || post.category === activeCategory;
              var hay = (post.title + ' ' + post.excerpt + ' ' + post.category).toLowerCase();
              var matchesQuery = !searchQuery || hay.indexOf(searchQuery) !== -1;
              return matchesCat && matchesQuery;
            });

            if (blogCountLabel) {
              blogCountLabel.textContent = 'Showing ' + Math.min(visibleCount, filtered.length) + ' of ' + filtered.length + ' articles';
            }

            if (filtered.length === 0) {
              blogGrid.innerHTML = '<div class="card" style="grid-column:1/-1;text-align:center;"><h3>No matching articles found</h3><p>Try clearing your search term or selecting "All" categories.</p></div>';
              if (loadMoreBtn) loadMoreBtn.style.display = 'none';
              return;
            }

            blogGrid.innerHTML = filtered.slice(0, visibleCount).map(renderBlogCard).join('');
            if (loadMoreBtn) {
              loadMoreBtn.style.display = filtered.length > visibleCount ? 'inline-flex' : 'none';
            }
          }

          updateBlogList();
        }
      })
      .catch(function () {
        // Static HTML fallback remains visible if blogs.json cannot be fetched over file:// protocol
      });
  }

  // 5. Real Contact Form Submission (Formspree endpoint + Direct WhatsApp Prefill Option)
  var contactForm = document.getElementById('seo-contact-form');
  var formStatus = document.getElementById('form-status-msg');
  var whatsappSubmitBtn = document.getElementById('send-via-whatsapp');

  function getFormValues() {
    return {
      name: (document.getElementById('client-name') || {}).value || '',
      email: (document.getElementById('client-email') || {}).value || '',
      website: (document.getElementById('client-website') || {}).value || '',
      service: (document.getElementById('client-service') || {}).value || '',
      message: (document.getElementById('client-message') || {}).value || ''
    };
  }

  if (whatsappSubmitBtn && contactForm) {
    whatsappSubmitBtn.addEventListener('click', function () {
      var vals = getFormValues();
      if (!vals.name.trim() || !vals.message.trim()) {
        if (formStatus) {
          formStatus.className = 'form-status info';
          formStatus.textContent = 'Please enter at least your Name and Project Message before sending via WhatsApp.';
        }
        return;
      }
      var text =
        'Hi Zeeshan Ahmad, I would like an SEO consultation.%0A' +
        'Name: ' + encodeURIComponent(vals.name.trim()) + '%0A' +
        (vals.email.trim() ? 'Email: ' + encodeURIComponent(vals.email.trim()) + '%0A' : '') +
        (vals.website.trim() ? 'Website: ' + encodeURIComponent(vals.website.trim()) + '%0A' : '') +
        (vals.service ? 'Service: ' + encodeURIComponent(vals.service) + '%0A' : '') +
        'Message: ' + encodeURIComponent(vals.message.trim());
      window.open('https://wa.me/923262440501?text=' + text, '_blank', 'noopener,noreferrer');
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var endpoint = contactForm.getAttribute('action') || '';
      var vals = getFormValues();

      if (!endpoint || endpoint.indexOf('YOUR_FORMSPREE_ID') !== -1) {
        if (formStatus) {
          formStatus.className = 'form-status info';
          formStatus.innerHTML =
            '<strong>Email Endpoint Not Configured Yet:</strong> To enable direct email delivery on GitHub Pages, replace <code>YOUR_FORMSPREE_ID</code> in <code>contact.html</code> with your free Formspree form ID (see README.md). Meanwhile, click <strong>"Send Directly via WhatsApp"</strong> below to message Zeeshan Ahmad immediately with your entered details.';
        }
        return;
      }

      var submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Inquiry...';
      }

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(vals)
      })
        .then(function (response) {
          if (response.ok) {
            contactForm.reset();
            if (formStatus) {
              formStatus.className = 'form-status success';
              formStatus.textContent = 'Thank you! Your SEO inquiry has been sent to Zeeshan Ahmad. Expect a response shortly.';
            }
          } else {
            throw new Error('Submission failed');
          }
        })
        .catch(function () {
          if (formStatus) {
            formStatus.className = 'form-status info';
            formStatus.textContent = 'Could not send via email endpoint right now. Please click "Send Directly via WhatsApp" to connect with Zeeshan Ahmad immediately.';
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send SEO Inquiry';
          }
        });
    });
  }
})();
