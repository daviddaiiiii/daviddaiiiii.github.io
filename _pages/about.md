---
layout: homepage
permalink: /
title: "Gaole Dai (David) | AI for the life sciences"
excerpt: "Gaole Dai is a PhD candidate at Peking University working on AI for the life sciences, representation learning, and NeuroAI."
redirect_from:
  - /about/
  - /about.html
---

<section class="hero" id="about-me" aria-labelledby="intro-title">
  <div class="hero-copy">
    <p class="eyebrow">Research · Peking University</p>
    <h1 id="intro-title">Gaole Dai<span class="hero-period">.</span></h1>
    <p class="hero-subtitle">AI for the life sciences</p>
    <p>I’m Gaole Dai (David), a PhD candidate in computer science at <a href="https://idm.pku.edu.cn/">Peking University’s National Engineering Research Center of Visual Technology</a>, advised by <a href="https://cs.pku.edu.cn/info/1086/1735.htm">Shanghang Zhang</a> and <a href="https://idm.pku.edu.cn/info/1017/1040.htm">Tiejun Huang</a>. I expect to graduate in 2027. I earned my BSc in biology with distinction from the University of Toronto.</p>
    <p>I develop AI methods for biological imaging and phenotypic analysis, and use scientific data to study how models learn and represent information.</p>
    <div class="hero-actions">
      <a href="#-publications" class="primary-action">Explore publications <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2.5v10m-4-4 4 4 4-4"/></svg></a>
      <a href="mailto:{{ site.author.email }}">Email</a>
      <a href="{{ site.author.googlescholar }}">Google Scholar</a>
      <a href="https://github.com/{{ site.author.github }}">GitHub</a>
    </div>
    <p id="scholar-summary" hidden><span id="total_cit"></span> citations on Google Scholar <time id="scholar-updated" hidden></time></p>
  </div>
  <figure class="portrait">
    <img src="{{ '/images/avatar.webp' | relative_url }}" width="900" height="627" alt="Portrait of Gaole Dai" fetchpriority="high">
    <figcaption>Beijing, China</figcaption>
  </figure>
</section>

<section class="research-note" aria-labelledby="research-heading">
  <p class="eyebrow">Research focus</p>
  <h2 id="research-heading">Representation learning and biological phenotypes</h2>
  <p>First author in <em>Nature Computational Science</em>, <em>Nature Methods</em>, ICLR, NeurIPS, and ICML.</p>
  <p>I’m interested in scientific AI and NeuroAI, and welcome conversations about research and collaboration.</p>
</section>

<h2 id="-publications">Publications</h2>

