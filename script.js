/* ==========================================================
   프로필 데이터 — 이 객체만 수정하면 사이트 내용이 바뀝니다.
   ========================================================== */
const profile = {
  name: '홍길동',
  role: '프론트엔드 개발자',
  tagline: '사용자가 쓰기 편한 웹 화면을 만드는 것을 좋아합니다. 깔끔한 코드와 세심한 UI로 가치를 전달하는 개발자가 되고 싶습니다.',
  about: [
    '안녕하세요. 웹 화면의 디테일을 고민하며 사용자 경험을 만드는 프론트엔드 개발자 홍길동입니다.',
    '새로운 기술을 배우는 것을 즐기고, 작은 프로젝트를 직접 만들어보며 실력을 쌓고 있습니다.',
    '함께 성장할 수 있는 팀과 재미있는 프로젝트를 찾고 있습니다.',
  ],
  skills: [
    { name: 'HTML', icon: '🧱' },
    { name: 'CSS', icon: '🎨' },
    { name: 'JavaScript', icon: '⚡' },
    { name: 'Tailwind CSS', icon: '🌊' },
    { name: 'React', icon: '⚛️' },
    { name: 'Git', icon: '🌿' },
    { name: 'Figma', icon: '🖌️' },
    { name: 'REST API', icon: '🔗' },
  ],
  projects: [
    {
      title: '개인 블로그 플랫폼',
      description: '마크다운 글 작성과 태그 필터링을 지원하는 개인 블로그입니다.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/your-id/blog',
    },
    {
      title: '할 일 관리 앱',
      description: '드래그 앤 드롭으로 할 일을 정렬하고 로컬 스토리지에 저장하는 앱입니다.',
      tags: ['JavaScript', 'LocalStorage'],
      link: 'https://github.com/your-id/todo-app',
    },
    {
      title: '날씨 대시보드',
      description: '공개 API로 도시별 날씨를 조회하고 시각적으로 보여주는 대시보드입니다.',
      tags: ['React', 'REST API'],
      link: 'https://github.com/your-id/weather-dashboard',
    },
  ],
  contact: {
    email: 'hong@example.com',
    github: 'https://github.com/your-id',
  },
};

/* ==========================================================
   유틸
   ========================================================== */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ==========================================================
   렌더링
   ========================================================== */
function renderProfile() {
  const initial = profile.name.charAt(0);
  document.title = `${profile.name} | ${profile.role}`;
  document.getElementById('hero-name').textContent = profile.name;
  document.getElementById('hero-role').textContent = profile.role;
  document.getElementById('hero-tagline').textContent = profile.tagline;
  document.getElementById('avatar-initial').textContent = initial;
  document.getElementById('footer-name').textContent = profile.name;
  document.getElementById('year').textContent = new Date().getFullYear();

  const aboutEl = document.getElementById('about-text');
  profile.about.forEach((paragraph) => aboutEl.appendChild(el('p', '', paragraph)));
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  profile.skills.forEach((skill) => {
    const card = el(
      'div',
      'card flex flex-col items-center justify-center gap-2 text-center'
    );
    card.appendChild(el('span', 'text-3xl', skill.icon));
    card.appendChild(el('span', 'font-semibold text-slate-800 dark:text-slate-100', skill.name));
    grid.appendChild(card);
  });
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  profile.projects.forEach((project) => {
    const wrapper = el('div', 'reveal');
    const card = el('article', 'card flex flex-col');

    card.appendChild(el('h3', 'text-xl font-bold text-slate-900 dark:text-white', project.title));
    card.appendChild(el('p', 'mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400', project.description));

    const tags = el('div', 'mt-5 flex flex-wrap gap-2');
    project.tags.forEach((tag) => {
      tags.appendChild(
        el(
          'span',
          'rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 dark:bg-blue-950 dark:text-blue-300',
          tag
        )
      );
    });
    card.appendChild(tags);

    const link = el('a', 'mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-300', '자세히 보기 →');
    link.href = project.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    card.appendChild(link);

    wrapper.appendChild(card);
    grid.appendChild(wrapper);
  });
}

function renderContact() {
  const container = document.getElementById('contact-links');

  const mail = el('a', 'btn-primary', `✉️ ${profile.contact.email}`);
  mail.href = `mailto:${profile.contact.email}`;

  const gh = el('a', 'btn-secondary', 'GitHub');
  gh.href = profile.contact.github;
  gh.target = '_blank';
  gh.rel = 'noopener noreferrer';

  container.append(mail, gh);
}

/* ==========================================================
   인터랙션
   ========================================================== */

// 다크모드 토글 (저장값 없으면 시스템 설정을 따름)
function setupThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) {
      /* 저장 실패 시 무시 — 토글 자체는 동작 */
    }
  });
}

// 모바일 메뉴
function setupMobileMenu() {
  const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', '메뉴 열기');
    });
  });
}

// 스크롤 reveal
function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item) => observer.observe(item));
}

// 현재 섹션에 맞춰 네비게이션 활성 표시
function setupActiveNav() {
  const links = document.querySelectorAll('#nav-links .nav-link');
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((section) => observer.observe(section));
}

// 스크롤 시 헤더 배경 변화
function setupHeaderScroll() {
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================
   시작
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderProfile();
  renderSkills();
  renderProjects();
  renderContact();

  setupThemeToggle();
  setupMobileMenu();
  setupReveal();
  setupActiveNav();
  setupHeaderScroll();
});
