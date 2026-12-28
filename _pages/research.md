---
layout: page
title: research
permalink: /research/
description: AI-enabled digital health interventions for behaviour change and mental health, from development and evaluation to personalisation.
nav: true
nav_order: 1
research_cycle: true
---

<section class="study" aria-labelledby="example-title">
  <div class="study-head">
    <h2 id="example-title">Case study · Adolescent sleep</h2>
    <div class="stage-controls" hidden>
      <button type="button" aria-label="Previous stage">←</button>
      <span class="progress"></span>
      <button type="button" aria-label="Next stage">→</button>
    </div>
  </div>
  <ol aria-live="polite">
    {% for stage in site.data.stages %}
    <li id="{{ stage.id }}" tabindex="-1">
      <h3>{{ stage.question }}</h3>
      <div>
        <p>{{ stage.example }}</p>
        {% if stage.project %}<a href="{{ stage.project | relative_url }}">{{ stage.link }} →</a>{% endif %}
      </div>
    </li>
    {% endfor %}
  </ol>
</section>

<section class="research-themes" id="themes" aria-labelledby="themes-title">
  <h2 id="themes-title">Research themes</h2>
  {% for theme in site.data.research_themes %}
  {% assign projects = site.projects | where: 'research_theme', theme.id | sort: 'theme_order' %}
  <section class="theme-row" id="{{ theme.id }}" aria-labelledby="{{ theme.id }}-title">
    <div>
      <span class="theme-number" aria-hidden="true">0{{ forloop.index }}</span>
      <h3 id="{{ theme.id }}-title">{{ theme.title }}</h3>
      <p>{{ theme.description }}</p>
    </div>
    <ul class="theme-links">
      {% for project in projects %}
      {% if project.theme_links %}
      {% for link in project.theme_links %}
      <li><a href="{{ project.url | relative_url }}#{{ link.id }}">{{ link.label }}</a></li>
      {% endfor %}
      {% elsif project.supporting != true %}
      <li><a href="{{ project.url | relative_url }}">{{ project.theme_label }}</a></li>
      {% endif %}
      {% endfor %}
      {% assign supporting = projects | where: 'supporting', true %}
      {% if supporting.size > 0 %}
      <li class="supporting">Related work · {% for project in supporting %}<a href="{{ project.url | relative_url }}">{{ project.theme_label }}</a>{% unless forloop.last %} · {% endunless %}{% endfor %}</li>
      {% endif %}
    </ul>
  </section>
  {% endfor %}
</section>