<div id="publications-wrapper">
  <p class="author-key">★ First or equal contribution · ✉ Corresponding author. Lead Authorship includes first student author roles.</p>
  <div id="filter-container" class="filters" role="group" aria-label="Filter publications" hidden></div>
  <p id="publication-status" class="publication-status" aria-live="polite"></p>

  <div class='paper-box' data-tags="Corresponding Author, AI for Life Science, Knowledge Distillation, CCF-A">
    <div class='paper-box-image'>
      <div class="badge">ACM MM 2026 Poster</div>
      <img loading="lazy" decoding="async" src="{{ '/images/tied.webp' | relative_url }}" alt="TIED-MedSAM2 method overview">
    </div>
    <div class='paper-box-text'>
      <h3>TIED-MedSAM2: Test-time Inference Enhancement and Distillation for Prompt-Efficient 3D Medical Segmentation</h3>
      <div class="authors">Liyuqiu Huang ★, <span class="author-name">Gaole Dai</span> ✉</div>
      <div class="venue">ACM International Conference on Multimedia (ACM MM 2026)</div>
      <div class="links"><a href="https://doi.org/10.1145/3767308.3835515" class="btn-accent">Paper</a></div>
    </div>
  </div>

  <div class='paper-box' data-tags="Knowledge Distillation, CCF-A, JCR-Q1">
    <div class='paper-box-image'>
      <div class="badge">TPAMI</div>
      <img loading="lazy" decoding="async" src="{{ '/images/freekd+.png' | relative_url }}" alt="FreeKD+ Overview">
    </div>
    <div class='paper-box-text'>
      <h3>FreeKD+: A Frequency Knowledge Distillation Framework for Dense Prediction</h3>
      <div class="authors">Yuan Zhang ★, Tao Huang, <span class="author-name">Gaole Dai</span>, Jiaming Liu, Wenzhao Zheng, Jiwen Lu, Shanghang Zhang ✉</div>
      <div class="venue">IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI, 2026)</div>
      <div class="links">
        <a href="https://doi.org/10.1109/TPAMI.2026.3693362" class="btn-accent">Paper</a>
      </div>
    </div>
  </div>

  <div class='paper-box' data-tags="Lead Authorship, Representation Learning, NeuroAI, CCF-A">
    <div class='paper-box-image'>
      <div class="badge">ICLR 2026 Poster</div>
      <img loading="lazy" decoding="async" src="{{ '/images/spikegen.webp' | relative_url }}" alt="SpikeGen Overview">
    </div>
    <div class='paper-box-text'>
      <h3>SpikeGen: Decoupled “Rods and Cones” Visual Representation Processing with Latent Generative Framework</h3>
      <div class="authors"><span class="author-name">Gaole Dai</span> ★, Menghang Dong ★, Rongyu Zhang ★, Ruichuan An, Tiejun Huang ✉, Shanghang Zhang ✉</div>
      <div class="venue">International Conference on Learning Representations (ICLR 2026)</div>
      <div class="links">
        <a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/5d54d2df6ec8f7b920aa0fec9a6d1b2e-Abstract-Conference.html" class="btn-accent">Paper</a>
        <a href="https://github.com/daviddaiiiii/SpikeGen" class="btn-accent">Code</a>
      </div>
    </div>
  </div>

  <div class='paper-box' data-tags="Robotics, NeuroAI, CCF-A">
    <div class='paper-box-image'>
      <div class="badge">ICLR 2026 Poster</div>
      <img loading="lazy" decoding="async" src="{{ '/images/spikepingpong.png' | relative_url }}" alt="SpikePingpong Overview">
    </div>
    <div class='paper-box-text'>
      <h3>Spike Vision-based Fast-Slow Pingpong Robot System</h3>
      <div class="authors">Hao Wang ★, Chengkai Hou ★, Xianglong Li ★, Yankai Fu, Chenxuan Li, Ning Chen, <span class="author-name">Gaole Dai</span>, Jiaming Liu, Tiejun Huang, Shanghang Zhang ✉</div>
      <div class="venue">International Conference on Learning Representations (ICLR 2026)</div>
      <div class="links">
        <a href="https://openreview.net/forum?id=d08yOXs1Dl" class="btn-accent">Paper</a>
        <a href="https://github.com/PKUHaoWang/SpikePingpong" class="btn-accent">Code</a>
      </div>
    </div>
  </div>

  <div class='paper-box' data-tags="Lead Authorship, NeuroAI, Transfer Learning, Oral, CCF-A">
    <div class='paper-box-image'>
      <div class="badge">AAAI 2026 Oral</div>
      <img loading="lazy" decoding="async" src="{{ '/images/moase.png' | relative_url }}" alt="MoASE method overview">
    </div>
    <div class='paper-box-text'>
      <h3>Decomposing the Neurons: Activation Sparsity via Mixture of Experts for Continual Test Time Adaptation</h3>
      <div class="authors">Rongyu Zhang ★, Aosong Cheng ★, Yulin Luo ★, <span class="author-name">Gaole Dai</span> ★, Huanrui Yang, Jiaming Liu, Ran Xu, Li Du, Yuan Du ✉, Yanbing Jiang, Shanghang Zhang ✉</div>
      <div class="venue">AAAI Conference on Artificial Intelligence (AAAI 2026)</div>
      <div class="links">
        <a href="https://doi.org/10.1609/aaai.v40i42.40922" class="btn-accent">Paper</a>
        <a href="https://github.com/RoyZry98/MoASE-Pytorch" class="btn-accent">Code</a>
      </div>
    </div>
  </div>

  <div class='paper-box' data-tags="Robotics, NeuroAI, CCF-A">
    <div class='paper-box-image'>
      <div class="badge">AAAI 2026 Poster</div>
      <img loading="lazy" decoding="async" src="{{ '/images/mole-vla.png' | relative_url }}" alt="MOLE-VLA Overview">
    </div>
    <div class='paper-box-text'>
      <h3>MoLe-VLA: Dynamic Layer-skipping Vision Language Action Model via Mixture-of-Layers for Efficient Robot Manipulation</h3>
      <div class="authors">Rongyu Zhang ★, Menghang Dong ★, Yuan Zhang, Liang Heng, Xiaowei Chi, <span class="author-name">Gaole Dai</span>, Li Du, Yuan Du ✉, Shanghang Zhang ✉</div>
      <div class="venue">AAAI Conference on Artificial Intelligence (AAAI 2026)</div>
      <div class="links">
        <a href="https://arxiv.org/pdf/2503.20384" class="btn-accent">Paper</a>
        <a href="https://github.com/RoyZry98/MoLe-VLA-Pytorch/" class="btn-accent">Code</a>
      </div>
    </div>
  </div>

  <div class='paper-box' data-tags="Lead Authorship, AI for Life Science, Representation Learning, JCR-Q1">
    <div class='paper-box-image'>
      <div class="badge">Nature Computational Science</div>
      <img loading="lazy" decoding="async" src="{{ '/images/inif.png' | relative_url }}" alt="INIF Overview">
    </div>
    <div class='paper-box-text'>
      <h3>Implicit neural image field for biological microscopy image compression</h3>
      <div class="authors"><span class="author-name">Gaole Dai</span> ★, Rongyu Zhang, Qingpo Wuwu, Cheng-Ching Tseng, Yu Zhou, Shaokang Wang, Siyuan Qian, Ming Lu, Ali Ata Tuz, Matthias Gunzer, Tiejun Huang ✉, Jianxu Chen ✉, Shanghang Zhang ✉</div>
      <div class="venue">Nature Computational Science (2025)</div>
      <div class="links">
        <a href="https://www.nature.com/articles/s43588-025-00889-4" class="btn-accent">Paper</a>
        <a href="https://github.com/PKU-HMI/INIF" class="btn-accent">Code</a>
      </div>
    </div>
  </div>

  <div class='paper-box' data-tags="Lead Authorship, AI for Life Science, Representation Learning, Spotlight, CCF-A">
    <div class='paper-box-image'>
      <div class="badge">NeurIPS 2025 Spotlight</div>
      <img loading="lazy" decoding="async" src="{{ '/images/orochi.webp' | relative_url }}" alt="Orochi Overview">
    </div>
    <div class='paper-box-text'>
      <h3>Orochi: Versatile Biomedical Image Processor</h3>
      <div class="authors"><span class="author-name">Gaole Dai</span> ★, Chenghao Zhou ★, Yu Zhou ★, Rongyu Zhang, Yuan Zhang, Chengkai Hou, Tiejun Huang, Jianxu Chen ✉, Shanghang Zhang ✉</div>
      <div class="venue">Annual Conference on Neural Information Processing Systems (NeurIPS 2025)</div>
      <div class="links">
        <a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/14b15e3676b060fb8fcc94eddadd0710-Abstract-Conference.html" class="btn-accent">Paper</a>
        <a href="https://github.com/daviddaiiiii/Orochi-Versatile-Biomedical-Image-Processor" class="btn-accent">Code</a>
      </div>
    </div>
  </div>

  <div class='paper-box' data-tags="Transfer Learning, Unified Model, CCF-A">
    <div class='paper-box-image'>
      <div class="badge">NeurIPS 2025 Poster</div>
      <img loading="lazy" decoding="async" src="{{ '/images/unictoken.webp' | relative_url }}" alt="UniCToken Overview">
    </div>
    <div class='paper-box-text'>
      <h3>UniCTokens: Boosting Personalized Understanding and Generation via Unified Concept Tokens</h3>
      <div class="authors">Ruichuan An ★, Sihan Yang ★, Renrui Zhang, Zijun Shen, Ming Lu, <span class="author-name">Gaole Dai</span>, Hao Liang, Ziyu Guo, Shilin Yan, Yulin Luo, Bocheng Zou, Chaoqun Yang, Wentao Zhang ✉</div>
      <div class="venue">Annual Conference on Neural Information Processing Systems (NeurIPS 2025)</div>
      <div class="links">
        <a href="https://arxiv.org/pdf/2505.14671" class="btn-accent">Paper</a>
        <a href="https://github.com/arctanxarc/UniCTokens" class="btn-accent">Code</a>
      </div>
    </div>
  </div>

  <div class='paper-box' data-tags="Lead Authorship, Transfer Learning, NeuroAI, CCF-A">
    <div class='paper-box-image'>
      <div class="badge">ICML 2025 Poster</div>
      <img loading="lazy" decoding="async" src="{{ '/images/san.png' | relative_url }}" alt="SAN Overview">
    </div>
    <div class='paper-box-text'>
      <h3>SAN: Hypothesizing Long-Term Synaptic Development and Neural Engram Mechanism in Scalable Model's Parameter-Efficient Fine-Tuning</h3>
      <div class="authors"><span class="author-name">Gaole Dai</span> ★, Chun-Kai Fan ★, Yiming Tang, Zhi Zhang, Yuan Zhang, Yulu Gan, Qizhe Zhang, Cheng-Ching Tseng, Shanghang Zhang ✉, Tiejun Huang ✉</div>
      <div class="venue">International Conference on Machine Learning (ICML 2025)</div>
      <div class="links">
        <a href="https://arxiv.org/pdf/2409.06706" class="btn-accent">Paper</a>
        <a href="https://github.com/daviddaiiiii/SAN-PEFT" class="btn-accent">Code</a>
      </div>
    </div>
  </div>

  <div class='paper-box' data-tags="Lead Authorship, AI for Life Science, JCR-Q1">
    <div class='paper-box-image'>
      <div class="badge">Nature Methods</div>
      <img loading="lazy" decoding="async" src="{{ '/images/gbai.png' | relative_url }}" alt="Illustration of multimodal models for bioimage analysis">
    </div>
    <div class='paper-box-text'>
      <h3 id="paper-nature-methods">Multimodal large language models for bioimage analysis</h3>
      <div class="authors">Shanghang Zhang ✉, <span class="author-name">Gaole Dai</span>, Tiejun Huang, Jianxu Chen ✉</div>
      <p class="role-label">First student author</p>
      <div class="venue">Nature Methods (2024)</div>
      <div class="links">
        <a href="https://www.nature.com/articles/s41592-024-02334-2" class="btn-accent">Paper</a>
      </div>
    </div>
  </div>
