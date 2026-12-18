---
layout: page
title: Projects
permalink: articles/
---
<div class="cover-wrapper cover-wrapper-list l-page">
    {% assign sortedArticles = site.data.articles | where: "featured", true %}
    {% for feature in sortedArticles %}
    {% include feature.html feature=feature %}
    {% endfor %}
</div>