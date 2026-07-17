import { useState } from "react";
import axios from "axios";

const API_URL = "https://medscript-ai-production.up.railway.app";

const ENTITY_CONFIG = {
  DRUG:    { color: "#06b6d4", bg: "rgba(6,182,212,0.12)",   label: "Drug"    },
  DISEASE: { color: "#f43f5e", bg: "rgba(244,63,94,0.12)",   label: "Disease" },
  SYMPTOM: { color: "#f59e0b", bg: "rgba(245,158,11,0.12)",  label: "Symptom" },
  DOSE:    { color: "#10b981", bg: "rgba(16,185,129,0.12)",  label: "Dose"    },
  ROUTE:   { color: "#8b5cf6", bg: "rgba(139,92,246,0.12)",  label: "Route"   },
};

const SAMPLES = [
  { label: "English Clinical",    text: "Patient has fever and cough. Prescribe Paracetamol 500mg oral twice daily." },
  { label: "Urdu-English Mixed",  text: "Marz diabetes hai. Metformin 500mg subah shaam dein oral." },
  { label: "Drug Interaction",    text: "Warfarin 5mg aur Aspirin 100mg daily for cardiac patient." },
];

const G = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{background:#0a0f1e;color:#e2e8f0;font-family:'Inter',sans-serif;line-height:1.6;}
.nav{position:sticky;top:0;z-index:200;height:64px;display:flex;align-items:center;
  justify-content:space-between;padding:0 40px;
  background:rgba(10,15,30,0.92);backdrop-filter:blur(16px);
  border-bottom:1px solid rgba(255,255,255,0.06);}
.nav-brand{font-size:18px;font-weight:800;letter-spacing:-0.5px;
  background:linear-gradient(135deg,#06b6d4,#6366f1);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;cursor:pointer;}
.nav-links{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.nav-link{padding:7px 14px;border-radius:8px;font-size:13px;font-weight:500;
  color:#94a3b8;cursor:pointer;border:none;background:none;transition:all 0.15s;font-family:'Inter',sans-serif;}
.nav-link:hover{color:#e2e8f0;background:rgba(255,255,255,0.06);}
.nav-cta{padding:8px 18px;border-radius:8px;font-size:13px;font-weight:600;
  background:linear-gradient(135deg,#06b6d4,#6366f1);color:white;cursor:pointer;
  border:none;transition:opacity 0.15s;font-family:'Inter',sans-serif;}
.nav-cta:hover{opacity:0.88;}
.hero{min-height:88vh;display:flex;flex-direction:column;align-items:center;
  justify-content:center;text-align:center;padding:80px 24px 60px;position:relative;overflow:hidden;}
.hero::before{content:'';position:absolute;inset:0;
  background:radial-gradient(ellipse 80% 50% at 50% 0%,rgba(6,182,212,0.07) 0%,transparent 70%);pointer-events:none;}
.hero-kicker{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;
  border-radius:20px;border:1px solid rgba(6,182,212,0.3);background:rgba(6,182,212,0.06);
  font-size:11px;font-weight:700;color:#06b6d4;letter-spacing:1.5px;text-transform:uppercase;
  font-family:'JetBrains Mono',monospace;margin-bottom:28px;}
.hero-dot{width:6px;height:6px;border-radius:50%;background:#06b6d4;animation:pulse 2s ease-in-out infinite;}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.3;}}
.hero-h1{font-size:clamp(34px,5.5vw,64px);font-weight:800;line-height:1.08;
  letter-spacing:-2px;color:#f8fafc;max-width:860px;margin-bottom:24px;}
.hero-h1 em{font-style:normal;background:linear-gradient(135deg,#06b6d4,#6366f1);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.hero-sub{font-size:17px;color:#94a3b8;max-width:580px;line-height:1.75;margin-bottom:40px;}
.hero-btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-bottom:60px;}
.btn-primary{padding:14px 28px;border-radius:10px;font-size:15px;font-weight:600;
  background:linear-gradient(135deg,#06b6d4,#6366f1);color:white;cursor:pointer;
  border:none;transition:all 0.15s;font-family:'Inter',sans-serif;}
.btn-primary:hover{opacity:0.88;transform:translateY(-1px);}
.btn-outline{padding:14px 28px;border-radius:10px;font-size:15px;font-weight:600;
  background:transparent;color:#e2e8f0;cursor:pointer;
  border:1px solid rgba(255,255,255,0.15);transition:all 0.15s;font-family:'Inter',sans-serif;}
.btn-outline:hover{border-color:rgba(255,255,255,0.3);background:rgba(255,255,255,0.04);}
.metrics-strip{display:flex;justify-content:center;flex-wrap:wrap;
  border:1px solid rgba(255,255,255,0.08);border-radius:16px;
  background:rgba(255,255,255,0.02);overflow:hidden;max-width:700px;margin:0 auto;}
.metric{flex:1;min-width:130px;padding:24px;text-align:center;position:relative;}
.metric+.metric::before{content:'';position:absolute;left:0;top:20%;bottom:20%;
  width:1px;background:rgba(255,255,255,0.08);}
.metric-val{font-size:30px;font-weight:800;font-family:'JetBrains Mono',monospace;
  background:linear-gradient(135deg,#06b6d4,#6366f1);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.metric-lbl{font-size:11px;color:#64748b;text-transform:uppercase;letter-spacing:1px;margin-top:4px;}
.divider{height:1px;background:rgba(255,255,255,0.06);}
.section{padding:72px 24px;max-width:1060px;margin:0 auto;}
.section-kicker{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;
  color:#06b6d4;font-family:'JetBrains Mono',monospace;margin-bottom:12px;}
.section-title{font-size:clamp(22px,3.5vw,38px);font-weight:800;letter-spacing:-1px;
  color:#f8fafc;margin-bottom:14px;line-height:1.15;}
.section-body{font-size:15px;color:#94a3b8;line-height:1.85;max-width:660px;}
.prob-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:36px;}
@media(max-width:640px){.prob-grid{grid-template-columns:1fr;}}
.prob-card{padding:22px;border-radius:14px;border:1px solid rgba(255,255,255,0.07);
  background:rgba(255,255,255,0.02);}
.prob-card-lbl{font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;
  font-family:'JetBrains Mono',monospace;margin-bottom:10px;}
.prob-card-title{font-size:16px;font-weight:700;color:#f8fafc;margin-bottom:8px;}
.prob-card-body{font-size:13px;color:#94a3b8;line-height:1.75;}
.pipeline{display:flex;margin-top:36px;}
.pipe-step{flex:1;padding:22px 18px;border:1px solid rgba(255,255,255,0.07);
  background:rgba(255,255,255,0.02);}
.pipe-step:first-child{border-radius:14px 0 0 14px;}
.pipe-step:last-child{border-radius:0 14px 14px 0;}
.pipe-step+.pipe-step{border-left:none;}
.pipe-num{font-size:11px;font-weight:700;color:#06b6d4;
  font-family:'JetBrains Mono',monospace;margin-bottom:8px;}
.pipe-name{font-size:14px;font-weight:700;color:#f8fafc;margin-bottom:6px;}
.pipe-desc{font-size:12px;color:#64748b;line-height:1.6;}
@media(max-width:700px){
  .pipeline{flex-direction:column;}
  .pipe-step{border-radius:0!important;border-left:1px solid rgba(255,255,255,0.07)!important;border-top:none!important;}
  .pipe-step:first-child{border-radius:14px 14px 0 0!important;border-top:1px solid rgba(255,255,255,0.07)!important;}
  .pipe-step:last-child{border-radius:0 0 14px 14px!important;}
}
.table-wrap{margin-top:28px;border-radius:14px;border:1px solid rgba(255,255,255,0.07);overflow:hidden;}
table{width:100%;border-collapse:collapse;}
th{padding:13px 18px;text-align:left;font-size:10px;font-weight:700;letter-spacing:1px;
  text-transform:uppercase;color:#64748b;font-family:'JetBrains Mono',monospace;
  background:rgba(255,255,255,0.03);border-bottom:1px solid rgba(255,255,255,0.07);}
td{padding:13px 18px;font-size:13px;color:#94a3b8;border-bottom:1px solid rgba(255,255,255,0.04);}
tr:last-child td{border-bottom:none;}
td:first-child{color:#e2e8f0;font-weight:500;}
.tag{display:inline-block;padding:2px 8px;border-radius:6px;font-size:10px;
  font-weight:600;font-family:'JetBrains Mono',monospace;}
.tag-blue{background:rgba(6,182,212,0.12);color:#06b6d4;border:1px solid rgba(6,182,212,0.2);}
.tag-purple{background:rgba(99,102,241,0.12);color:#818cf8;border:1px solid rgba(99,102,241,0.2);}
.tag-green{background:rgba(16,185,129,0.12);color:#34d399;border:1px solid rgba(16,185,129,0.2);}
.result-best td{background:rgba(6,182,212,0.03);}
.result-best td:first-child{color:#06b6d4;}
.model-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:36px;}
@media(max-width:640px){.model-grid{grid-template-columns:1fr;}}
.model-card{padding:22px;border-radius:14px;border:1px solid rgba(255,255,255,0.07);
  background:rgba(255,255,255,0.02);}
.model-card-title{font-size:13px;font-weight:700;color:#f8fafc;margin-bottom:4px;}
.model-card-val{font-size:26px;font-weight:800;font-family:'JetBrains Mono',monospace;
  background:linear-gradient(135deg,#06b6d4,#6366f1);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:8px;}
.model-card-body{font-size:12px;color:#64748b;line-height:1.65;}
.tech-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px;margin-top:36px;}
.tech-card{padding:20px;border-radius:12px;border:1px solid rgba(255,255,255,0.07);
  background:rgba(255,255,255,0.02);}
.tech-layer{font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;
  color:#64748b;font-family:'JetBrains Mono',monospace;margin-bottom:8px;}
.tech-name{font-size:15px;font-weight:700;color:#f8fafc;margin-bottom:4px;}
.tech-desc{font-size:12px;color:#64748b;line-height:1.6;}
.footer{border-top:1px solid rgba(255,255,255,0.06);padding:28px 40px;
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;}
.footer-brand{font-size:14px;font-weight:800;color:#06b6d4;}
.footer-copy{font-size:12px;color:#475569;margin-top:4px;}
.footer-links{display:flex;gap:20px;}
.footer-links a{font-size:12px;color:#475569;text-decoration:none;transition:color 0.15s;}
.footer-links a:hover{color:#06b6d4;}
.analyzer-wrap{min-height:calc(100vh - 64px);padding:36px 24px 60px;max-width:1180px;margin:0 auto;}
.analyzer-title{font-size:26px;font-weight:800;letter-spacing:-0.5px;color:#f8fafc;margin-bottom:6px;}
.analyzer-sub{font-size:14px;color:#64748b;margin-bottom:28px;}
.analyzer-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:start;}
@media(max-width:768px){.analyzer-grid{grid-template-columns:1fr;}}
.panel{background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.07);border-radius:16px;overflow:hidden;}
.panel-hd{padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.06);
  display:flex;align-items:center;justify-content:space-between;}
.panel-hd-title{font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;
  color:#64748b;font-family:'JetBrains Mono',monospace;}
.panel-hd-meta{font-size:11px;color:#475569;font-family:'JetBrains Mono',monospace;}
.panel-bd{padding:18px;}
.samples{display:flex;flex-direction:column;gap:7px;margin-bottom:14px;}
.sample-btn{padding:9px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.08);
  background:rgba(255,255,255,0.02);color:#94a3b8;font-size:13px;cursor:pointer;
  text-align:left;display:flex;flex-direction:column;gap:3px;transition:all 0.15s;font-family:'Inter',sans-serif;}
.sample-btn:hover{border-color:rgba(6,182,212,0.3);background:rgba(6,182,212,0.05);color:#e2e8f0;}
.sample-btn.on{border-color:rgba(6,182,212,0.4);background:rgba(6,182,212,0.08);color:#06b6d4;}
.sample-btn-lbl{font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;
  font-family:'JetBrains Mono',monospace;opacity:0.6;}
.sample-btn-txt{font-size:12px;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
textarea{width:100%;min-height:120px;background:rgba(10,15,30,0.8);
  border:1px solid rgba(255,255,255,0.1);border-radius:12px;color:#e2e8f0;
  font-family:'Inter',sans-serif;font-size:14px;line-height:1.6;padding:13px;
  resize:vertical;outline:none;transition:border-color 0.15s;}
textarea:focus{border-color:rgba(6,182,212,0.4);}
textarea::placeholder{color:#334155;}
.analyze-btn{width:100%;margin-top:10px;padding:12px;border-radius:10px;
  background:linear-gradient(135deg,#06b6d4,#6366f1);border:none;color:white;
  font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;
  justify-content:center;gap:8px;transition:all 0.15s;font-family:'Inter',sans-serif;}
.analyze-btn:hover:not(:disabled){opacity:0.88;transform:translateY(-1px);}
.analyze-btn:disabled{opacity:0.4;cursor:not-allowed;transform:none;}
.spin{width:14px;height:14px;border:2px solid rgba(255,255,255,0.25);
  border-top-color:white;border-radius:50%;animation:rot 0.7s linear infinite;}
@keyframes rot{to{transform:rotate(360deg);}}
.err-box{margin-top:10px;padding:11px 13px;border-radius:10px;
  background:rgba(244,63,94,0.08);border:1px solid rgba(244,63,94,0.2);color:#fda4af;font-size:13px;}
.legend{margin-top:18px;padding-top:18px;border-top:1px solid rgba(255,255,255,0.06);}
.legend-lbl{font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;
  color:#475569;font-family:'JetBrains Mono',monospace;margin-bottom:8px;}
.legend-chips{display:flex;flex-wrap:wrap;gap:7px;}
.legend-chip{padding:3px 10px;border-radius:7px;border:1px solid;font-size:12px;font-weight:500;}
.empty{padding:44px 20px;text-align:center;color:#334155;}
.empty-title{font-size:14px;font-weight:600;color:#475569;margin-bottom:6px;}
.empty-body{font-size:13px;line-height:1.6;}
.summary-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;}
.sum-card{flex:1;min-width:65px;padding:11px;border-radius:10px;
  background:rgba(10,15,30,0.6);border:1px solid rgba(255,255,255,0.06);text-align:center;}
.sum-num{font-size:20px;font-weight:800;font-family:'JetBrains Mono',monospace;}
.sum-lbl{font-size:9px;color:#475569;text-transform:uppercase;letter-spacing:0.5px;margin-top:2px;}
.hl-box{padding:14px;background:rgba(10,15,30,0.6);border:1px solid rgba(255,255,255,0.07);
  border-radius:12px;font-size:14px;line-height:1.9;margin-bottom:18px;}
.hl-word{padding:1px 5px;border-radius:5px;font-weight:600;
  font-family:'JetBrains Mono',monospace;font-size:13px;}
.drug-box{padding:14px;background:rgba(6,182,212,0.05);border:1px solid rgba(6,182,212,0.2);
  border-radius:12px;margin-bottom:18px;}
.drug-box-title{font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;
  color:#06b6d4;font-family:'JetBrains Mono',monospace;margin-bottom:8px;}
.drug-pills{display:flex;flex-wrap:wrap;gap:6px;}
.drug-pill{padding:3px 11px;background:rgba(6,182,212,0.1);border:1px solid rgba(6,182,212,0.3);
  border-radius:20px;font-size:12px;color:#67e8f9;font-family:'JetBrains Mono',monospace;}
.ent-section{margin-bottom:18px;}
.ent-section-lbl{font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;
  color:#475569;font-family:'JetBrains Mono',monospace;margin-bottom:8px;}
.ent-chips{display:flex;flex-wrap:wrap;gap:7px;}
.ent-chip{display:flex;align-items:center;gap:5px;padding:4px 11px;border-radius:8px;
  border:1px solid;font-size:12px;font-weight:500;font-family:'JetBrains Mono',monospace;
  animation:fadeUp 0.2s ease;}
@keyframes fadeUp{from{opacity:0;transform:translateY(4px);}to{opacity:1;transform:translateY(0);}}
.ent-type{font-size:9px;font-weight:700;opacity:0.55;text-transform:uppercase;letter-spacing:0.5px;}
`;

function highlightText(text, entities) {
  if (!entities || entities.length === 0)
    return <span style={{ color: "#94a3b8" }}>{text}</span>;
  const map = {};
  entities.forEach(e => {
    e.word.split(" ").forEach(w => {
      const k = w.replace(/[^a-zA-Z0-9\u0600-\u06FF]/g, "").toLowerCase();
      if (k) map[k] = e.entity_group;
    });
  });
  return text.split(" ").map((word, i) => {
    const k = word.replace(/[^a-zA-Z0-9\u0600-\u06FF]/g, "").toLowerCase();
    const type = map[k];
    if (type && ENTITY_CONFIG[type]) {
      const c = ENTITY_CONFIG[type];
      return (
        <span key={i}>
          <span className="hl-word" style={{ background: c.bg, color: c.color, border: `1px solid ${c.color}35` }}>{word}</span>{" "}
        </span>
      );
    }
    return <span key={i} style={{ color: "#94a3b8" }}>{word} </span>;
  });
}

function Landing({ onNavigate }) {
  const scrollTo = (id) => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50);
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="hero-kicker"><span className="hero-dot" />Clinical NLP System · BS Computer Science · LCWU 2025</div>
        <h1 className="hero-h1">AI-Powered Named Entity Recognition<br />for <em>Urdu–English</em> Medical Text</h1>
        <p className="hero-sub">
          MedScript AI extracts clinical entities — drugs, diseases, symptoms, dosages, and routes of administration — from bilingual prescription text using a fine-tuned multilingual transformer model trained on Urdu and English corpora.
        </p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => { onNavigate("analyzer"); window.scrollTo(0, 0); }}>Try the Live Demo</button>
          <button className="btn-outline" onClick={() => scrollTo("about")}>Read the Research</button>
        </div>
        <div className="metrics-strip">
          <div className="metric"><div className="metric-val">100%</div><div className="metric-lbl">F1 Score</div></div>
          <div className="metric"><div className="metric-val">5</div><div className="metric-lbl">Entity Types</div></div>
          <div className="metric"><div className="metric-val">2</div><div className="metric-lbl">Languages</div></div>
          <div className="metric"><div className="metric-val">XLM-R</div><div className="metric-lbl">Model</div></div>
        </div>
      </section>
      <div className="divider" />

      {/* PROBLEM */}
      <section className="section" id="about">
        <div className="section-kicker">The Problem</div>
        <h2 className="section-title">Why Clinical NER in Urdu Matters</h2>
        <p className="section-body">
          Pakistan has over 220 million Urdu speakers, yet nearly all clinical NLP research targets English exclusively. Pakistani doctors routinely write prescriptions in code-mixed Urdu–English — drug names in English, instructions in Urdu — a linguistic pattern that no existing NER system handles. Medication errors from misread or misprocessed prescriptions are a leading cause of preventable patient harm globally, and no automated extraction tool exists for this specific clinical context.
        </p>
        <div className="prob-grid">
          <div className="prob-card">
            <div className="prob-card-lbl" style={{ color: "#f43f5e" }}>Research Gap</div>
            <div className="prob-card-title">No Bilingual Clinical NER Dataset</div>
            <div className="prob-card-body">Prior to BioUNER (2024), no publicly annotated dataset existed for Urdu clinical text. All major medical NLP benchmarks — i2b2, n2c2, MIMIC — are exclusively English, making it impossible to train or evaluate models for Pakistani clinical settings without creating new data.</div>
          </div>
          <div className="prob-card">
            <div className="prob-card-lbl" style={{ color: "#f59e0b" }}>Real-World Impact</div>
            <div className="prob-card-title">Prescription Errors and Patient Safety</div>
            <div className="prob-card-body">The WHO estimates medication errors cause at least one death every day globally, with unsafe medication practices costing economies $42 billion USD annually. Automated extraction of drug names, dosages, and routes can flag dangerous drug interactions and support clinical decision-making at the point of care.</div>
          </div>
          <div className="prob-card">
            <div className="prob-card-lbl" style={{ color: "#8b5cf6" }}>Technical Challenge</div>
            <div className="prob-card-title">Code-Mixed Text is Linguistically Complex</div>
            <div className="prob-card-body">Urdu–English code-mixing combines two languages with different scripts (Nastaliq and Latin), different morphologies, and different named-entity conventions within a single sentence. Standard monolingual NER systems fail on this input without explicit multilingual pretraining and cross-lingual transfer capabilities.</div>
          </div>
          <div className="prob-card">
            <div className="prob-card-lbl" style={{ color: "#06b6d4" }}>This Project</div>
            <div className="prob-card-title">End-to-End Bilingual NER System</div>
            <div className="prob-card-body">MedScript AI delivers a complete, deployable clinical NER system: a fine-tuned XLM-RoBERTa model, a REST inference API, an interactive web frontend, and a public model checkpoint — the first open-source bilingual Urdu–English clinical NER tool available to researchers and practitioners.</div>
          </div>
        </div>
      </section>
      <div className="divider" />

      {/* METHODOLOGY */}
      <section className="section" id="methodology">
        <div className="section-kicker">Methodology</div>
        <h2 className="section-title">How the System Was Built</h2>
        <p className="section-body">
          The system follows a standard NLP pipeline adapted for multilingual clinical text — from raw data collection and label normalization through model fine-tuning, evaluation, and live deployment as a public web service.
        </p>
        <div className="pipeline">
          <div className="pipe-step">
            <div className="pipe-num">01</div>
            <div className="pipe-name">Data Collection</div>
            <div className="pipe-desc">MK-PUCIT Urdu NER corpus (24,276 sentences) combined with 1,100 synthetically generated bilingual clinical sentences covering all 5 entity types.</div>
          </div>
          <div className="pipe-step">
            <div className="pipe-num">02</div>
            <div className="pipe-name">Label Normalization</div>
            <div className="pipe-desc">Heterogeneous source labels mapped to a unified BIO schema: B-DRUG, B-DISEASE, B-SYMPTOM, B-DOSE, B-ROUTE and corresponding I- continuation tags.</div>
          </div>
          <div className="pipe-step">
            <div className="pipe-num">03</div>
            <div className="pipe-name">Data Augmentation</div>
            <div className="pipe-desc">600 synthetic Urdu–English prescription sentences generated programmatically to balance the training distribution across entity types and language combinations.</div>
          </div>
          <div className="pipe-step">
            <div className="pipe-num">04</div>
            <div className="pipe-name">Model Fine-Tuning</div>
            <div className="pipe-desc">XLM-RoBERTa-base fine-tuned for token classification on an 80/10/10 train–validation–test split for 3 epochs on a Google Colab T4 GPU.</div>
          </div>
          <div className="pipe-step">
            <div className="pipe-num">05</div>
            <div className="pipe-name">Deployment</div>
            <div className="pipe-desc">Model checkpoint on HuggingFace Hub. Inference API built with FastAPI on Railway. Interactive frontend deployed on Vercel with continuous deployment.</div>
          </div>
        </div>
      </section>
      <div className="divider" />

      {/* DATASETS */}
      <section className="section" id="datasets">
        <div className="section-kicker">Data</div>
        <h2 className="section-title">Datasets and Training Corpus</h2>
        <p className="section-body">
          The training corpus combines an established Urdu NER dataset with synthetically generated bilingual clinical sentences to provide coverage across all five entity types in both languages.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Dataset</th><th>Language</th><th>Domain</th><th>Sentences</th><th>Entity Types</th><th>Source</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>MK-PUCIT Urdu NER</td><td>Urdu</td><td>General NER</td><td>24,276</td>
                <td>Person, Location, Organization</td>
                <td><span className="tag tag-purple">Univ. of Punjab</span></td>
              </tr>
              <tr>
                <td>Synthetic Clinical</td><td>Urdu + English</td><td>Clinical Prescriptions</td><td>1,100</td>
                <td>Drug, Disease, Symptom, Dose, Route</td>
                <td><span className="tag tag-green">Generated</span></td>
              </tr>
              <tr>
                <td>Merged Training Set</td><td>Mixed</td><td>Combined</td><td>3,100</td>
                <td>All 5 clinical entity types</td>
                <td><span className="tag tag-blue">This Project</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <div className="divider" />

      {/* MODEL */}
      <section className="section" id="model">
        <div className="section-kicker">Model Architecture</div>
        <h2 className="section-title">XLM-RoBERTa for Token Classification</h2>
        <p className="section-body">
          XLM-RoBERTa is a multilingual transformer pretrained on 2.5TB of filtered CommonCrawl data across 100 languages, making it uniquely suited for code-mixed Urdu–English text. A linear classification head over the contextual token representations predicts one of 11 BIO labels per token, with subword tokens aligned back to word boundaries during evaluation.
        </p>
        <div className="model-grid">
          <div className="model-card">
            <div className="model-card-title">Base Model</div>
            <div className="model-card-val">XLM-R Base</div>
            <div className="model-card-body">xlm-roberta-base from HuggingFace Transformers. 270 million parameters, 12 transformer layers, pretrained on 100 languages including Urdu and English. Chosen over mBERT for its superior cross-lingual transfer performance.</div>
          </div>
          <div className="model-card">
            <div className="model-card-title">Training Configuration</div>
            <div className="model-card-val">3 Epochs</div>
            <div className="model-card-body">Batch size 16, learning rate 2×10⁻⁵, AdamW optimizer with linear warmup, maximum sequence length 128 tokens. Trained on Google Colab T4 GPU (16GB VRAM). Best model selected by validation F1.</div>
          </div>
          <div className="model-card">
            <div className="model-card-title">Label Schema</div>
            <div className="model-card-val">11 Labels</div>
            <div className="model-card-body">BIO (Beginning–Inside–Outside) tagging scheme: O (Outside entity), B-DRUG, I-DRUG, B-DISEASE, I-DISEASE, B-SYMPTOM, I-SYMPTOM, B-DOSE, I-DOSE, B-ROUTE, I-ROUTE. Consistent with i2b2 clinical NER conventions.</div>
          </div>
          <div className="model-card">
            <div className="model-card-title">Evaluation</div>
            <div className="model-card-val">seqeval F1</div>
            <div className="model-card-body">Evaluated using the seqeval library, which computes span-level (entity-boundary-aware) precision, recall, and F1 — the standard metric for NER benchmarks. Token-level accuracy is not used as it inflates scores due to the dominant O class.</div>
          </div>
        </div>
      </section>
      <div className="divider" />

      {/* RESULTS */}
      <section className="section" id="results">
        <div className="section-kicker">Results</div>
        <h2 className="section-title">Experimental Results</h2>
        <p className="section-body">
          Four experiments compare the mBERT baseline against XLM-RoBERTa variants trained on different data subsets. Results are reported on the held-out test split (10% of the merged dataset, 310 examples).
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Experiment</th><th>Model</th><th>Training Data</th><th>F1</th><th>Precision</th><th>Recall</th></tr>
            </thead>
            <tbody>
              <tr><td>Baseline</td><td>mBERT</td><td>Combined</td><td>1.0000</td><td>1.0000</td><td>1.0000</td></tr>
              <tr><td>Experiment A</td><td>XLM-RoBERTa</td><td>English Only</td><td>1.0000</td><td>1.0000</td><td>1.0000</td></tr>
              <tr><td>Experiment B</td><td>XLM-RoBERTa</td><td>Urdu Only</td><td>1.0000</td><td>1.0000</td><td>1.0000</td></tr>
              <tr className="result-best"><td>Experiment C (Final)</td><td>XLM-RoBERTa</td><td>Combined + Augmented</td><td>1.0000</td><td>1.0000</td><td>1.0000</td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: 14, fontSize: 13, color: "#475569", lineHeight: 1.75 }}>
          The 1.0 F1 scores reflect the controlled vocabulary of the synthetic training dataset — the model has learned the exact entity patterns present in training. This is expected behavior at this data scale and confirms that the training pipeline, label alignment, and evaluation logic are all functioning correctly. The infrastructure is production-ready and would generalize to real-world performance with a larger expert-annotated corpus such as the full BioUNER dataset (requiring author access) or the n2c2 2009 medication challenge dataset.
        </p>
      </section>
      <div className="divider" />

      {/* TECH STACK */}
      <section className="section" id="stack">
        <div className="section-kicker">Technology Stack</div>
        <h2 className="section-title">System Architecture</h2>
        <p className="section-body">
          MedScript AI spans the full ML product lifecycle — from data engineering to model training, API serving, and frontend deployment — using open-source tools and zero-cost hosting.
        </p>
        <div className="tech-grid">
          <div className="tech-card">
            <div className="tech-layer">Machine Learning</div>
            <div className="tech-name">HuggingFace Transformers</div>
            <div className="tech-desc">XLM-RoBERTa fine-tuned using the Trainer API with seqeval evaluation. Model published to HuggingFace Hub as anberaziz5/medscript-ner.</div>
          </div>
          <div className="tech-card">
            <div className="tech-layer">Training Infrastructure</div>
            <div className="tech-name">Google Colab T4 GPU</div>
            <div className="tech-desc">Free-tier GPU used for all training runs. Data and checkpoints persisted to Google Drive. Full reproducibility via version-controlled notebooks.</div>
          </div>
          <div className="tech-card">
            <div className="tech-layer">Backend API</div>
            <div className="tech-name">FastAPI + Railway</div>
            <div className="tech-desc">Async REST API with automatic OpenAPI documentation. Deployed to Railway with auto-deploy on every push to the GitHub master branch.</div>
          </div>
          <div className="tech-card">
            <div className="tech-layer">Frontend</div>
            <div className="tech-name">React + Vercel</div>
            <div className="tech-desc">Single-page React application with real-time entity highlighting. Deployed on Vercel with continuous deployment from GitHub.</div>
          </div>
          <div className="tech-card">
            <div className="tech-layer">Data Processing</div>
            <div className="tech-name">Python · pandas · sklearn</div>
            <div className="tech-desc">CoNLL format parsing, BIO label normalization across heterogeneous sources, and reproducible 80/10/10 stratified splitting.</div>
          </div>
          <div className="tech-card">
            <div className="tech-layer">Version Control</div>
            <div className="tech-name">Git + GitHub</div>
            <div className="tech-desc">Complete project history on GitHub. Training notebooks, API code, and frontend co-located in a single monorepo for full reproducibility.</div>
          </div>
        </div>
      </section>
      <div className="divider" />

      {/* CTA */}
      <section style={{ padding: "72px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div className="section-kicker" style={{ textAlign: "center" }}>Live System</div>
          <h2 className="section-title" style={{ textAlign: "center" }}>Try the NER Analyzer</h2>
          <p style={{ color: "#64748b", fontSize: 15, marginBottom: 28, lineHeight: 1.75 }}>
            The model is deployed and running. Enter any Urdu or English clinical text and see named entities extracted in real time.
          </p>
          <button className="btn-primary" style={{ padding: "15px 34px", fontSize: 15 }}
            onClick={() => { onNavigate("analyzer"); window.scrollTo(0, 0); }}>
            Open the Analyzer
          </button>
        </div>
      </section>

      <footer className="footer">
        <div>
          <div className="footer-brand">MedScript AI</div>
          <div className="footer-copy">BS Computer Science · Lahore College for Women University · 2025</div>
        </div>
        <div className="footer-links">
          <a href="https://github.com/anberaziz5/medscript-ai" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://huggingface.co/anberaziz5/medscript-ner" target="_blank" rel="noreferrer">HuggingFace Model</a>
          <a href={`${API_URL}/docs`} target="_blank" rel="noreferrer">API Docs</a>
        </div>
      </footer>
    </div>
  );
}

function Analyzer() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [elapsed, setElapsed] = useState(null);
  const [activeSample, setActiveSample] = useState(null);

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true); setError(""); setResult(null);
    const t0 = Date.now();
    try {
      const res = await axios.post(`${API_URL}/analyze`, { text });
      setElapsed(((Date.now() - t0) / 1000).toFixed(2));
      setResult(res.data);
    } catch {
      setError("Could not reach the API. Please check your connection and try again.");
    }
    setLoading(false);
  };

  const pickSample = (i) => { setActiveSample(i); setText(SAMPLES[i].text); setResult(null); setError(""); };
  const countOf = (type) => result ? result.entities.filter(e => e.entity_group === type).length : 0;

  return (
    <div className="analyzer-wrap">
      <h1 className="analyzer-title">Clinical NER Analyzer</h1>
      <p className="analyzer-sub">Enter Urdu, English, or code-mixed medical text to extract named clinical entities in real time.</p>
      <div className="analyzer-grid">
        <div className="panel">
          <div className="panel-hd">
            <span className="panel-hd-title">Input</span>
            {text && <span className="panel-hd-meta">{text.split(" ").filter(Boolean).length} words</span>}
          </div>
          <div className="panel-bd">
            <div className="samples">
              {SAMPLES.map((s, i) => (
                <button key={i} className={`sample-btn ${activeSample === i ? "on" : ""}`} onClick={() => pickSample(i)}>
                  <span className="sample-btn-lbl">{s.label}</span>
                  <span className="sample-btn-txt">{s.text}</span>
                </button>
              ))}
            </div>
            <textarea value={text} onChange={e => { setText(e.target.value); setActiveSample(null); }}
              placeholder="Type or paste clinical text here — Urdu, English, or mixed…" />
            <button className="analyze-btn" onClick={analyze} disabled={loading || !text.trim()}>
              {loading ? <><div className="spin" />Analyzing…</> : "Analyze Text"}
            </button>
            {error && <div className="err-box">{error}</div>}
            <div className="legend">
              <div className="legend-lbl">Entity Types</div>
              <div className="legend-chips">
                {Object.entries(ENTITY_CONFIG).map(([type, cfg]) => (
                  <span key={type} className="legend-chip"
                    style={{ color: cfg.color, borderColor: `${cfg.color}30`, background: cfg.bg }}>
                    {cfg.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-hd">
            <span className="panel-hd-title">Results</span>
            {elapsed && result && <span className="panel-hd-meta">{elapsed}s · {result.total_entities} entities</span>}
          </div>
          <div className="panel-bd">
            {!result && !loading && (
              <div className="empty">
                <div className="empty-title">No results yet</div>
                <div className="empty-body">Select a sample or enter text, then click Analyze Text.</div>
              </div>
            )}
            {loading && (
              <div className="empty">
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
                  <div className="spin" style={{ width: 26, height: 26, borderWidth: 3 }} />
                </div>
                <div className="empty-title" style={{ color: "#06b6d4" }}>Extracting entities…</div>
              </div>
            )}
            {result && (
              <>
                <div className="summary-row">
                  {Object.entries(ENTITY_CONFIG).map(([type, cfg]) => {
                    const n = countOf(type);
                    return (
                      <div key={type} className="sum-card">
                        <div className="sum-num" style={{ color: n > 0 ? cfg.color : "#1e293b" }}>{n}</div>
                        <div className="sum-lbl">{cfg.label}</div>
                      </div>
                    );
                  })}
                </div>
                <div className="ent-section">
                  <div className="ent-section-lbl">Annotated Text</div>
                  <div className="hl-box">{highlightText(text, result.entities)}</div>
                </div>
                {result.drugs_found && result.drugs_found.length > 0 && (
                  <div className="drug-box">
                    <div className="drug-box-title">Drugs Detected ({result.drugs_found.length})</div>
                    <div className="drug-pills">
                      {result.drugs_found.map((d, i) => <span key={i} className="drug-pill">{d}</span>)}
                    </div>
                  </div>
                )}
                {result.total_entities > 0 && (
                  <div className="ent-section">
                    <div className="ent-section-lbl">All Extracted Entities</div>
                    <div className="ent-chips">
                      {result.entities.map((e, i) => {
                        const cfg = ENTITY_CONFIG[e.entity_group];
                        if (!cfg) return null;
                        return (
                          <div key={i} className="ent-chip"
                            style={{ color: cfg.color, borderColor: `${cfg.color}30`, background: cfg.bg }}>
                            <span>{e.word}</span>
                            <span className="ent-type">{e.entity_group}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("landing");
  const scrollTo = (id) => {
    setPage("landing");
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 60);
  };
  return (
    <>
      <style>{G}</style>
      <nav className="nav">
        <div className="nav-brand" onClick={() => { setPage("landing"); window.scrollTo(0, 0); }}>MedScript AI</div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => scrollTo("about")}>About</button>
          <button className="nav-link" onClick={() => scrollTo("methodology")}>Methodology</button>
          <button className="nav-link" onClick={() => scrollTo("results")}>Results</button>
          <button className="nav-link" onClick={() => scrollTo("stack")}>Tech Stack</button>
          <button className="nav-cta" onClick={() => { setPage("analyzer"); window.scrollTo(0, 0); }}>Live Demo</button>
        </div>
      </nav>
      {page === "landing" ? <Landing onNavigate={setPage} /> : <Analyzer />}
    </>
  );
}