</div>

<h2 id="-news">News</h2>

- **Sep 2026:** Completed the Honor Scholar internship (辰星荣耀学者计划) with the AI for Brain group at Microsoft Research Asia (July–September 2026).
- **Jul 2026:** One paper was accepted to the 34th ACM International Conference on Multimedia (ACM MM 2026).
- **May 2026:** One paper was accepted by *IEEE Transactions on Pattern Analysis and Machine Intelligence* (TPAMI).
- **Jan 2026:** Two papers were accepted to the International Conference on Learning Representations (ICLR 2026).
- **Nov 2025:** Two papers were accepted to the AAAI Conference on Artificial Intelligence (AAAI 2026).
- **Oct 2025:** Invited talk at the 2nd AI for Science PhD Seminar, hosted by Peking University’s School of AI for Science in Shenzhen.
- **Sep 2025:** Two papers were accepted to the Annual Conference on Neural Information Processing Systems (NeurIPS 2025).
- **Jul 2025:** One paper was accepted by *Nature Computational Science*.
- **May 2025:** One paper was accepted to the International Conference on Machine Learning (ICML 2025).
- **Dec 2024:** Selected for the National Natural Science Foundation of China’s pilot research funding program for outstanding PhD students.
- **Jul 2024:** One paper was accepted in principle by *Nature Methods*.
- **Jan 2024:** Invited talk at the Dagstuhl Seminar on emerging issues in bioimaging AI publications and research.

