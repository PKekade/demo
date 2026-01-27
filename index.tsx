/**
 * TalentLens AI - Vanilla JS / TypeScript Orchestration
 * Handles API calls to FastAPI backend and DOM manipulation.
 */

// ------------------ Global State ------------------
let evaluationsCount = 0;

// ------------------ DOM Elements ------------------
const jdTitleInput = document.getElementById('jd-title') as HTMLInputElement;
const jdContentInput = document.getElementById('jd-content') as HTMLTextAreaElement;
const resumeUpload = document.getElementById('resume-upload') as HTMLInputElement;

const resultsContainer = document.getElementById('results-container') as HTMLDivElement;
const emptyState = document.getElementById('empty-state') as HTMLDivElement;
const loadingState = document.getElementById('loading-state') as HTMLDivElement;
const resultsCountBadge = document.getElementById('results-count') as HTMLSpanElement;
const errorMessage = document.getElementById('error-message') as HTMLDivElement;

const interviewSection = document.getElementById(
  'interview-questions-section'
) as HTMLDivElement;

const questionsContainer = document.getElementById(
  'questions-container'
) as HTMLDivElement;

const questionTabs = document.querySelectorAll(
  '.question-tab'
) as NodeListOf<HTMLButtonElement>;

// ------------------ Helpers ------------------
function getScoreColorClass(score: number): string {
  if (score >= 80) return 'bg-green-100 text-green-700 border-green-200';
  if (score >= 60) return 'bg-amber-100 text-amber-700 border-amber-200';
  return 'bg-red-100 text-red-700 border-red-200';
}

// ------------------ API Service ------------------
async function evaluateCandidate(
  title: string,
  content: string,
  file: File
): Promise<any> {
  const formData = new FormData();
  formData.append('jd_title', title);
  formData.append('jd_content', content);
  formData.append('resume', file);

  const response = await fetch('http://localhost:8000/evaluate', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || 'Evaluation failed');
  }

  return response.json();
}

// ------------------ Interview Questions Renderer ------------------
function renderInterviewQuestions(questions: any[]) {
  interviewSection.classList.remove('hidden');
  questionsContainer.innerHTML = '';

  questions.forEach((q, index) => {
    const block = document.createElement('div');
    block.className =
      'border rounded-lg p-4 bg-slate-50 hover:bg-slate-100 transition';

    block.innerHTML = `
      <p class="font-semibold text-slate-900">
        ${index + 1}. ${q.question}
      </p>
      <p class="text-xs text-indigo-600 mt-1">
        Target Skill: ${q.targetSkill}
      </p>
      <p class="text-sm text-slate-600 mt-2">
        <strong>Why asked:</strong> ${q.probeReason}
      </p>
    `;

    questionsContainer.appendChild(block);
  });
}

// ------------------ Result Card ------------------
function createResultCard(evalData: any): HTMLDivElement {
  const card = document.createElement('div');
  const cardId = `card-${Math.random().toString(36).slice(2, 10)}`;

  card.className =
    'bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden animate-fadeIn mb-8';

  card.innerHTML = `
    <div class="p-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
      <div>
        <h3 class="text-xl font-bold">${evalData.candidateName}</h3>
        <p class="text-sm text-slate-500 italic mt-1">
          ${evalData.alignmentReasoning}
        </p>
      </div>
      <div class="px-4 py-2 rounded-full border font-bold text-lg ${getScoreColorClass(
        evalData.overallScore
      )}">
        ${evalData.overallScore}%
      </div>
    </div>

    <div class="p-6 space-y-8">
      <section class="bg-slate-50 rounded-lg border p-4">
        <button id="toggle-${cardId}" class="flex justify-between w-full text-xs font-bold text-slate-500 uppercase">
          <span>Agent Orchestration Log</span>
          <span id="toggle-label-${cardId}">+ View Reasoning</span>
        </button>

        <div id="log-${cardId}" class="hidden mt-4 text-[11px] space-y-2">
          <p><strong class="text-indigo-600">[SCRUTINIZER]</strong> ${evalData.agentReasoningLog.scrutinizerNotes}</p>
          <p><strong class="text-red-600">[CRITIC]</strong> ${evalData.agentReasoningLog.criticNotes}</p>
          <p><strong class="text-emerald-600">[STRATEGIST]</strong> ${evalData.agentReasoningLog.strategistNotes}</p>
        </div>
      </section>
    </div>
  `;

  // Toggle logic
  const toggleBtn = card.querySelector(`#toggle-${cardId}`) as HTMLButtonElement;
  const logSection = card.querySelector(`#log-${cardId}`) as HTMLDivElement;
  const toggleLabel = card.querySelector(`#toggle-label-${cardId}`) as HTMLSpanElement;

  toggleBtn.addEventListener('click', () => {
    const isHidden = logSection.classList.contains('hidden');
    logSection.classList.toggle('hidden');
    toggleLabel.textContent = isHidden ? '− Hide' : '+ View Reasoning';
  });

  return card;
}

// ------------------ Tabs Handling ------------------
questionTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    questionTabs.forEach((t) =>
      t.classList.replace('bg-indigo-600', 'bg-slate-100')
    );
    questionTabs.forEach((t) =>
      t.classList.replace('text-white', 'text-slate-700')
    );

    tab.classList.replace('bg-slate-100', 'bg-indigo-600');
    tab.classList.replace('text-slate-700', 'text-white');

    const selected = tab.dataset.tab;
    const data = (window as any).latestQuestions;

    if (data && selected) {
      renderInterviewQuestions(data);
    }
  });
});

// ------------------ File Upload Handler ------------------
resumeUpload.addEventListener('change', async () => {
  const files = resumeUpload.files;
  if (!files || files.length === 0) return;

  const title = jdTitleInput.value.trim();
  const content = jdContentInput.value.trim();

  if (!title || !content) {
    alert('Please enter Job Title and Requirements');
    resumeUpload.value = '';
    return;
  }

  emptyState.classList.add('hidden');
  loadingState.classList.remove('hidden');
  errorMessage.classList.add('hidden');

  try {
    for (const file of Array.from(files)) {
      if (
        file.type !== 'application/pdf' &&
        file.type !== 'text/plain'
      ) {
        throw new Error('Only PDF or TXT resumes are allowed');
      }

      const data = await evaluateCandidate(title, content, file);

      const card = createResultCard(data);
      resultsContainer.insertBefore(card, loadingState.nextSibling);

      // Store interview questions globally for tabs
      (window as any).latestQuestions = data.interviewQuestions;

      renderInterviewQuestions(data.interviewQuestions);

      evaluationsCount++;
      resultsCountBadge.textContent = `${evaluationsCount} Results`;
    }
  } catch (err: any) {
    errorMessage.textContent = err.message || 'Server error';
    errorMessage.classList.remove('hidden');
  } finally {
    loadingState.classList.add('hidden');
    resumeUpload.value = '';
  }
});
