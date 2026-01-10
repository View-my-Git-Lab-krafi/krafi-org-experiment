var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$Link } from "../chunks/Link_D_gcf50t.mjs";
import { $ as $$MainLayout } from "../chunks/MainLayout_DeCIDJv1.mjs";
import { renderers } from "../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
const prerender = false;
const $$Resources = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Resources;
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Educational Programming Resources", "description": "A comprehensive collection of educational resources, books, videos, software tools, and websites for programming and development." }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<div class="container margin-inline-auto py-lg">
    <header class="center margin-block-xl">
      <h1 class="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        Educational Programming Resources
      </h1>
      <p class="text-lg text-tertiary max-width-3xl margin-inline-auto">
        A comprehensive collection of carefully curated resources to accelerate your programming journey.
        From foundational books to cutting-edge tools, find everything you need to excel in software development.
      </p>
    </header>

    <div class="grid gap-xl">
      <!-- Software Tools -->
      <section class="bg-surface radius-lg p-6 border border-border">
        <h2 class="text-2xl font-semibold margin-block-6 text-primary flex items-center">
          <svg class="w-6 h-6 margin-inline-end-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
          </svg>
          Software & Development Tools
        </h2>

        <div class="grid gap-6 md:grid-cols-2">
          <!-- IDEs & Editors -->
          <div class="p-4 bg-background radius-lg border border-border">
            <h3 class="font-semibold margin-block-3 text-primary">IDEs & Code Editors</h3>
            <ul class="text-sm text-tertiary stack gap-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://code.visualstudio.com/", "external": true, "text": "Visual Studio Code" }, { "default": ($$result3) => renderTemplate` - Free, powerful code editor` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.jetbrains.com/", "external": true, "text": "JetBrains Suite" }, { "default": ($$result3) => renderTemplate` - Professional IDEs` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.sublimetext.com/", "external": true, "text": "Sublime Text" }, { "default": ($$result3) => renderTemplate` - Fast and sophisticated` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://neovim.io/", "external": true, "text": "Neovim" }, { "default": ($$result3) => renderTemplate` - Hyperextensible Vim-based editor` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.gnu.org/software/emacs/", "external": true, "text": "GNU Emacs" }, { "default": ($$result3) => renderTemplate` - Extensible text editor` })}</li>
            </ul>
          </div>

          <!-- Version Control -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Version Control & Collaboration</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://git-scm.com/", "external": true, "text": "Git" }, { "default": ($$result3) => renderTemplate` - Distributed version control` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://github.com/", "external": true, "text": "GitHub" }, { "default": ($$result3) => renderTemplate` - Code hosting & collaboration` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://gitlab.com/", "external": true, "text": "GitLab" }, { "default": ($$result3) => renderTemplate` - DevOps lifecycle platform` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://bitbucket.org/", "external": true, "text": "Bitbucket" }, { "default": ($$result3) => renderTemplate` - Git code management` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://sourcetreeapp.com/", "external": true, "text": "SourceTree" }, { "default": ($$result3) => renderTemplate` - Git GUI client` })}</li>
            </ul>
          </div>

          <!-- Build Tools -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Build Tools & Frameworks</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://vitejs.dev/", "external": true, "text": "Vite" }, { "default": ($$result3) => renderTemplate` - Next generation frontend tooling` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://webpack.js.org/", "external": true, "text": "Webpack" }, { "default": ($$result3) => renderTemplate` - Module bundler` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://rollupjs.org/", "external": true, "text": "Rollup" }, { "default": ($$result3) => renderTemplate` - Module bundler` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://parceljs.org/", "external": true, "text": "Parcel" }, { "default": ($$result3) => renderTemplate` - Zero configuration build tool` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://esbuild.github.io/", "external": true, "text": "esbuild" }, { "default": ($$result3) => renderTemplate` - Extremely fast JavaScript bundler` })}</li>
            </ul>
          </div>

          <!-- Package Managers -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Package Managers</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.npmjs.com/", "external": true, "text": "npm" }, { "default": ($$result3) => renderTemplate` - Node package manager` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://yarnpkg.com/", "external": true, "text": "Yarn" }, { "default": ($$result3) => renderTemplate` - Fast, reliable, secure dependency manager` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://pnpm.io/", "external": true, "text": "pnpm" }, { "default": ($$result3) => renderTemplate` - Fast, disk efficient package manager` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://pip.pypa.io/", "external": true, "text": "pip" }, { "default": ($$result3) => renderTemplate` - Python package installer` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://crates.io/", "external": true, "text": "Cargo" }, { "default": ($$result3) => renderTemplate` - Rust package manager` })}</li>
            </ul>
          </div>

          <!-- Databases -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Databases & Storage</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.postgresql.org/", "external": true, "text": "PostgreSQL" }, { "default": ($$result3) => renderTemplate` - Advanced open source database` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.mongodb.com/", "external": true, "text": "MongoDB" }, { "default": ($$result3) => renderTemplate` - Document database` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.mysql.com/", "external": true, "text": "MySQL" }, { "default": ($$result3) => renderTemplate` - Popular relational database` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://redis.io/", "external": true, "text": "Redis" }, { "default": ($$result3) => renderTemplate` - In-memory data structure store` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://sqlite.org/", "external": true, "text": "SQLite" }, { "default": ($$result3) => renderTemplate` - Self-contained SQL database` })}</li>
            </ul>
          </div>

          <!-- Testing Tools -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Testing & Quality Assurance</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://jestjs.io/", "external": true, "text": "Jest" }, { "default": ($$result3) => renderTemplate` - JavaScript testing framework` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.cypress.io/", "external": true, "text": "Cypress" }, { "default": ($$result3) => renderTemplate` - End-to-end testing framework` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://playwright.dev/", "external": true, "text": "Playwright" }, { "default": ($$result3) => renderTemplate` - Reliable end-to-end testing` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://eslint.org/", "external": true, "text": "ESLint" }, { "default": ($$result3) => renderTemplate` - Pluggable JavaScript linter` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://prettier.io/", "external": true, "text": "Prettier" }, { "default": ($$result3) => renderTemplate` - Opinionated code formatter` })}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Books -->
      <section class="bg-surface rounded-lg p-6 border border-border">
        <h2 class="text-2xl font-semibold mb-6 text-primary flex items-center">
          <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
          </svg>
          Books & Reading Resources
        </h2>

        <div class="grid gap-6 grid--md-2 grid--lg-3">
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Free eBook Libraries</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.gutenberg.org/", "external": true, "text": "Project Gutenberg" }, { "default": ($$result3) => renderTemplate` - Free eBooks library` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://openlibrary.org/", "external": true, "text": "Open Library" }, { "default": ($$result3) => renderTemplate` - Free books online` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://manybooks.net/", "external": true, "text": "ManyBooks" }, { "default": ($$result3) => renderTemplate` - Free ebooks collection` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://z-lib.is/", "external": true, "text": "Z-Library" }, { "default": ($$result3) => renderTemplate` - Digital library` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://archive.org/", "external": true, "text": "Internet Archive" }, { "default": ($$result3) => renderTemplate` - Digital archive` })}</li>
            </ul>
          </div>

          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Programming Books</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://eloquentjavascript.net/", "external": true, "text": "Eloquent JavaScript" }, { "default": ($$result3) => renderTemplate` - Free modern JS book` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://greenteapress.com/wp/think-python-2e/", "external": true, "text": "Think Python" }, { "default": ($$result3) => renderTemplate` - Python programming` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://nostarch.com/automatestuff2", "external": true, "text": "Automate the Boring Stuff" }, { "default": ($$result3) => renderTemplate` - Python automation` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://bevacqua.github.io/promisejs/", "external": true, "text": "JavaScript Promises" }, { "default": ($$result3) => renderTemplate` - Promise patterns` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "http://exploringjs.com/", "external": true, "text": "Exploring JS" }, { "default": ($$result3) => renderTemplate` - JavaScript deep dives` })}</li>
            </ul>
          </div>

          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Computer Science</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://web.stanford.edu/~ouster/cgi-bin/cs140-winter20/book.php", "external": true, "text": "CS 140 Notes" }, { "default": ($$result3) => renderTemplate` - Stanford OS textbook` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.cs.cornell.edu/home/kleinber/book.pdf", "external": true, "text": "Algorithm Design" }, { "default": ($$result3) => renderTemplate` - Kleinberg & Tardos` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www2.seas.gwu.edu/~最大/算法设计/Algorithm%20Design.pdf", "external": true, "text": "Algorithm Design Manual" }, { "default": ($$result3) => renderTemplate` - Skiena` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.distributed-systems.net/index.php/books/", "external": true, "text": "Distributed Systems" }, { "default": ($$result3) => renderTemplate` - Tanenbaum & Steen` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "http://pages.cs.wisc.edu/~remzi/OSTEP/", "external": true, "text": "Operating Systems" }, { "default": ($$result3) => renderTemplate` - Three Easy Pieces` })}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Videos -->
      <section class="bg-surface rounded-lg p-6 border border-border">
        <h2 class="text-2xl font-semibold mb-6 text-primary flex items-center">
          <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
          </svg>
          Video Learning Resources
        </h2>

        <div class="grid gap-6 md:grid-cols-2">
          <!-- Programming Channels -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Programming & Development</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@freeCodeCamp", "external": true, "text": "freeCodeCamp" }, { "default": ($$result3) => renderTemplate` - Comprehensive coding tutorials` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@TraversyMedia", "external": true, "text": "Traversy Media" }, { "default": ($$result3) => renderTemplate` - Web development tutorials` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@ProgrammingwithMosh", "external": true, "text": "Programming with Mosh" }, { "default": ($$result3) => renderTemplate` - Clear programming concepts` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@WebDevSimplified", "external": true, "text": "Web Dev Simplified" }, { "default": ($$result3) => renderTemplate` - Modern web development` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@BenAwad97", "external": true, "text": "Ben Awad" }, { "default": ($$result3) => renderTemplate` - Full-stack development` })}</li>
            </ul>
          </div>

          <!-- Computer Science -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Computer Science & Theory</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@3Blue1Brown", "external": true, "text": "3Blue1Brown" }, { "default": ($$result3) => renderTemplate` - Mathematical concepts visualization` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@Nand2Tetris", "external": true, "text": "Nand2Tetris" }, { "default": ($$result3) => renderTemplate` - Build a computer from scratch` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@CS50", "external": true, "text": "Harvard CS50" }, { "default": ($$result3) => renderTemplate` - Introduction to computer science` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@CrashCourse", "external": true, "text": "CrashCourse Computer Science" }, { "default": ($$result3) => renderTemplate` - CS fundamentals` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@Computerphile", "external": true, "text": "Computerphile" }, { "default": ($$result3) => renderTemplate` - Computer science discussions` })}</li>
            </ul>
          </div>

          <!-- Productivity & Motivation -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Productivity & Motivation</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@SandeepSeminars", "external": true, "text": "Sandeep Maheshwari" }, { "default": ($$result3) => renderTemplate` - Life changing seminars` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/watch?v=dvc81UK4iq8", "external": true, "text": "Never Waste Your Time" }, { "default": ($$result3) => renderTemplate` - Time management` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/watch?v=Y07dnUKwqyw", "external": true, "text": "Speak English with Confidence" }, { "default": ($$result3) => renderTemplate` - Communication skills` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/watch?v=AV37vcRBPhs", "external": true, "text": "THE UNSTOPPABLE" }, { "default": ($$result3) => renderTemplate` - Motivation for success` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/watch?v=9vqtF68SkRM", "external": true, "text": "Basic Meditation Session" }, { "default": ($$result3) => renderTemplate` - Mental wellness` })}</li>
            </ul>
          </div>

          <!-- Specialized Content -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Specialized Topics</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@TechWithTim", "external": true, "text": "Tech With Tim" }, { "default": ($$result3) => renderTemplate` - Python tutorials` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@FlorinPop", "external": true, "text": "Florin Pop" }, { "default": ($$result3) => renderTemplate` - JavaScript projects` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@CleverProgrammer", "external": true, "text": "Clever Programmer" }, { "default": ($$result3) => renderTemplate` - React & JavaScript` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@KevinPowell", "external": true, "text": "Kevin Powell" }, { "default": ($$result3) => renderTemplate` - CSS tutorials` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.youtube.com/@TheNetNinja", "external": true, "text": "The Net Ninja" }, { "default": ($$result3) => renderTemplate` - Full-stack tutorials` })}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Websites & Platforms -->
      <section class="bg-surface rounded-lg p-6 border border-border">
        <h2 class="text-2xl font-semibold mb-6 text-primary flex items-center">
          <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path>
          </svg>
          Learning Websites & Platforms
        </h2>

        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <!-- Interactive Learning -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Interactive Learning</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.freecodecamp.org/", "external": true, "text": "freeCodeCamp" }, { "default": ($$result3) => renderTemplate` - Free interactive coding curriculum` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.codecademy.com/", "external": true, "text": "Codecademy" }, { "default": ($$result3) => renderTemplate` - Interactive programming courses` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.khanacademy.org/computing", "external": true, "text": "Khan Academy" }, { "default": ($$result3) => renderTemplate` - Free educational platform` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.theodinproject.com/", "external": true, "text": "The Odin Project" }, { "default": ($$result3) => renderTemplate` - Open source web curriculum` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://scrimba.com/", "external": true, "text": "Scrimba" }, { "default": ($$result3) => renderTemplate` - Interactive coding screencasts` })}</li>
            </ul>
          </div>

          <!-- Documentation & References -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Documentation & References</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://developer.mozilla.org/", "external": true, "text": "MDN Web Docs" }, { "default": ($$result3) => renderTemplate` - Web development documentation` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://docs.python.org/3/", "external": true, "text": "Python Documentation" }, { "default": ($$result3) => renderTemplate` - Official Python docs` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://nodejs.org/en/docs/", "external": true, "text": "Node.js Documentation" }, { "default": ($$result3) => renderTemplate` - Node.js official docs` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://react.dev/", "external": true, "text": "React Documentation" }, { "default": ($$result3) => renderTemplate` - React official docs` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://vuejs.org/guide/", "external": true, "text": "Vue.js Guide" }, { "default": ($$result3) => renderTemplate` - Vue.js official guide` })}</li>
            </ul>
          </div>

          <!-- Practice Platforms -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Practice & Problem Solving</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://leetcode.com/", "external": true, "text": "LeetCode" }, { "default": ($$result3) => renderTemplate` - Programming interview prep` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.hackerrank.com/", "external": true, "text": "HackerRank" }, { "default": ($$result3) => renderTemplate` - Coding challenges` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://codewars.com/", "external": true, "text": "Codewars" }, { "default": ($$result3) => renderTemplate` - Coding practice platform` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.topcoder.com/", "external": true, "text": "TopCoder" }, { "default": ($$result3) => renderTemplate` - Competitive programming` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://exercism.org/", "external": true, "text": "Exercism" }, { "default": ($$result3) => renderTemplate` - Code practice and mentoring` })}</li>
            </ul>
          </div>

          <!-- University Resources -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">University Resources</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://ocw.mit.edu/", "external": true, "text": "MIT OpenCourseWare" }, { "default": ($$result3) => renderTemplate` - Free university courses` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://cs50.harvard.edu/", "external": true, "text": "Harvard CS50" }, { "default": ($$result3) => renderTemplate` - Introduction to computer science` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://web.stanford.edu/", "external": true, "text": "Stanford Online" }, { "default": ($$result3) => renderTemplate` - Stanford online courses` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.coursera.org/browse/computer-science", "external": true, "text": "Coursera CS" }, { "default": ($$result3) => renderTemplate` - University CS courses` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.edx.org/learn/computer-science", "external": true, "text": "edX Computer Science" }, { "default": ($$result3) => renderTemplate` - University CS courses` })}</li>
            </ul>
          </div>

          <!-- Communities & Q&A -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Communities & Q&A</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://stackoverflow.com/", "external": true, "text": "Stack Overflow" }, { "default": ($$result3) => renderTemplate` - Programming Q&A community` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.reddit.com/r/programming/", "external": true, "text": "r/programming" }, { "default": ($$result3) => renderTemplate` - Programming discussions` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.reddit.com/r/learnprogramming/", "external": true, "text": "r/learnprogramming" }, { "default": ($$result3) => renderTemplate` - Learning programming` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://dev.to/", "external": true, "text": "DEV Community" }, { "default": ($$result3) => renderTemplate` - Developer community platform` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://hashnode.com/", "external": true, "text": "Hashnode" }, { "default": ($$result3) => renderTemplate` - Developer blogging platform` })}</li>
            </ul>
          </div>

          <!-- Tools & Utilities -->
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Development Utilities</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://codepen.io/", "external": true, "text": "CodePen" }, { "default": ($$result3) => renderTemplate` - Online code editor` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://codesandbox.io/", "external": true, "text": "CodeSandbox" }, { "default": ($$result3) => renderTemplate` - Online IDE` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://replit.com/", "external": true, "text": "Replit" }, { "default": ($$result3) => renderTemplate` - Collaborative coding platform` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://jsfiddle.net/", "external": true, "text": "JSFiddle" }, { "default": ($$result3) => renderTemplate` - Online code snippets` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://stackblitz.com/", "external": true, "text": "StackBlitz" }, { "default": ($$result3) => renderTemplate` - Online IDE for web` })}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Open Source Organizations -->
      <section class="bg-surface rounded-lg p-6 border border-border">
        <h2 class="text-2xl font-semibold mb-6 text-primary flex items-center">
          <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
          Open Source Organizations & Foundations
        </h2>

        <div class="grid gap-6 md:grid-cols-2">
          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Major Foundations</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.gnu.org/", "external": true, "text": "GNU Project" }, { "default": ($$result3) => renderTemplate` - Free Software Foundation` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.fsf.org/", "external": true, "text": "Free Software Foundation" }, { "default": ($$result3) => renderTemplate` - Software freedom advocacy` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.apache.org/", "external": true, "text": "Apache Software Foundation" }, { "default": ($$result3) => renderTemplate` - Open source projects` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.python.org/psf/", "external": true, "text": "Python Software Foundation" }, { "default": ($$result3) => renderTemplate` - Python language support` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.rust-lang.org/governance", "external": true, "text": "Rust Foundation" }, { "default": ($$result3) => renderTemplate` - Rust language ecosystem` })}</li>
            </ul>
          </div>

          <div class="p-4 bg-background rounded-lg border border-border">
            <h3 class="font-semibold mb-3 text-primary">Creative & Research</h3>
            <ul class="text-sm text-tertiary space-y-2">
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://processingfoundation.org/", "external": true, "text": "Processing Foundation" }, { "default": ($$result3) => renderTemplate` - Creative programming platform` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://openai.com/", "external": true, "text": "OpenAI" }, { "default": ($$result3) => renderTemplate` - AI research and deployment` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.mozilla.org/", "external": true, "text": "Mozilla Foundation" }, { "default": ($$result3) => renderTemplate` - Internet health & privacy` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.w3.org/", "external": true, "text": "W3C" }, { "default": ($$result3) => renderTemplate` - Web standards organization` })}</li>
              <li>• ${renderComponent($$result2, "Link", $$Link, { "href": "https://www.linuxfoundation.org/", "external": true, "text": "Linux Foundation" }, { "default": ($$result3) => renderTemplate` - Linux ecosystem support` })}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Call to Action -->
      <div class="center margin-block-xl">
        <p class="text-tertiary margin-block-4">
          Found a valuable resource that's missing from our collection?
        </p>
        <div class="flex flex--col flex--sm-row gap-4 justify-center">
          ${renderComponent($$result2, "Link", $$Link, { "href": "/contact", "class": "flex--inline items-center px-6 py-3 bg-primary text-inverse radius-lg hover-bg-primary/90 transition-colors", "text": "Suggest a Resource" })}
          <a href="https://gitlab.com/krafi/krafi-org" target="_blank" class="flex--inline items-center px-6 py-3 bg-surface text-primary radius-lg hover-bg-surface/80 border border-border transition-colors">Contribute on GitLab</a>
        </div>
      </div>
    </div>
  </div>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/resources.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/resources.astro";
const $$url = "/resources";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$Resources,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
