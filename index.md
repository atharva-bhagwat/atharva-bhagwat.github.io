---
layout: home
title: Home
---

<div id="intro-wrapper" class="l-text">
    <div id="intro-title-wrapper">
        <div id="intro-image-wrapper">
            <img id="intro-image" src="/images/portrait.jpg">
        </div>
        <div id="intro-title-text-wrapper">
            <h1 id="intro-title">Atharva Bhagwat</h1>
            <div id="intro-subtitle">Ph.D. Student, <a id='intro-subtitle-a' href="https://www.cellbiology.pitt.edu/cmsb" target='_blank'>CMSB Program at University of Pittsburgh</a></div>
            <div class="cv-image-links-wrapper">
                <div class="cv-image-links">
                    {% for link in site.data.social-links %}
                    {% if link.cv-group == 1 %}
                    {% include cv-social-link.html link=link %}
                    {% endif %}
                    {% endfor %}
                </div>
                <div class="cv-image-links">
                    {% for link in site.data.social-links %}
                    {% if link.cv-group == 2 %}
                    {% include cv-social-link.html link=link %}
                    {% endif %}
                    {% endfor %}
                </div>
            </div>
        </div>
    </div>

    <div id="everything-else" class="l-middle">
        <a href="{{ site.url }}/articles"><div><i class="fa fa-newspaper icon icon-right-space"></i>Articles</div></a>
        <a href="{{ site.url }}/everything-else"><div><i class="fa fa-ellipsis-h icon icon-right-space"></i>Everything else</div></a>
    </div>

    <div style="font-size: 1rem">
        <div>
        I am a PhD student in the <b><span class="cv-vis">Cell Molecular and Systems Biology (CMSB) Program at the University of Pittsburgh</span></b>, in the labs of <a href="https://jishnulab.org">Jishnu Das, PhD</a> and <a href="https://zhanglab.pitt.edu">Lianghui Zhang, PhD, MD</a>.
        </div>
        <div>
        <b>Research interests.</b> I am interested in computational systems biology with a focus on developing computational methods for spatial transcriptomics and single-cell data to study cellular dynamics and changes in tissue microenvironments with disease. My long-term goal is to build interpretable, data-driven methods that reveal how immune and tissue-level processes drive disease and point toward new therapeutic targets.
        </div>
    </div>
</div>

<hr class="l-page home-hr">

## Education

{::nomarkdown}
{% for degree in site.data.education %}
{% include cv/degree.html degree=degree %}
{% endfor %}
{:/}

## Work Experience

{::nomarkdown}
{% for experience in site.data.experiences %}
{% include cv/experience.html experience=experience %}
{% endfor %}
{:/}

## Publications

{::nomarkdown}
{% assign selectedBoolForBibtex = false %}

{% assign journal = site.data.publications | where: 'type', "journal" %}
{% for pub in journal %}
{% include cv/publication.html pub=pub selectedBoolForBibtex=selectedBoolForBibtex %}
{% endfor %}
{:/}

## Posters

{::nomarkdown}
{% assign selectedBoolForBibtex = false %}

{% assign journal = site.data.publications | where: 'type', "poster" %}
{% for pub in journal %}
{% include cv/publication.html pub=pub selectedBoolForBibtex=selectedBoolForBibtex %}
{% endfor %}
{:/}

## Awards

{::nomarkdown}
{% for award in site.data.awards %}
{% include cv/award.html award=award %}
{% endfor %}
{:/}

## Mentoring

{::nomarkdown}
{% for mentoring in site.data.mentoring %}
{% include cv/mentoring.html mentoring=mentoring %}
{% endfor %}
{:/}

[cv]: {{ site.url }}/cv.pdf "My CV."