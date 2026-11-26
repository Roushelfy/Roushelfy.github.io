---
layout: archive
title: "Publications"
permalink: /publications/
description: "Publications and preprints by Zhaofeng Luo on physics simulation, GPU contact solvers, MPM, and robotic manipulation."
author_profile: true
---

## Published Papers

{% for post in site.publications reversed %}
  {% unless post.resource %}
    {% unless post.publication_status %}
      {% include archive-single.html %}
    {% endunless %}
  {% endunless %}
{% endfor %}

## Preprints & Manuscripts

{% for post in site.publications reversed %}
  {% if post.publication_status and post.resource != true %}
    {% include archive-single.html %}
  {% endif %}
{% endfor %}

## Software and Educational Resources

{% for post in site.publications reversed %}
  {% if post.resource %}
    {% include archive-single.html %}
  {% endif %}
{% endfor %}