<h2 id="-educations">Education</h2>

- *2022.09 - 2027 (expected)*: &nbsp;PhD Candidate in Computer Science, Peking University.
- *2018.09 - 2022.06*: &nbsp;Bachelor of Science in Biology, <span>with Distinction</span>, University of Toronto.

<h2 id="-awards">Awards</h2>

- *2025.01 - 2027.01*: &nbsp;Natural Science Foundation of China, Pilot Program of Research <span>Fund</span> for Excellent PhD Students, CNY 100,000 per year.
- *2022.06 - Present*: &nbsp;Chinese Government <span>Scholarship</span> for Excellent PhD Students
- *2023.09*: &nbsp;Silver place, Continual Test-Time Adaptation for Semantic Segmentation Challenge, International Conference on Computer Vision (ICCV 2023).

<h2 id="-talks">Talks</h2>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div class="badge">Shenzhen, China🇨🇳</div>
    <img loading="lazy" decoding="async" src="{{ '/images/ai4sseminar.png' | relative_url }}" alt="AI for Science PhD Seminar">
  </div>
  <div class='paper-box-text'>
    <h3>The 2nd AI for Science PhD Seminar</h3>
    <div class="venue">The School of AI for Science, Peking University Shenzhen Graduate School</div>
    <div class="links">
      <a href="https://news.pku.edu.cn/xwzh/265376c75bb14aab8ce2d652937bf202.htm" class="btn-accent">Event</a>
    </div>
  </div>
