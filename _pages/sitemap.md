---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: false
page_intro: "Find pages, research projects, and publication records."
---
<section class="sitemap-section"><h2>Pages</h2><ul class="sitemap-list">
{% assign pages = site.pages | sort: 'title' %}{% for item in pages %}{% if item.title and item.sitemap != false and item.url != '/sitemap/' %}<li><a href="{{ item.url | relative_url }}">{{ item.title }}</a></li>{% endif %}{% endfor %}
</ul></section>
<section class="sitemap-section"><h2>Research</h2><ul class="sitemap-list">
{% assign projects = site.portfolio | sort: 'display_order' %}{% for item in projects %}<li><a href="{{ item.url | relative_url }}">{{ item.short_title | default: item.title }}</a></li>{% endfor %}
</ul></section>
<section class="sitemap-section"><h2>Publications and resources</h2><ul class="sitemap-list">
{% for item in site.publications reversed %}<li><a href="{{ item.url | relative_url }}">{{ item.title }}</a></li>{% endfor %}
</ul></section>
{% for collection in site.collections %}{% unless collection.label == 'portfolio' or collection.label == 'publications' %}{% if collection.docs.size > 0 %}<section class="sitemap-section"><h2>{{ collection.label | capitalize }}</h2><ul class="sitemap-list">{% for item in collection.docs %}{% if item.sitemap != false %}<li><a href="{{ item.url | relative_url }}">{{ item.title }}</a></li>{% endif %}{% endfor %}</ul></section>{% endif %}{% endunless %}{% endfor %}
<p class="site-small"><a href="{{ '/sitemap.xml' | relative_url }}">XML sitemap</a></p>
