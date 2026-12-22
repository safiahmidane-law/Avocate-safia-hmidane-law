/* ==========================================================================
   STAGE 2 INTERACTIVE MODULES
   - Interactive Legal Risk Calculator (FR / AR / EN)
   - SH Legal Intelligence Educational Knowledge Assistant (API-ready adapter)
   - Consultation & Appointment Booking Dossier Builder
   ========================================================================== */

(function () {
  function currentLang() {
    const l = document.documentElement.getAttribute("lang");
    return ["fr", "ar", "en"].includes(l) ? l : "fr";
  }

  /* ------------------------------------------------------------------------
     1. INTERACTIVE LEGAL RISK CALCULATOR
     ------------------------------------------------------------------------ */
  function initRiskCalculator() {
    const form = document.getElementById("riskCalcForm");
    if (!form) return;

    const scoreEl = document.getElementById("riskScoreValue");
    const badgeEl = document.getElementById("riskLevelBadge");
    const summaryEl = document.getElementById("riskSummaryText");
    const recsEl = document.getElementById("riskRecommendations");

    const copy = {
      fr: {
        levels: [
          { max: 35, label: "Risque maîtrisé", summary: "Votre structure présente un niveau de risque modéré. Un audit contractuel périodique et une mise à jour documentaire suffisent à maintenir la sécurité juridique." },
          { max: 68, label: "Risque intermédiaire", summary: "Plusieurs zones d'exposition méritent une structuration rapide : gouvernance des associés, conformité des changes ou clauses contractuelles clés." },
          { max: 100, label: "Risque élevé", summary: "Votre opération cumule des facteurs de friction majeurs. Une sécurisation juridique préalable est recommandée avant signature, décaissement ou litige." }
        ],
        recs: {
          crossBorder: "Vérifier l'éligibilité au régime de convertibilité et les obligations déclaratives auprès de l'Office des Changes.",
          shareholders: "Mettre en place un pacte d'actionnaires encadrant les droits de vote, blocages décisionnels et sorties.",
          ip: "Auditer et formaliser la cession des droits de propriété intellectuelle (notamment logiciels et actifs numériques).",
          disputes: "Évaluer l'opportunité d'une clause d'arbitrage ou de médiation adaptée à la nature du contrat."
        }
      },
      ar: {
        levels: [
          { max: 35, label: "مخاطر مضبوطة", summary: "تُظهر وضعيتكم مستوى مخاطر معتدلاً؛ يكفي إجراء تدقيق تعاقدي دوري وتحيين الوثائق للحفاظ على الأمن القانوني." },
          { max: 68, label: "مخاطر متوسطة", summary: "تتطلب عدة نقاط هيكلة سريعة: حكامة الشركاء، الامتثال لقواعد الصرف، أو مراجعة البنود التعاقدية الجوهرية." },
          { max: 100, label: "مخاطر مرتفعة", summary: "تجمع عمليتكم عوامل احتكاك مؤثرة. يُنصح بتأمين قانوني مسبق قبل التوقيع أو التحويل أو الدخول في نزاع." }
        ],
        recs: {
          crossBorder: "التحقق من نظام قابلية التحويل والالتزامات التصريحية لدى مكتب الصرف.",
          shareholders: "إبرام ميثاق للشركاء ينظم حقوق التصويت، آليات الحسم عند التعثر، وشروط التخارج.",
          ip: "تدقيق وتوثيق انتقال حقوق الملكية الفكرية، لا سيما البرمجيات والأصول الرقمية.",
          disputes: "دراسة ملاءمة شرط التحكيم أو الوساطة وفق طبيعة العقد والأطراف."
        }
      },
      en: {
        levels: [
          { max: 35, label: "Controlled Exposure", summary: "Your operation reflects a moderate legal risk profile. Periodic contract audits and governance upkeep are advisable." },
          { max: 68, label: "Elevated Exposure", summary: "Several exposure points warrant proactive structuring: shareholder governance, exchange-control alignment, or key commercial clauses." },
          { max: 100, label: "High Exposure", summary: "Multiple structural friction factors are present. Preventive legal structuring is recommended prior to execution, funding, or dispute." }
        ],
        recs: {
          crossBorder: "Confirm convertibility regime eligibility and reporting obligations under Moroccan foreign exchange rules.",
          shareholders: "Draft a shareholders' agreement addressing voting thresholds, deadlock resolution, and exit mechanics.",
          ip: "Audit and formalize intellectual property assignments, particularly software and digital assets.",
          disputes: "Assess whether an arbitration or mediation clause fits the transaction's cross-border enforceability needs."
        }
      }
    };

    function compute() {
      const lang = currentLang();
      const opType = Number(document.getElementById("calcOpType")?.value || 15);
      const scale = Number(document.getElementById("calcScale")?.value || 10);
      const checks = Array.from(form.querySelectorAll("input[type='checkbox']:checked"));

      let checkScore = 0;
      const selectedKeys = [];
      checks.forEach((cb) => {
        checkScore += Number(cb.dataset.weight || 0);
        selectedKeys.push(cb.value);
      });

      const score = Math.min(100, opType + scale + checkScore);
      const pack = copy[lang] || copy.fr;
      const level = pack.levels.find((l) => score <= l.max) || pack.levels[pack.levels.length - 1];

      if (scoreEl) scoreEl.textContent = `${score} / 100`;
      if (badgeEl) badgeEl.textContent = level.label;
      if (summaryEl) summaryEl.textContent = level.summary;

      if (recsEl) {
        recsEl.innerHTML = "";
        const keysToShow = selectedKeys.length ? selectedKeys : ["shareholders", "disputes"];
        keysToShow.forEach((k) => {
          if (pack.recs[k]) {
            const li = document.createElement("li");
            li.textContent = pack.recs[k];
            recsEl.appendChild(li);
          }
        });
      }
    }

    form.addEventListener("change", compute);
    form.addEventListener("input", compute);
    document.addEventListener("click", (e) => {
      if (e.target.closest(".lang-btn")) {
        setTimeout(compute, 40);
      }
    });
    compute();
  }

  /* ------------------------------------------------------------------------
     2. SH LEGAL INTELLIGENCE (EDUCATIONAL ASSISTANT — API-READY ADAPTER)
     ------------------------------------------------------------------------ */
  const SH_AI_CONFIG = {
    endpoint: null, // Connect future backend/API endpoint here without refactoring UI
    model: "sh-legal-intelligence-v1-educational"
  };

  function initLegalIntelligence() {
    const form = document.getElementById("shAiForm");
    const input = document.getElementById("shAiInput");
    const log = document.getElementById("shAiLog");
    if (!form || !input || !log) return;

    const kb = {
      fr: {
        greeting: "SH Legal Intelligence (mode éducatif) — Posez une question générale sur la structuration des sociétés au Maroc, la réglementation des changes, les contrats commerciaux ou l'arbitrage. Aucune donnée confidentielle ne doit être saisie ici.",
        fallback: "En droit des affaires marocain, la sécurisation d'une opération repose sur trois vérifications préalables : (1) la forme sociale et la gouvernance adaptée, (2) la conformité à la réglementation des changes en cas de flux transfrontaliers, et (3) la clarté des clauses de responsabilité et de règlement des différends. Pour une analyse de votre dossier, sollicitez une consultation formelle.",
        topics: [
          { keys: ["change", "changes", "office", "invest", "étranger", "convertibilité"], ans: "Pour un investissement étranger au Maroc, le financement en devises et la traçabilité bancaire conditionnent généralement l'accès aux régimes de convertibilité prévus par la réglementation de l'Office des Changes. Un audit préalable des flux est indispensable." },
          { keys: ["société", "sarl", "sa", "sas", "associé", "actionnaire", "gouvernance"], ans: "La majorité en capital ne suffit pas toujours à garantir le contrôle décisionnel : les statuts et le pacte d'actionnaires (quorum, majorités qualifiées, clauses de sortie ou d'agrément) déterminent l'équilibre réel entre associés." },
          { keys: ["arbitrage", "litige", "médiation", "tribunal", "contentieux"], ans: "Le choix entre juridiction commerciale et arbitrage dépend de la rapidité souhaitée, de la confidentialité, du coût et de l'exécution internationale de la sentence. La rédaction précise de la clause compromissoire évite les incidents de compétence." }
        ]
      },
      ar: {
        greeting: "الذكاء القانوني SH (وضع تثقيفي) — اطرح سؤالاً عاماً حول هيكلة الشركات بالمغرب، قانون الصرف، العقود التجارية أو التحكيم. يُرجى عدم إدخال أي معطيات سرية أو ملفات خاصة.",
        fallback: "في قانون الأعمال المغربي، يرتكز تأمين المعاملة على ثلاثة محاور: (1) ملاءمة الشكل القانوني والحكامة، (2) الامتثال لقواعد الصرف عند وجود تدفقات عابرة للحدود، و(3) دقة بنود المسؤولية وآليات فض النزاعات. لدراسة ملفكم الخاص، يُرجى حجز استشارة قانونية.",
        topics: [
          { keys: ["صرف", "استثمار", "أجنبي", "تحويل", "عملة"], ans: "بالنسبة للاستثمار الأجنبي بالمغرب، فإن تمويل العملية بالعملات الأجنبية وتتبع المسار البنكي يرتبطان بمتطلبات نظام قابلية التحويل وفق مقتضيات مكتب الصرف." },
          { keys: ["شركة", "شركاء", "مساهم", "حكامة", "أغلبية"], ans: "لا تكفي الأغلبية العددية في رأس المال دائماً لضمان القرار؛ فالعقد التأسيسي وميثاق الشركاء يحددان النصاب والأغلبيات الخاصة وشروط التخارج." },
          { keys: ["تحكيم", "نزاع", "وساطة", "محكمة", "قضاء"], ans: "يعتمد الاختيار بين القضاء التجاري والتحكيم على السرية، السرعة، التكلفة، وإمكانية التنفيذ الدولي للمقرر التحكيمي." }
        ]
      },
      en: {
        greeting: "SH Legal Intelligence (educational mode) — Ask a general question on Moroccan corporate structuring, exchange controls, commercial contracts, or arbitration. Do not enter confidential case details.",
        fallback: "Under Moroccan commercial structuring, sound risk management relies on three checks: (1) corporate form and governance alignment, (2) foreign-exchange compliance for cross-border funding, and (3) clear liability and dispute-resolution drafting. For matter-specific advice, request a formal consultation.",
        topics: [
          { keys: ["exchange", "fx", "foreign", "invest", "convertibility"], ans: "For foreign investment into Morocco, foreign-currency funding and banking traceability are central to convertibility protections under foreign exchange regulations." },
          { keys: ["shareholder", "equity", "company", "sarl", "governance"], ans: "Equity majority does not automatically guarantee operational control; articles of association and shareholders' agreements govern veto rights, deadlocks, and exits." },
          { keys: ["arbitration", "dispute", "mediation", "court", "litigation"], ans: "Choosing between commercial courts and arbitration depends on confidentiality, procedural speed, cost, and cross-border enforcement requirements." }
        ]
      }
    };

    function appendMsg(role, text) {
      const div = document.createElement("div");
      div.className = `ai-msg ${role === "user" ? "ai-msg-user" : "ai-msg-assistant"}`;
      div.textContent = text;
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
    }

    if (log.children.length === 0) {
      const lang = currentLang();
      appendMsg("assistant", (kb[lang] || kb.fr).greeting);
    }

    document.querySelectorAll(".ai-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        input.value = chip.getAttribute("data-prompt") || "";
        input.focus();
      });
    });

    async function respond(question) {
      const lang = currentLang();
      const pack = kb[lang] || kb.fr;

      if (SH_AI_CONFIG.endpoint) {
        try {
          const res = await fetch(SH_AI_CONFIG.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ model: SH_AI_CONFIG.model, lang, question })
          });
          if (res.ok) {
            const data = await res.json();
            if (data && data.answer) {
              appendMsg("assistant", data.answer);
              return;
            }
          }
        } catch (e) {
          // Fallback to local educational knowledge base
        }
      }

      const lower = question.toLowerCase();
      const matched = pack.topics.find((t) => t.keys.some((k) => lower.includes(k)));
      appendMsg("assistant", matched ? matched.ans : pack.fallback);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      appendMsg("user", q);
      input.value = "";
      respond(q);
    });
  }

  /* ------------------------------------------------------------------------
     3. CONSULTATION & APPOINTMENT BOOKING
     ------------------------------------------------------------------------ */
  function initBookingForm() {
    const form = document.getElementById("bookingForm");
    const statusBox = document.getElementById("bookingStatus");
    if (!form || !statusBox) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bookName")?.value.trim() || "";
      const mode = document.getElementById("bookMode")?.value || "Visioconférence";
      const area = document.getElementById("bookArea")?.value || "Droit des sociétés";
      const date = document.getElementById("bookDate")?.value || "";
      const lang = currentLang();

      const messages = {
        fr: `Brief local généré (aucun envoi automatique effectué — aucun serveur backend n'est connecté). Pour soumettre votre demande à la vérification des conflits d'intérêts, transmettez ce résumé à safia.hmidane.law@gmail.com. Aucun rendez-vous n'est confirmé à ce stade ; le règlement éventuel relève d'une vérification manuelle de virement bancaire après validation du dossier.`,
        ar: `تم إنشاء ملخص محلي فقط (لم يتم إرسال أي بيانات تلقائياً لعدم ربط خادم خلفي). لعرض الطلب على فحص تعارض المصالح، يُرجى إرساله إلى safia.hmidane.law@gmail.com. لا يُعد هذا تأكيداً للموعد، ويتم التحقق من التحويل البنكي يدوياً بعد قبول الملف.`,
        en: `Local brief generated only (no data was transmitted — no backend submission service is configured). To initiate conflict-of-interest review, send this summary to safia.hmidane.law@gmail.com. Submitting this form does not confirm an appointment; any settlement requires manual bank transfer verification after acceptance.`
      };

      statusBox.hidden = false;
      statusBox.textContent = messages[lang] || messages.fr;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initRiskCalculator();
    initLegalIntelligence();
    initBookingForm();
  });
})();