</div>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div class="badge">Dagstuhl, Germany🇩🇪</div>
    <img loading="lazy" decoding="async" src="{{ '/images/dagstuhl.webp' | relative_url }}" alt="Dagstuhl Seminar">
  </div>
  <div class='paper-box-text'>
    <h3>Dagstuhl Seminar: The Emerging Issues in Bioimaging AI Publications and Research</h3>
    <div class="venue">Schloss Dagstuhl, Leibniz Institute for Analytical Sciences (ISAS)</div>
    <div class="links">
      <a href="https://www.dagstuhl.de/en/seminars/seminar-calendar/seminar-details/24042" class="btn-accent">Event</a>
      <a href="https://drops.dagstuhl.de/storage/04dagstuhl-reports/volume14/issue01/24042/DagRep.14.1.90/DagRep.14.1.90.pdf" class="btn-accent">Paper</a>
    </div>
  </div>
</div>

<h2 id="-services">Academic Service</h2>

- *Journals*: &nbsp;Reviewer for <a href="https://www.nature.com/ncomms/" class="link-accent">Nature Communications</a>, <a href="https://www.ieee.org/membership-catalog/productdetail/showProductDetailPage.html?product=PER481-ELE" class="link-accent">IEEE Robotics and Automation Letters (RA-L)</a>.
- *Conferences*: &nbsp;Reviewer for the International Conference on Machine Learning (ICML), the Annual Conference on Neural Information Processing Systems (NeurIPS), the International Conference on Learning Representations (ICLR), and the AAAI Conference on Artificial Intelligence (AAAI).

<span id="-interships"></span>
<h2 id="-internships">Internships</h2>

- *2026.07 - 2026.09*: &nbsp;Honor Scholar (辰星荣耀学者计划), AI for Brain group, <a href="https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/" class="link-accent">Microsoft Research Asia (MSRA)</a>.
- *2024.08 - Present*: &nbsp;Research Intern, <a href="https://www.baai.ac.cn" class="link-accent">Beijing Academy of Artificial Intelligence (BAAI)</a>.
- *2024.01 - 2024.08*: &nbsp;Research Intern, <a href="https://www.intellif.com/" class="link-accent">Intellifusion Technology</a>.

<h2 id="-interests">Beyond research</h2>

