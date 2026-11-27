---
layout: archive
title: "Publications"
permalink: /publications/
description: "Publications and preprints by Zhaofeng Luo on physics simulation, GPU contact solvers, MPM, and robotic manipulation."
author_profile: false
page_kind: publications
page_intro: "Papers, manuscripts, and open-source resources in physics simulation, graphics, and robotics."
---

<section class="publication-section" aria-labelledby="published-papers">
  <h2 id="published-papers">Published Papers</h2>
  {% for post in site.publications reversed %}
    {% unless post.resource %}
      {% unless post.publication_status %}
        {% include publication-card.html publication=post %}
      {% endunless %}
    {% endunless %}
  {% endfor %}
</section>

<section class="publication-section" aria-labelledby="preprints-manuscripts">
  <h2 id="preprints-manuscripts">Preprints &amp; Manuscripts</h2>
  {% for post in site.publications reversed %}
    {% unless post.resource %}
      {% if post.publication_status %}
        {% include publication-card.html publication=post %}
      {% endif %}
    {% endunless %}
  {% endfor %}
</section>

<section class="publication-section" aria-labelledby="software-educational-resources">
  <h2 id="software-educational-resources">Software and Educational Resources</h2>
  {% for post in site.publications reversed %}
    {% if post.resource %}
      {% include publication-card.html publication=post %}
    {% endif %}
  {% endfor %}
</section>
