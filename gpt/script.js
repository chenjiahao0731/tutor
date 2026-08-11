const questions = [
  {
    key: 'averageScore',
    title: '孩子目前近三次数学考试的平均分是多少？',
    hint: '若暂未计算，填写大致分数即可。',
    field: '<label>平均分<input name="averageScore" type="number" min="0" max="750" inputmode="decimal" placeholder="例如：92" required autofocus /></label>',
  },
  {
    key: 'enthusiasm',
    title: '孩子对于学习的热情高涨吗？',
    hint: '可以结合日常生活，大略形容孩子的学习状态、兴趣或困扰。',
    field: '<label>孩子的日常学习状态<textarea name="enthusiasmDescription" rows="4" placeholder="例如：愿意完成作业，但遇到难题容易回避……" required></textarea></label><label class="score-label">如果学习热情满分为 10 分，您认为有几分？<output id="enthusiasm-value">5 分</output><input name="enthusiasmScore" type="range" min="1" max="10" value="5" /></label>',
  },
  {
    key: 'goal',
    title: '孩子有明确的目标了吗？',
    hint: '例如想考到多少分、想报考哪所大学，或希望在哪一科取得进步。',
    field: '<label>请简单说说孩子的目标<textarea name="goal" rows="4" placeholder="例如：希望数学稳定在 120 分以上，目标是……" required></textarea></label>',
  },
  {
    key: 'difficulty',
    title: '孩子在生活中遇到困难时，愿意主动琢磨吗？',
    hint: '不一定是学习方面。这个问题能帮助我了解孩子面对挑战时的习惯。',
    field: '<label>请描述孩子通常的反应<textarea name="difficulty" rows="4" placeholder="例如：会先自己尝试；需要鼓励后才愿意继续……" required></textarea></label>',
  },
  {
    key: 'phone',
    title: '最后，请留下您的手机号码',
    hint: '我会结合孩子的学习情况与您联系。手机号码仅用于本次学习咨询。',
    field: '<label>手机号码<input name="phone" type="tel" inputmode="tel" autocomplete="tel" pattern="1[3-9][0-9]{9}" placeholder="请输入 11 位手机号码" required autofocus /></label>',
  },
];

const formEndpoint = 'https://formspree.io/f/xzeprrnb';

const invite = document.querySelector('.conversation-invite');
const questionnaire = document.querySelector('#questionnaire');
const form = document.querySelector('#question-form');
const content = document.querySelector('#question-content');
const progress = document.querySelector('#question-progress');
const notice = document.querySelector('#question-notice');
let currentQuestion = 0;
const answers = {};

function renderQuestion() {
  const question = questions[currentQuestion];
  progress.textContent = `${String(currentQuestion + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
  content.innerHTML = `<legend>${question.title}</legend><p class="question-hint">${question.hint}</p>${question.field}`;
  const button = form.querySelector('button');
  button.disabled = false;
  button.textContent = currentQuestion === questions.length - 1 ? '提交咨询' : '继续';
  notice.textContent = '';
  const range = content.querySelector('input[type="range"]');
  const output = content.querySelector('output');
  range?.addEventListener('input', () => { output.textContent = `${range.value} 分`; });
}

document.querySelector('#start-conversation').addEventListener('click', () => {
  invite.classList.add('is-finished');
  questionnaire.hidden = false;
  renderQuestion();
  questionnaire.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  values.forEach((value, key) => { answers[key] = value; });
  const button = form.querySelector('button');

  if (currentQuestion === questions.length - 1) {
    button.disabled = true;
    button.textContent = '正在提交…';
    notice.textContent = '正在提交孩子的学习情况…';
    try {
      const submission = new FormData();
      Object.entries(answers).forEach(([key, value]) => submission.append(key, value));
      submission.append('_subject', '新的家教咨询');
      const response = await fetch(formEndpoint, {
        method: 'POST',
        body: submission,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Submission failed');
      sessionStorage.setItem('tutoringConsultation', JSON.stringify(answers));
      window.location.href = 'solution.html';
    } catch {
      notice.textContent = '提交未成功，请检查网络后重试。';
      button.disabled = false;
      button.textContent = '提交咨询';
    }
    return;
  }

  content.classList.add('is-leaving');
  window.setTimeout(() => {
    currentQuestion += 1;
    renderQuestion();
    content.classList.remove('is-leaving');
  }, 360);
});
