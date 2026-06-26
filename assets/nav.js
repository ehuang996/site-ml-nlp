// Injects the sidebar navigation and prev/next footer links on every page.
// Each page must set window.ROOT ('' for index, '../' for chapter pages) before
// loading this script.
(function () {
  const ROOT = window.ROOT || '';

  const CHAPTERS = [
    { file: 'index.html', title: 'Home', part: null },
    { file: 'chapters/01-learning-problem.html', title: '1 · Math & the Learning Problem', part: 'Part I — ML Foundations' },
    { file: 'chapters/02-linear-regression.html', title: '2 · Linear Regression & Optimization', part: 'Part I — ML Foundations' },
    { file: 'chapters/03-linear-classification.html', title: '3 · Linear Classification', part: 'Part I — ML Foundations' },
    { file: 'chapters/04-generalization.html', title: '4 · Generalization & Regularization', part: 'Part I — ML Foundations' },
    { file: 'chapters/05-kernels-svm.html', title: '5 · Kernels & SVMs', part: 'Part I — ML Foundations' },
    { file: 'chapters/06-trees-ensembles.html', title: '6 · Trees, Forests & Boosting', part: 'Part I — ML Foundations' },
    { file: 'chapters/07-neural-networks.html', title: '7 · Neural Networks & Backprop', part: 'Part I — ML Foundations' },
    { file: 'chapters/08-training-in-practice.html', title: '8 · Training Deep Nets in Practice', part: 'Part I — ML Foundations' },
    { file: 'chapters/09-unsupervised.html', title: '9 · Clustering, EM & PCA', part: 'Part I — ML Foundations' },
    { file: 'chapters/10-bandits.html', title: '10 · Bandits & Online Decisions', part: 'Part I — ML Foundations' },
    { file: 'chapters/11-nlp-text-classification.html', title: '11 · NLP & Text Classification', part: 'Part II — Core NLP' },
    { file: 'chapters/12-word-vectors.html', title: '12 · Word Vectors', part: 'Part II — Core NLP' },
    { file: 'chapters/13-sequence-labeling.html', title: '13 · Sequence Labeling: HMMs & CRFs', part: 'Part II — Core NLP' },
    { file: 'chapters/14-language-models-rnns.html', title: '14 · Language Models & RNNs', part: 'Part II — Core NLP' },
    { file: 'chapters/15-seq2seq-attention.html', title: '15 · Seq2seq, Attention & MT', part: 'Part II — Core NLP' },
    { file: 'chapters/16-transformers-pretraining.html', title: '16 · Transformers & Pretraining', part: 'Part II — Core NLP' },
    { file: 'chapters/17-evaluation.html', title: '17 · Evaluation & Benchmarks', part: 'Part III — The Modern LLM Stack' },
    { file: 'chapters/18-retrieval-rag.html', title: '18 · Retrieval & RAG', part: 'Part III — The Modern LLM Stack' },
    { file: 'chapters/19-agents.html', title: '19 · LLM Agents', part: 'Part III — The Modern LLM Stack' },
    { file: 'chapters/20-multimodal.html', title: '20 · Multimodal Models', part: 'Part III — The Modern LLM Stack' },
    { file: 'chapters/21-interpretability.html', title: '21 · Interpretability', part: 'Part III — The Modern LLM Stack' },
    { file: 'chapters/22-risks-safety.html', title: '22 · Risks, Bias & Safety', part: 'Part III — The Modern LLM Stack' },
    { file: 'chapters/23-papers.html', title: '23 · Annotated Papers & Resources', part: 'Reference' },
    { file: 'chapters/24-study-plan.html', title: '24 · Study Plan & Practice Index', part: 'Reference' },
  ];

  // Which chapter is this page?
  const here = location.pathname.split('/').slice(-2).join('/');
  const idx = CHAPTERS.findIndex(c =>
    here.endsWith(c.file.split('/').pop())
  );

  // ---- Sidebar ----
  const sidebar = document.createElement('nav');
  sidebar.id = 'sidebar';
  let html = `<a class="site-title" href="${ROOT}index.html">Zero to Hero:<br><span>Machine Learning &amp; NLP</span></a>`;
  let lastPart = null;
  CHAPTERS.forEach((c, i) => {
    if (c.part && c.part !== lastPart) {
      html += `<div class="part-label">${c.part}</div>`;
      lastPart = c.part;
    }
    const active = i === idx ? ' active' : '';
    html += `<a class="chapter-link${active}" href="${ROOT}${c.file}">${c.title}</a>`;
  });
  sidebar.innerHTML = html;
  document.body.prepend(sidebar);

  // ---- Prev / next footer ----
  if (idx >= 0) {
    const content = document.querySelector('.content');
    if (content) {
      const nav = document.createElement('div');
      nav.className = 'page-nav';
      const prev = CHAPTERS[idx - 1];
      const next = CHAPTERS[idx + 1];
      nav.innerHTML =
        (prev
          ? `<a href="${ROOT}${prev.file}"><span class="dir">← Previous</span>${prev.title}</a>`
          : '<span></span>') +
        (next
          ? `<a href="${ROOT}${next.file}" style="text-align:right"><span class="dir">Next →</span>${next.title}</a>`
          : '<span></span>');
      content.appendChild(nav);
    }
  }
})();
