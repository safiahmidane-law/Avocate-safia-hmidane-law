<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>الأستاذة صفية حميدان | محامية — قانون الأعمال والاستثمار والتحكيم</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@600;700&family=Cairo:wght@400;500;600;700&family=Cormorant+Garamond:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --navy: #0f2342;
      --navy-deep: #09162b;
      --slate: #4a5b73;
      --gold: #b8924a;
      --gold-light: #d6b676;
      --bg: #f8f9fb;
      --white: #ffffff;
      --border: #e2e7ef;
      --wa: #1fa855;
      --wa-dark: #15803d;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'Cairo', sans-serif; background-color: var(--bg); color: var(--navy); line-height: 1.75; }

    header {
      position: sticky; top: 0; z-index: 100;
      background: rgba(255, 255, 255, 0.97); backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
    }
    .nav-wrap {
      max-width: 1180px; margin: 0 auto; padding: 0.85rem 1.5rem;
      display: flex; align-items: center; justify-content: space-between; gap: 1rem;
    }
    .brand { display: flex; align-items: center; gap: 0.85rem; text-decoration: none; color: var(--navy); }
    .brand-text strong { display: block; font-size: 1rem; font-weight: 700; line-height: 1.25; }
    .brand-text span { display: block; font-size: 0.78rem; color: var(--slate); }

    .nav-right { display: flex; align-items: center; gap: 1.25rem; }
    nav { display: flex; align-items: center; gap: 1.2rem; }
    nav a { text-decoration: none; color: var(--navy); font-size: 0.92rem; font-weight: 600; transition: color 0.2s; }
    nav a:hover { color: var(--gold); }

    .lang-group { display: inline-flex; align-items: center; gap: 0.3rem; background: var(--bg); border: 1px solid var(--border); padding: 0.2rem; border-radius: 8px; }
    .lang-btn {
      border: none; background: transparent; color: var(--navy);
      padding: 0.3rem 0.65rem; border-radius: 6px; font-family: 'Cairo', sans-serif;
      font-size: 0.78rem; font-weight: 700; cursor: pointer; transition: all 0.2s;
    }
    .lang-btn.active { background: var(--navy); color: var(--gold-light); }

    .hero {
      background: linear-gradient(135deg, var(--navy-deep) 0%, var(--navy) 65%, #1a355e 100%);
      color: var(--white); padding: 4.5rem 1.5rem 4rem;
    }
    .hero-grid { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 2.4rem; align-items: center; }
    .badge { display: inline-block; border: 1px solid rgba(214, 182, 118, 0.55); color: var(--gold-light); padding: 0.28rem 0.85rem; border-radius: 999px; font-size: 0.82rem; margin-bottom: 1rem; }
    .hero h1 { font-family: 'Amiri', serif; font-size: clamp(2.1rem, 4vw, 3rem); line-height: 1.3; margin-bottom: 1rem; font-weight: 700; }
    .hero p { color: #dce4f0; font-size: 1.02rem; max-width: 58ch; margin-bottom: 1.7rem; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 0.85rem; }
    .btn-primary { background: var(--gold); color: var(--navy-deep); text-decoration: none; padding: 0.78rem 1.45rem; border-radius: 8px; font-weight: 700; font-size: 0.94rem; }
    .btn-primary:hover { background: var(--gold-light); }
    .btn-wa { background: var(--wa); color: var(--white); text-decoration: none; padding: 0.78rem 1.45rem; border-radius: 8px; font-weight: 700; font-size: 0.94rem; display: inline-flex; align-items: center; gap: 0.5rem; }
    .btn-wa:hover { background: var(--wa-dark); }
    .btn-outline { border: 1px solid rgba(255, 255, 255, 0.35); color: var(--white); text-decoration: none; padding: 0.78rem 1.45rem; border-radius: 8px; font-weight: 600; font-size: 0.94rem; }
    .btn-outline:hover { border-color: var(--gold-light); color: var(--gold-light); }

    .portrait-card {
      background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(214, 182, 118, 0.4);
      border-radius: 18px; padding: 1rem; text-align: center;
    }
    .portrait-card img.portrait {
      width: 100%; max-height: 410px; object-fit: cover; object-position: top;
      border-radius: 12px; display: block;
    }
    .portrait-meta {
      margin-top: 0.85rem; display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;
      text-align: start; padding: 0 0.25rem;
    }
    .portrait-meta strong { display: block; font-size: 0.96rem; color: var(--white); }
    .portrait-meta span { display: block; font-size: 0.8rem; color: var(--gold-light); }
    .portrait-meta .mini-logo { width: 38px; height: 38px; border-radius: 8px; flex-shrink: 0; }

    section { padding: 3.8rem 1.5rem; }
    .container { max-width: 1180px; margin: 0 auto; }
    .section-head { margin-bottom: 1.9rem; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 1rem; }
    .section-head span { color: var(--gold); font-size: 0.85rem; font-weight: 700; display: block; margin-bottom: 0.3rem; }
    .section-head h2 { font-family: 'Amiri', serif; font-size: 2rem; color: var(--navy); }

    .grid-3, .docs-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.35rem; }
    .card { background: var(--white); border: 1px solid var(--border); border-radius: 12px; padding: 1.55rem; transition: transform 0.2s, box-shadow 0.2s; display: flex; flex-direction: column; justify-content: space-between; }
    .card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(15, 35, 66, 0.08); }
    .card-tag { font-size: 0.78rem; font-weight: 700; color: var(--gold); margin-bottom: 0.35rem; }
    .card h3 { font-size: 1.08rem; margin-bottom: 0.5rem; color: var(--navy); }
    .card p { font-size: 0.9rem; color: var(--slate); margin-bottom: 1rem; }
    .doc-actions { display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: auto; }
    .doc-btn {
      text-decoration: none; font-size: 0.85rem; font-weight: 700; padding: 0.45rem 0.85rem;
      border-radius: 7px; border: 1px solid var(--navy); color: var(--navy); transition: all 0.2s;
    }
    .doc-btn:hover { background: var(--navy); color: var(--white); }
    .doc-btn.primary { background: var(--gold); border-color: var(--gold); color: var(--navy-deep); }

    .about-box { background: var(--white); border: 1px solid var(--border); border-radius: 14px; padding: 2rem; display: grid; grid-template-columns: 0.45fr 1.55fr; gap: 2rem; align-items: center; }
    .about-photo { width: 100%; height: 290px; object-fit: cover; object-position: top; border-radius: 12px; border: 1px solid var(--border); }
    .credentials { list-style: none; display: grid; gap: 0.65rem; margin-top: 1rem; }
    .credentials li { padding: 0.72rem 1rem; background: var(--bg); border-inline-start: 3px solid var(--gold); border-radius: 6px; font-size: 0.9rem; color: var(--navy); }

    .contact-card { background: var(--navy); color: var(--white); border-radius: 16px; padding: 2.3rem; display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 2rem; align-items: center; }
    .contact-card p { color: #d7e0ed; margin-top: 0.55rem; }
    .contact-links { margin-top: 1.2rem; display: flex; flex-wrap: wrap; gap: 0.75rem; }
    form { display: grid; gap: 0.8rem; }
    input, textarea { width: 100%; padding: 0.75rem 1rem; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.2); background: rgba(255, 255, 255, 0.08); color: var(--white); font-family: 'Cairo', sans-serif; font-size: 0.92rem; }
    input::placeholder, textarea::placeholder { color: #b7c4d6; }
    button[type="submit"] { background: var(--gold); color: var(--navy-deep); border: none; padding: 0.82rem; border-radius: 8px; font-family: 'Cairo', sans-serif; font-weight: 700; font-size: 0.95rem; cursor: pointer; }
    .form-status { font-size: 0.86rem; color: var(--gold-light); min-height: 1.2rem; }

    .wa-float {
      position: fixed; bottom: 20px; inset-inline-end: 20px; z-index: 200;
      background: var(--wa); color: var(--white); text-decoration: none;
      padding: 0.8rem 1.15rem; border-radius: 999px; font-weight: 700; font-size: 0.9rem;
      box-shadow: 0 10px 25px rgba(21, 128, 61, 0.35);
      display: inline-flex; align-items: center; gap: 0.55rem; transition: transform 0.2s, background 0.2s;
    }
    .wa-float:hover { transform: translateY(-2px); background: var(--wa-dark); }

    footer { background: var(--navy-deep); color: #b7c4d6; text-align: center; padding: 1.5rem; font-size: 0.85rem; }

    @media (max-width: 980px) {
      .hero-grid, .about-box, .contact-card, .grid-3, .docs-grid { grid-template-columns: 1fr; }
      nav { display: none; }
    }
  </style>
</head>
<body>
  <header>
    <div class="nav-wrap">
      <a class="brand" href="#top">
        <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-label="SH Logo">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#0f2342" stroke="#b8924a" stroke-width="1.8"/>
          <path d="M14 45L27 33L36 39L50 20" stroke="#d6b676" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M43 20H50V27" stroke="#d6b676" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="32" y="27" text-anchor="middle" fill="#ffffff" font-family="Cormorant Garamond, Georgia, serif" font-size="19" font-weight="700" letter-spacing="2">SH</text>
          <line x1="15" y1="50" x2="49" y2="50" stroke="#b8924a" stroke-width="1.2"/>
        </svg>
        <div class="brand-text">
          <strong data-i18n="name">الأستاذة صفية حميدان</strong>
          <span data-i18n="bar">محامية بهيئة المحامين بالدار البيضاء</span>
        </div>
      </a>
      <div class="nav-right">
        <nav>
          <a href="#services" data-i18n="nav_services">التخصصات</a>
          <a href="#documents" data-i18n="nav_docs">الأبحاث والـ PDF</a>
          <a href="#about" data-i18n="nav_about">نبذة مهنية</a>
          <a href="#contact" data-i18n="nav_contact">حجز استشارة</a>
        </nav>
        <div class="lang-group" role="group" aria-label="Language switcher">
          <button class="lang-btn" data-lang="fr" type="button">FR</button>
          <button class="lang-btn active" data-lang="ar" type="button">AR</button>
          <button class="lang-btn" data-lang="en" type="button">EN</button>
        </div>
      </div>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="hero-grid">
        <div>
          <span class="badge" data-i18n="badge">قانون الأعمال • الاندماج والاستحواذ • الحوكمة • التحكيم</span>
          <h1 data-i18n="hero_title">مواكبة قانونية واقتصادية دقيقة للشركات والمستثمرين</h1>
          <p data-i18n="hero_desc">
            ممارسة قانونية مستقلة بالدار البيضاء تُعنى بعمليات الاندماج والاستحواذ، اتفاقات الشركاء، هيكلة التمويل، المشاريع المشتركة، والأمن التعاقدي، مع إمكانية الحجز المباشر والشراكات المهنية.
          </p>
          <div class="hero-actions">
            <a class="btn-wa" data-wa href="https://wa.me/212634581423" target="_blank" rel="noopener" data-i18n="cta_wa">واتساب — حجز استشارة</a>
            <a class="btn-primary" href="#documents" data-i18n="cta_primary">تصفح ملفات PDF</a>
            <a class="btn-outline" href="#services" data-i18n="cta_secondary">التخصصات</a>
          </div>
        </div>
        <div class="portrait-card">
          <img class="portrait" src="assets/images/safia-hmidane.jpg" alt="Maître Safia Hmidane" />
          <div class="portrait-meta">
            <div>
              <strong>Maître Safia Hmidane</strong>
              <span data-i18n="card_role">Avocate • Droit des affaires &amp; M&amp;A</span>
            </div>
            <svg class="mini-logo" width="38" height="38" viewBox="0 0 64 64" fill="none" aria-label="SH">
              <rect x="2" y="2" width="60" height="60" rx="14" fill="#0f2342" stroke="#b8924a" stroke-width="1.8"/>
              <text x="32" y="40" text-anchor="middle" fill="#d6b676" font-family="Cormorant Garamond, Georgia, serif" font-size="24" font-weight="700">SH</text>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <section id="services">
      <div class="container">
        <div class="section-head">
          <div>
            <span data-i18n="sec_services_tag">مجالات الممارسة</span>
            <h2 data-i18n="sec_services_title">التخصصات القانونية والاقتصادية</h2>
          </div>
        </div>
        <div class="grid-3">
          <article class="card">
            <div>
              <div class="card-tag">01 • M&amp;A</div>
              <h3 data-i18n="s1_t">الاندماج والاستحواذ والاستثمار</h3>
              <p data-i18n="s1_d">التدقيق القانوني، هيكلة الصفقات، الامتثال التنظيمي، ومواكبة الاستثمار في المغرب.</p>
            </div>
          </article>
          <article class="card">
            <div>
              <div class="card-tag">02 • GOUVERNANCE</div>
              <h3 data-i18n="s2_t">الحوكمة واتفاقات الشركاء</h3>
              <p data-i18n="s2_d">التوازن بين رأس المال وسلطة القرار، بنود الموافقة والشفعة، وحماية المؤسسين.</p>
            </div>
          </article>
          <article class="card">
            <div>
              <div class="card-tag">03 • CONTRATS &amp; ARBITRAGE</div>
              <h3 data-i18n="s3_t">العقود والتمويل والتحكيم</h3>
              <p data-i18n="s3_d">صياغة العقود الوقائية، هيكلة التمويل، المشاريع المشتركة، وإدارة المنازعات.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="documents">
      <div class="container">
        <div class="section-head">
          <div>
            <span data-i18n="sec_docs_tag">المكتبة القانونية المرفقة</span>
            <h2 data-i18n="sec_docs_title">الأبحاث والأدلة والملفات PDF</h2>
          </div>
        </div>
        <div class="docs-grid">
          <article class="card">
            <div>
              <div class="card-tag">ANALYSE M&amp;A • PDF (8)</div>
              <h3 data-i18n="d1_t">استحواذ هولماركوم على BMCI</h3>
              <p data-i18n="d1_d">قراءة قانونية في تغيير السيطرة، الامتثال التنظيمي، وحماية الأقلية في قطاع بنكي منظم.</p>
            </div>
            <div class="doc-actions">
              <a class="doc-btn primary" href="assets/docs/bmci-holmarcom-ma.pdf" target="_blank" rel="noopener" data-i18n="preview_pdf">معاينة PDF</a>
              <a class="doc-btn" href="assets/docs/bmci-holmarcom-ma.pdf" download data-i18n="download_pdf">تحميل</a>
            </div>
          </article>

          <article class="card">
            <div>
              <div class="card-tag">GUIDE PRATIQUE • PDF (10)</div>
              <h3 data-i18n="d2_t">الاندماج والاستحواذ (M&amp;A) بالمغرب من الألف إلى الياء</h3>
              <p data-i18n="d2_d">دليل عملي للتدقيق القانوني، الهيكلة (Share Deal / Asset Deal)، والتفاوض حتى الإغلاق.</p>
            </div>
            <div class="doc-actions">
              <a class="doc-btn primary" href="assets/docs/ma-morocco-guide.pdf" target="_blank" rel="noopener" data-i18n="preview_pdf">معاينة PDF</a>
              <a class="doc-btn" href="assets/docs/ma-morocco-guide.pdf" download data-i18n="download_pdf">تحميل</a>
            </div>
          </article>

          <article class="card">
            <div>
              <div class="card-tag">GOUVERNANCE • PDF (5)</div>
              <h3 data-i18n="d3_t">من يملك الشركة فعلاً؟ معركة السيطرة بين الشركاء</h3>
              <p data-i18n="d3_d">الفرق بين ملكية رأس المال وسلطة القرار، التحالفات، وآليات معالجة الانسداد.</p>
            </div>
            <div class="doc-actions">
              <a class="doc-btn primary" href="assets/docs/shareholders-control.pdf" target="_blank" rel="noopener" data-i18n="preview_pdf">معاينة PDF</a>
              <a class="doc-btn" href="assets/docs/shareholders-control.pdf" download data-i18n="download_pdf">تحميل</a>
            </div>
          </article>

          <article class="card">
            <div>
              <div class="card-tag">FINANCEMENT • PDF (9)</div>
              <h3 data-i18n="d4_t">التمويل وحماية المؤسس والمشروع</h3>
              <p data-i18n="d4_d">تقييم آثار دخول المستثمر، حقوق الحوكمة، التخفيف (Dilution)، والاتفاقات المكملة.</p>
            </div>
            <div class="doc-actions">
              <a class="doc-btn primary" href="assets/docs/financing-protection.pdf" target="_blank" rel="noopener" data-i18n="preview_pdf">معاينة PDF</a>
              <a class="doc-btn" href="assets/docs/financing-protection.pdf" download data-i18n="download_pdf">تحميل</a>
            </div>
          </article>

          <article class="card">
            <div>
              <div class="card-tag">SOCIÉTÉS • PDF (6)</div>
              <h3 data-i18n="d5_t">المشاريع المشتركة (Joint Venture) بالمغرب</h3>
              <p data-i18n="d5_d">كيف تتعاون شركتان دون اندماج مع تنظيم المساهمات، الحوكمة، وشروط الخروج.</p>
            </div>
            <div class="doc-actions">
              <a class="doc-btn primary" href="assets/docs/joint-venture-morocco.pdf" target="_blank" rel="noopener" data-i18n="preview_pdf">معاينة PDF</a>
              <a class="doc-btn" href="assets/docs/joint-venture-morocco.pdf" download data-i18n="download_pdf">تحميل</a>
            </div>
          </article>

          <article class="card">
            <div>
              <div class="card-tag">CONTRATS • PDF (5)</div>
              <h3 data-i18n="d6_t">الأمن القانوني وفن الصياغة التعاقدية</h3>
              <p data-i18n="d6_d">الوقاية من النزاعات عبر دقة البنود، المسؤولية، شروط الفسخ، وإدارة المخاطر.</p>
            </div>
            <div class="doc-actions">
              <a class="doc-btn primary" href="assets/docs/contracts-security.pdf" target="_blank" rel="noopener" data-i18n="preview_pdf">معاينة PDF</a>
              <a class="doc-btn" href="assets/docs/contracts-security.pdf" download data-i18n="download_pdf">تحميل</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="about">
      <div class="container">
        <div class="about-box">
          <img class="about-photo" src="assets/images/safia-hmidane.jpg" alt="Maître Safia Hmidane" />
          <div>
            <div class="section-head" style="margin-bottom:0.75rem;">
              <div>
                <span data-i18n="sec_about_tag">المسار المهني</span>
                <h2 data-i18n="sec_about_title">الأستاذة صفية حميدان — محامية</h2>
              </div>
            </div>
            <p style="color:var(--slate);" data-i18n="about_p">
              مقيدة بهيئة المحامين بالدار البيضاء وتزاول بشكل مستقل منذ 2020، متخصصة في قانون الأعمال، العقود، المنازعات التجارية، تأسيس الشركات، الاستثمار الأجنبي، قضايا الصرف، والتحكيم، مع فتح باب التعاون المهني مع المكاتب والشركات.
            </p>
            <ul class="credentials">
              <li data-i18n="c1">ماستر في منازعات الأعمال — جامعة سيدي محمد بن عبد الله بفاس (2018)</li>
              <li data-i18n="c2">شهادة الأهلية لمزاولة مهنة المحاماة (2019) • جائزة أحسن مرافعة (2020)</li>
              <li data-i18n="c3">البريد المهني: safia.hmidane.law@gmail.com • الهاتف/واتساب: 06 34 58 14 23</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="contact">
      <div class="container">
        <div class="contact-card">
          <div>
            <span style="color:var(--gold-light);font-weight:700;font-size:0.85rem;" data-i18n="contact_tag">تواصل مباشر وحجز</span>
            <h2 style="font-family:'Amiri',serif;font-size:2rem;margin-top:0.3rem;" data-i18n="contact_title">احجز استشارة أو اطرح ملفك</h2>
            <p data-i18n="contact_desc">الدار البيضاء، المغرب — واتساب: +212 6 34 58 14 23 • safia.hmidane.law@gmail.com</p>
            <div class="contact-links">
              <a class="btn-wa" data-wa href="https://wa.me/212634581423" target="_blank" rel="noopener" data-i18n="cta_wa">واتساب — حجز استشارة</a>
              <a class="btn-outline" href="mailto:safia.hmidane.law@gmail.com" data-i18n="email_btn">مراسلة عبر البريد</a>
            </div>
          </div>
          <form id="contactForm">
            <input type="text" id="cName" placeholder="الاسم الكامل أو اسم الشركة" required />
            <input type="text" id="cTopic" placeholder="نوع الاستشارة (M&amp;A، عقود، شراكة، تحكيم)" required />
            <textarea id="cMsg" rows="3" placeholder="ملخص مختصر لطلبك لإرساله مباشرة عبر واتساب" required></textarea>
            <button type="submit" data-i18n="send_btn">إرسال وحجز عبر واتساب</button>
            <div class="form-status" id="formStatus"></div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <a class="wa-float" data-wa href="https://wa.me/212634581423" target="_blank" rel="noopener" aria-label="WhatsApp Booking" data-i18n="wa_float">
    واتساب • حجز
  </a>

  <footer>
    <span data-i18n="footer">© 2026 الأستاذة صفية حميدان — هيئة المحامين بالدار البيضاء. جميع الحقوق محفوظة.</span>
  </footer>

  <script>
    const WA_MESSAGES = {
      ar: 'السلام عليكم الأستاذة صفية حميدان، أرغب في حجز استشارة قانونية.',
      fr: 'Bonjour Maître Safia Hmidane, je souhaite réserver une consultation juridique.',
      en: 'Hello Maître Safia Hmidane, I would like to book a legal consultation.'
    };

    const I18N = {
      ar: {
        title: 'الأستاذة صفية حميدان | محامية — قانون الأعمال والاستثمار والتحكيم',
        name: 'الأستاذة صفية حميدان',
        bar: 'محامية بهيئة المحامين بالدار البيضاء',
        nav_services: 'التخصصات', nav_docs: 'الأبحاث والـ PDF', nav_about: 'نبذة مهنية', nav_contact: 'حجز استشارة',
        badge: 'قانون الأعمال • الاندماج والاستحواذ • الحوكمة • التحكيم',
        hero_title: 'مواكبة قانونية واقتصادية دقيقة للشركات والمستثمرين',
        hero_desc: 'ممارسة قانونية مستقلة بالدار البيضاء تُعنى بعمليات الاندماج والاستحواذ، اتفاقات الشركاء، هيكلة التمويل، المشاريع المشتركة، والأمن التعاقدي، مع إمكانية الحجز المباشر والشراكات المهنية.',
        cta_wa: 'واتساب — حجز استشارة', cta_primary: 'تصفح ملفات PDF', cta_secondary: 'التخصصات',
        card_role: 'Avocate • Droit des affaires & M&A',
        sec_services_tag: 'مجالات الممارسة', sec_services_title: 'التخصصات القانونية والاقتصادية',
        s1_t: 'الاندماج والاستحواذ والاستثمار', s1_d: 'التدقيق القانوني، هيكلة الصفقات، الامتثال التنظيمي، ومواكبة الاستثمار في المغرب.',
        s2_t: 'الحوكمة واتفاقات الشركاء', s2_d: 'التوازن بين رأس المال وسلطة القرار، بنود الموافقة والشفعة، وحماية المؤسسين.',
        s3_t: 'العقود والتمويل والتحكيم', s3_d: 'صياغة العقود الوقائية، هيكلة التمويل، المشاريع المشتركة، وإدارة المنازعات.',
        sec_docs_tag: 'المكتبة القانونية المرفقة', sec_docs_title: 'الأبحاث والأدلة والملفات PDF',
        d1_t: 'استحواذ هولماركوم على BMCI', d1_d: 'قراءة قانونية في تغيير السيطرة، الامتثال التنظيمي، وحماية الأقلية في قطاع بنكي منظم.',
        d2_t: 'الاندماج والاستحواذ (M&A) بالمغرب من الألف إلى الياء', d2_d: 'دليل عملي للتدقيق القانوني، الهيكلة (Share Deal / Asset Deal)، والتفاوض حتى الإغلاق.',
        d3_t: 'من يملك الشركة فعلاً؟ معركة السيطرة بين الشركاء', d3_d: 'الفرق بين ملكية رأس المال وسلطة القرار، التحالفات، وآليات معالجة الانسداد.',
        d4_t: 'التمويل وحماية المؤسس والمشروع', d4_d: 'تقييم آثار دخول المستثمر، حقوق الحوكمة، التخفيف (Dilution)، والاتفاقات المكملة.',
        d5_t: 'المشاريع المشتركة (Joint Venture) بالمغرب', d5_d: 'كيف تتعاون شركتان دون اندماج مع تنظيم المساهمات، الحوكمة، وشروط الخروج.',
        d6_t: 'الأمن القانوني وفن الصياغة التعاقدية', d6_d: 'الوقاية من النزاعات عبر دقة البنود، المسؤولية، شروط الفسخ، وإدارة المخاطر.',
        preview_pdf: 'معاينة PDF', download_pdf: 'تحميل',
        sec_about_tag: 'المسار المهني', sec_about_title: 'الأستاذة صفية حميدان — محامية',
        about_p: 'مقيدة بهيئة المحامين بالدار البيضاء وتزاول بشكل مستقل منذ 2020، متخصصة في قانون الأعمال، العقود، المنازعات التجارية، تأسيس الشركات، الاستثمار الأجنبي، قضايا الصرف، والتحكيم، مع فتح باب التعاون المهني مع المكاتب والشركات.',
        c1: 'ماستر في منازعات الأعمال — جامعة سيدي محمد بن عبد الله بفاس (2018)',
        c2: 'شهادة الأهلية لمزاولة مهنة المحاماة (2019) • جائزة أحسن مرافعة (2020)',
        c3: 'البريد المهني: safia.hmidane.law@gmail.com • الهاتف/واتساب: 06 34 58 14 23',
        contact_tag: 'تواصل مباشر وحجز', contact_title: 'احجز استشارة أو اطرح ملفك',
        contact_desc: 'الدار البيضاء، المغرب — واتساب: +212 6 34 58 14 23 • safia.hmidane.law@gmail.com',
        email_btn: 'مراسلة عبر البريد',
        p_name: 'الاسم الكامل أو اسم الشركة', p_topic: 'نوع الاستشارة (M&A، عقود، شراكة، تحكيم)', p_msg: 'ملخص مختصر لطلبك لإرساله مباشرة عبر واتساب',
        send_btn: 'إرسال وحجز عبر واتساب', wa_float: 'واتساب • حجز',
        footer: '© 2026 الأستاذة صفية حميدان — هيئة المحامين بالدار البيضاء. جميع الحقوق محفوظة.',
        status_opening: 'جاري فتح واتساب لإرسال تفاصيل طلبك مباشرة...'
      },
      fr: {
        title: 'Maître Safia Hmidane | Avocate — Droit des Affaires, M&A & Arbitrage',
        name: 'Maître Safia Hmidane',
        bar: 'Avocate — Barreau de Casablanca',
        nav_services: 'Expertises', nav_docs: 'Études & PDF', nav_about: 'Parcours', nav_contact: 'Réservation',
        badge: 'Droit des Affaires • M&A • Gouvernance • Arbitrage',
        hero_title: 'Conseil juridique et économique de précision pour entreprises et investisseurs',
        hero_desc: 'Exercice indépendant à Casablanca dédié aux opérations M&A, pactes d’associés, financement, joint-ventures et sécurité contractuelle, avec réservation directe et collaborations.',
        cta_wa: 'WhatsApp — Réserver', cta_primary: 'Voir les PDF', cta_secondary: 'Expertises',
        card_role: 'Avocate • Droit des affaires & M&A',
        sec_services_tag: 'Domaines d’intervention', sec_services_title: 'Expertises juridiques et économiques',
        s1_t: 'Fusions-Acquisitions (M&A) & Investissement', s1_d: 'Audit juridique, structuration d’opérations, conformité réglementaire et accompagnement au Maroc.',
        s2_t: 'Gouvernance & Pactes d’associés', s2_d: 'Équilibre capital/pouvoir, clauses d’agrément, préemption et protection des fondateurs.',
        s3_t: 'Contrats, Financement & Arbitrage', s3_d: 'Sécurité contractuelle, levées de fonds, joint-ventures et prévention des litiges.',
        sec_docs_tag: 'Bibliothèque juridique', sec_docs_title: 'Notes, guides et analyses PDF',
        d1_t: 'Acquisition de la BMCI par Holmarcom', d1_d: 'Analyse du changement de contrôle, conformité réglementaire et protection des minoritaires.',
        d2_t: 'Fusions et Acquisitions (M&A) au Maroc de A à Z', d2_d: 'Guide pratique : due diligence, share deal / asset deal, négociation et closing.',
        d3_t: 'Qui contrôle réellement la société ?', d3_d: 'Capital vs pouvoir décisionnel, coalitions, gouvernance et résolution des blocages.',
        d4_t: 'Financement & protection du projet', d4_d: 'Impact de l’entrée d’un investisseur, droits de gouvernance, dilution et pactes.',
        d5_t: 'Joint Venture au Maroc', d5_d: 'Collaborer sans fusionner : apports, gouvernance, blocages et clauses de sortie.',
        d6_t: 'Sécurité juridique & rédaction contractuelle', d6_d: 'Prévention des litiges, précision des clauses, résiliation et gestion des risques.',
        preview_pdf: 'Aperçu PDF', download_pdf: 'Télécharger',
        sec_about_tag: 'Parcours', sec_about_title: 'Maître Safia Hmidane — Avocate',
        about_p: 'Inscrite au Barreau de Casablanca et exerçant de manière indépendante depuis 2020, spécialisée en droit des affaires, contrats, contentieux, sociétés, investissement, changes et arbitrage.',
        c1: 'Master Contentieux des Affaires — USMBA Fès (2018)',
        c2: 'CAPA (2019) • Prix de la Meilleure Plaidoirie — Casablanca (2020)',
        c3: 'Email : safia.hmidane.law@gmail.com • Tél / WhatsApp : +212 6 34 58 14 23',
        contact_tag: 'Contact direct & réservation', contact_title: 'Réserver une consultation ou soumettre un dossier',
        contact_desc: 'Casablanca, Maroc — WhatsApp : +212 6 34 58 14 23 • safia.hmidane.law@gmail.com',
        email_btn: 'Envoyer un email',
        p_name: 'Nom complet ou société', p_topic: 'Objet (M&A, contrats, partenariat, arbitrage)', p_msg: 'Résumé de votre demande à envoyer sur WhatsApp',
        send_btn: 'Envoyer via WhatsApp', wa_float: 'WhatsApp • Réserver',
        footer: '© 2026 Maître Safia Hmidane — Barreau de Casablanca. Tous droits réservés.',
        status_opening: 'Ouverture de WhatsApp pour envoyer votre demande...'
      },
      en: {
        title: 'Maître Safia Hmidane | Business Law Attorney — M&A & Arbitration',
        name: 'Maître Safia Hmidane',
        bar: 'Attorney — Casablanca Bar Association',
        nav_services: 'Practices', nav_docs: 'PDF Library', nav_about: 'Profile', nav_contact: 'Book Call',
        badge: 'Business Law • M&A • Governance • Arbitration',
        hero_title: 'Rigorous legal and economic counsel for companies and investors',
        hero_desc: 'Independent practice in Casablanca focused on M&A, shareholders’ agreements, financing structures, joint ventures, and contract security, with direct booking and firm collaborations.',
        cta_wa: 'WhatsApp — Book Consultation', cta_primary: 'Browse PDFs', cta_secondary: 'Practices',
        card_role: 'Avocate • Business Law & M&A',
        sec_services_tag: 'Practice Areas', sec_services_title: 'Legal & Economic Expertise',
        s1_t: 'M&A & Investment', s1_d: 'Legal due diligence, transaction structuring, regulatory compliance, and market entry in Morocco.',
        s2_t: 'Governance & Shareholders’ Pacts', s2_d: 'Capital vs. control balance, approval/pre-emption clauses, and founder protection.',
        s3_t: 'Contracts, Financing & Arbitration', s3_d: 'Preventive drafting, fundraising structures, joint ventures, and dispute management.',
        sec_docs_tag: 'Attached Legal Library', sec_docs_title: 'Notes, Guides & PDF Analyses',
        d1_t: 'Holmarcom Acquisition of BMCI', d1_d: 'Legal review of change of control, regulatory compliance, and minority protection.',
        d2_t: 'M&A in Morocco from A to Z', d2_d: 'Practical guide covering due diligence, share/asset deals, negotiation, and closing.',
        d3_t: 'Who Really Controls the Company?', d3_d: 'Equity vs. decision power, coalitions, governance, and deadlock resolution.',
        d4_t: 'Financing & Founder Protection', d4_d: 'Evaluating investor entry, governance rights, dilution, and ancillary agreements.',
        d5_t: 'Joint Venture in Morocco', d5_d: 'Collaborating without merging: contributions, governance, and exit mechanics.',
        d6_t: 'Legal Security & Contract Drafting', d6_d: 'Dispute prevention through clause precision, liability, termination, and risk control.',
        preview_pdf: 'Preview PDF', download_pdf: 'Download',
        sec_about_tag: 'Background', sec_about_title: 'Maître Safia Hmidane — Attorney',
        about_p: 'Registered with the Casablanca Bar and practicing independently since 2020 in business law, contracts, commercial litigation, corporate structuring, foreign investment, FX matters, and arbitration.',
        c1: 'Master’s in Business Litigation — USMBA Fez (2018)',
        c2: 'Bar Qualification Certificate (2019) • Best Oral Advocacy Award (2020)',
        c3: 'Email: safia.hmidane.law@gmail.com • Phone/WhatsApp: +212 6 34 58 14 23',
        contact_tag: 'Direct Booking', contact_title: 'Book a Consultation or Share Your Matter',
        contact_desc: 'Casablanca, Morocco — WhatsApp: +212 6 34 58 14 23 • safia.hmidane.law@gmail.com',
        email_btn: 'Send Email',
        p_name: 'Full name or company', p_topic: 'Matter type (M&A, contracts, JV, arbitration)', p_msg: 'Brief summary to send directly via WhatsApp',
        send_btn: 'Send & Book on WhatsApp', wa_float: 'WhatsApp • Book',
        footer: '© 2026 Maître Safia Hmidane — Casablanca Bar Association. All rights reserved.',
        status_opening: 'Opening WhatsApp to send your request...'
      }
    };

    let currentLang = 'ar';

    function applyLanguage(lang) {
      currentLang = I18N[lang] ? lang : 'ar';
      const dict = I18N[currentLang];
      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
      document.title = dict.title;

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });

      document.getElementById('cName').placeholder = dict.p_name;
      document.getElementById('cTopic').placeholder = dict.p_topic;
      document.getElementById('cMsg').placeholder = dict.p_msg;

      const waUrl = 'https://wa.me/212634581423?text=' + encodeURIComponent(WA_MESSAGES[currentLang]);
      document.querySelectorAll('[data-wa]').forEach(a => a.setAttribute('href', waUrl));

      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
      });
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    document.getElementById('contactForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      const topic = document.getElementById('cTopic').value.trim();
      const msg = document.getElementById('cMsg').value.trim();
      const body = `${WA_MESSAGES[currentLang]}\n${name} | ${topic}\n${msg}`;
      document.getElementById('formStatus').textContent = I18N[currentLang].status_opening;
      window.open('https://wa.me/212634581423?text=' + encodeURIComponent(body), '_blank', 'noopener');
      e.target.reset();
    });

    applyLanguage('ar');
  </script>
</body>
</html>

