---
layout: home
title: Home
---
{::nomarkdown}
<div class="layout">
  <div class="side">
    <div class="identity">
      <span class="portrait"><img src="/images/portrait.jpg" width="104" height="104" alt="Atharva Bhagwat"></span>
      <h1>Atharva Bhagwat</h1>
    </div>
    <div class="subtitle">Ph.D. Student, <a href="https://www.cellbiology.pitt.edu/cmsb" target="_blank" rel="noopener">CMSB Program at University of Pittsburgh</a></div>
    <div class="bio">
      <p>I am a PhD student in the labs of <a class="cv-pi" href="https://jishnulab.org/">Dr. Jishnu Das</a> and <a class="cv-pi" href="https://zhanglab.pitt.edu/">Dr. Lianghui Zhang</a>.</p>
      <p>I am interested in <b>computational systems biology</b>, with a focus on developing computational methods for <b class="cv-vis">spatial transcriptomics</b> and <b class="cv-vis">single-cell data</b> to study cellular dynamics and changes in tissue microenvironments with disease. My long-term goal is to build interpretable, data-driven methods that reveal how immune and tissue-level processes drive disease and point toward new therapeutic targets.</p>
    </div>
    <div class="social">
      <a href="mailto:{{ site.author.email }}" aria-label="Email Atharva" data-hint="Email"><i data-icon="mail"></i></a>
      <a href="https://scholar.google.com/citations?user=SczV-GUAAAAJ&amp;hl=en" aria-label="Google Scholar" data-hint="Google Scholar"><i data-icon="cap"></i></a>
      <a href="https://github.com/atharva-bhagwat" aria-label="GitHub" data-hint="GitHub"><i data-icon="github"></i></a>
      <a href="https://www.linkedin.com/in/atharva-bhagwat" aria-label="LinkedIn" data-hint="LinkedIn"><i data-icon="linkedin"></i></a>
      <a href="https://cmsb.pitt.edu/people/atharva-bhagwat" aria-label="CMSB profile" data-hint="CMSB profile"><i data-icon="badge"></i></a>
      <a class="cv" href="/cv.pdf" target="_blank" rel="noopener">CV <i data-icon="external"></i></a>
    </div>
  </div>

  <main>
    <div id="sections">
      <nav aria-label="Portfolio">
        <a href="#research" aria-current="page">Research</a>
        <a href="#writing">Writing</a>
        <a href="#about">About</a>
      </nav>
      <div class="views" role="group" aria-label="Research layout" hidden>
        <button aria-label="Gallery view" data-hint="Gallery view" aria-pressed="true" data-view="gallery"><i data-icon="grid"></i></button>
        <button aria-label="Publication list" data-hint="Publication list" aria-pressed="false" data-view="list"><i data-icon="list"></i></button>
        <button class="switch-view" aria-controls="papers"></button>
      </div>
    </div>

    <section data-page="research" aria-label="Research">
      <div id="papers" class="gallery"></div>
      {% assign journal = site.data.publications | where: "type", "journal" %}
      <noscript>
        <ul>
          {% for pub in journal %}
          <li><a href="{{ pub.url }}">{{ pub.title }}</a>, {{ pub.venue }}, {{ pub.year }}</li>
          {% endfor %}
        </ul>
      </noscript>
      <script type="application/json" id="studies-data">{{ journal | jsonify }}</script>
      <div class="research-foot">
        <a class="link" href="https://scholar.google.com/citations?user=SczV-GUAAAAJ&amp;hl=en">Google Scholar <i data-icon="external"></i></a>
      </div>
    </section>

    <section data-page="writing" aria-label="Writing" hidden>
      {% for article in site.data.articles %}
      {% if article.featured or article.home %}
      <a class="essay" href="{{ article.url }}">
        <time>{{ article.year }}</time>
        <div><h2>{{ article["feature-title"] }}</h2><p>{{ article["feature-description"] }}</p></div>
        <i data-icon="external"></i>
      </a>
      {% endif %}
      {% endfor %}
    </section>

    <section data-page="about" aria-label="About Atharva" hidden>
      <div class="about-text">
        <div class="contact"><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
          <button data-copy="{{ site.author.email }}" aria-label="Copy email address" data-hint="Copy email"><i data-icon="copy"></i></button>
        </div>
      </div>

      <div class="history">
        <h2>Education</h2>
        <div>
          {% for edu in site.data.education %}
          <p><small>{{ edu.years }} {{ edu["years-extra"] }}</small><b>{{ edu.degree }}</b>{% if edu["institution-url"] %}<a href="{{ edu["institution-url"] }}">{{ edu.institution }}</a>{% else %}{{ edu.institution }}{% endif %} · {{ edu.location }}{% if edu.advisors %}<small class="advisors">Advisors: {% for adv in edu.advisors %}<a href="{{ adv.url }}">{{ adv.name }}</a>{% unless forloop.last %}, {% endunless %}{% endfor %}</small>{% endif %}</p>
          {% endfor %}
        </div>

        <h2>Experience</h2>
        <div>
          {% for job in site.data.experiences %}
          <p><small>{{ job.year }}</small><b>{{ job.position }}</b>{% if job["institution-url"] %}<a href="{{ job["institution-url"] }}">{{ job.institution }}</a>{% else %}{{ job.institution }}{% endif %} · {{ job.location }}</p>
          {% endfor %}
        </div>

        <h2>Beyond the papers</h2>
        <div>
          {% assign posters = site.data.publications | where: "type", "poster" %}
          {% for poster in posters %}
          <p><small>{{ poster.year }} · Poster</small><b>{{ poster.title }}</b>{{ poster.venue }}</p>
          {% endfor %}
          {% for mentoring in site.data.mentoring %}
          <p><small>{{ mentoring.year }} · Mentoring</small><b>{{ mentoring.role }}, {{ mentoring.organization }}</b>{{ mentoring.description }}</p>
          {% endfor %}
          {% for award in site.data.awards %}
          <p><small>{{ award.year }} · Award</small><b>{{ award.name }}</b>{% if award["slides-pdf"] %}<a href="/{{ award["slides-pdf"] | remove: "../" }}">{{ award.description }} ↗</a>{% else %}{{ award.description }}{% endif %}</p>
          {% endfor %}
        </div>
      </div>
    </section>
  </main>
</div>
{:/}