I enjoy anime, games, music, illustration, fitness, and car culture. I share research updates and personal perspectives on [Xiaohongshu](https://www.xiaohongshu.com/user/profile/661ea8a20000000007007964) and post on [Instagram](https://www.instagram.com/chunnidvd/).

{% include footprints.html %}

<div class="blog-grid">
  <div class="blog-card">
    <div class="blog-card-image">
      <div class="blog-badge">My Favorite Anime Studio</div>
      <img loading="lazy" decoding="async" src="{{ '/images/kyoani.png' | relative_url }}" alt="Kyoto Animation">
    </div>
    <div class="blog-card-content">
      <div class="blog-title">Kyoto Animation</div>
      <div class="blog-description">K-On! makes me smile, and CLANNAD makes me cry. That’s why I love KyoAni.</div>
      <div class="blog-links">
        <a href="https://www.kyotoanimation.co.jp/en/" class="blog-link">
          Official site
        </a>
      </div>
    </div>
  </div>

  <div class="blog-card">
    <div class="blog-card-image">
      <div class="blog-badge">My Favorite Game</div>
      <img loading="lazy" decoding="async" src="{{ '/images/pokemon.png' | relative_url }}" alt="Pokémon Diamond, Pearl, and Platinum">
    </div>
    <div class="blog-card-content">
      <div class="blog-title">Pokémon Diamond, Pearl, and Platinum</div>
      <div class="blog-description">A favorite from my childhood.</div>
      <div class="blog-links">
        <a href="https://www.pokemon.com/us/pokemon-video-games" class="blog-link">
          Official site
        </a>
      </div>
    </div>
  </div>

  <div class="blog-card">
    <div class="blog-card-image">
      <div class="blog-badge">My Favorite Car Brand</div>
      <img loading="lazy" decoding="async" src="{{ '/images/benz.webp' | relative_url }}" alt="Mercedes-AMG">
    </div>
    <div class="blog-card-content">
      <div class="blog-title">Mercedes-Benz</div>
      <div class="blog-description">My first car was a Mercedes-AMG C 43. I spent many nights working on it, and those are some of my favorite memories.</div>
      <div class="blog-links">
        <a href="https://www.instagram.com/dvd4to?igsh=OXlsZnE2bnZhcWNu" class="blog-link">
          Instagram
        </a>
      </div>
    </div>
  </div>

  <div class="blog-card">
    <div class="blog-card-image">
      <div class="blog-badge">My Favorite Artist</div>
      <img loading="lazy" decoding="async" src="{{ '/images/macmiller.png' | relative_url }}" alt="Mac Miller">
    </div>
    <div class="blog-card-content">
      <div class="blog-title">Mac Miller</div>
      <div class="blog-description">It’s hard to pick a favorite across genres, but Mac Miller is the first artist who comes to mind.</div>
      <div class="blog-links">
        <a href="https://www.macmillerswebsite.com/" class="blog-link">
          Official site
        </a>
      </div>
    </div>
  </div>
</div>

<h2 id="-bond">People</h2>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div class="badge">My Friends</div>
    <img loading="lazy" decoding="async" src="{{ '/images/friends.png' | relative_url }}" alt="Academic friends">
  </div>
  <div class='paper-box-text'>
    <div class="venue">My academic friends include
      <a href="https://yuanzhang.cc/" class="link-accent">Yuan Zhang</a>,
      <a href="https://scholar.google.com/citations?hl=en&user=SgeV4NkAAAAJ" class="link-accent">Yulin Luo</a>,
      <a href="https://scholar.google.com/citations?hl=en&user=lQaJlDYAAAAJ" class="link-accent">Aosong Chen</a>,
      <a href="https://scholar.google.com/citations?hl=en&user=KAXu0vAAAAAJ" class="link-accent">Qingpo Wuwu</a>,
      <a href="https://scholar.google.com/citations?hl=en&user=TxeAbWkAAAAJ" class="link-accent">Chun-Kai Fan</a>,
      <a href="https://scholar.google.com/citations?hl=en&user=iXENYMYAAAAJ" class="link-accent">Chengkai Hou</a>,
      <a href="https://scholar.google.com/citations?hl=en&user=X2ekEX8AAAAJ" class="link-accent">Siyuan Qian</a>,
      <a href="https://scholar.google.com/citations?user=5JlrsxsAAAAJ&hl=zh-CN" class="link-accent">Hao Wang</a>,
      <a href="https://scholar.google.com/citations?user=Wrcer2IAAAAJ&hl=zh-CN" class="link-accent">Peidong Jia</a>,
      <a href="https://jiayueru.github.io/" class="link-accent">Yueru Jia</a>,
      <a href="https://arctanxarc.github.io/" class="link-accent">Ruichuan An</a>,
      Menghang Dong,
      and Cheng-Ching Tseng from PKU🇨🇳;
      Tianzhong Hou from BJMU🇨🇳;
      <a href="https://rongyu.me/" class="link-accent">Rongyu Zhang</a> from NJU🇨🇳;
      Xiaowei Chi from HKUST🇭🇰;
      <a href="https://scholar.google.com/citations?hl=en&user=7e3w2oAAAAAJ" class="link-accent">Yu Zhou</a> from ISAS🇩🇪;
      Zhi Zhang from UvA🇳🇱;
      Jianchen Zhao from UT (Japan);
      Qixin Ye from the University of Toronto.

    </div>
  </div>
</div>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div class="badge">My Mentors</div>
    <img loading="lazy" decoding="async" src="{{ '/images/mentor.png' | relative_url }}" alt="Research mentors">
  </div>
  <div class='paper-box-text'>
    <div class="venue">Besides my supervisors,
      Assistant Professor <a href="https://cs.pku.edu.cn/info/1086/1735.htm" class="link-accent">Shanghang Zhang</a> and
      Professor <a href="https://idm.pku.edu.cn/info/1017/1040.htm" class="link-accent">Tiejun Huang</a>,
      these mentors have influenced my academic taste:
      Dr. <a href="https://scholar.google.com/citations?user=HdolpOgAAAAJ&hl=en" class="link-accent">Jianxu Chen</a> and
      Professor <a href="https://sbms.bjmu.edu.cn/English/Faculty/PrincipalInvestigators/HAHE/Mo_Li.html" class="link-accent">Mo Li</a>.
    </div>
  </div>
</div>
