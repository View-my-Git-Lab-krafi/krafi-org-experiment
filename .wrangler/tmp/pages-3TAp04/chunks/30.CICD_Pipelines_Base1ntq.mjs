var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate, al as unescapeHTML } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$BlogPostLayout } from "./BlogPostLayout_DOsN5Gsf.mjs";
const html = () => `<h1 id="cicd-pipelines-automating-software-delivery">CI/CD Pipelines: Automating Software Delivery</h1>
<p>Continuous Integration and Continuous Deployment (CI/CD) pipelines are essential for modern software development, enabling automated testing, building, and deployment of applications.</p>
<h2 id="understanding-cicd">Understanding CI/CD</h2>
<h3 id="continuous-integration-ci">Continuous Integration (CI)</h3>
<ul>
<li><strong>Automated Testing</strong>: Run tests on every code change</li>
<li><strong>Build Automation</strong>: Compile and package applications automatically</li>
<li><strong>Quality Checks</strong>: Linting, security scanning, and code quality metrics</li>
<li><strong>Fast Feedback</strong>: Immediate feedback on code changes</li>
</ul>
<h3 id="continuous-deployment-cd">Continuous Deployment (CD)</h3>
<ul>
<li><strong>Automated Deployment</strong>: Deploy to staging and production environments</li>
<li><strong>Environment Promotion</strong>: Promote through development, staging, and production</li>
<li><strong>Rollback Capability</strong>: Quick rollback on issues</li>
<li><strong>Infrastructure as Code</strong>: Manage infrastructure through code</li>
</ul>
<h2 id="github-actions">GitHub Actions</h2>
<h3 id="basic-workflow">Basic Workflow</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># .github/workflows/ci.yml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">CI Pipeline</span></span>
<span class="line"></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  push</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    branches</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [ </span><span style="color:#032F62;--shiki-dark:#9ECBFF">main</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">develop</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> ]</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  pull_request</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    branches</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [ </span><span style="color:#032F62;--shiki-dark:#9ECBFF">main</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> ]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">jobs</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  test</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    runs-on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ubuntu-latest</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    strategy</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      matrix</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        node-version</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="color:#005CC5;--shiki-dark:#79B8FF">16</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">18</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">20</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    steps</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Checkout code</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">actions/checkout@v4</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Setup Node.js \${{ matrix.node-version }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">actions/setup-node@v4</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      with</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        node-version</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ matrix.node-version }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        cache</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'npm'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Install dependencies</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm ci</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Run linting</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm run lint</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Run unit tests</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm test</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Generate coverage report</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm run coverage</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Upload coverage to Codecov</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">codecov/codecov-action@v3</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      with</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        file</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">./coverage/lcov.info</span></span></code></pre>
<h3 id="build-and-deploy-workflow">Build and Deploy Workflow</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># .github/workflows/build-and-deploy.yml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Build and Deploy</span></span>
<span class="line"></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  push</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    branches</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [ </span><span style="color:#032F62;--shiki-dark:#9ECBFF">main</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> ]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">env</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  NODE_VERSION</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'18'</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  REGISTRY</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ghcr.io</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  IMAGE_NAME</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ github.repository }}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">jobs</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  build</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    runs-on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ubuntu-latest</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    steps</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Checkout code</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">actions/checkout@v4</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Setup Node.js</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">actions/setup-node@v4</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      with</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        node-version</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ env.NODE_VERSION }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        cache</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'npm'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Install dependencies</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm ci</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Run tests</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm test -- --coverage --watchAll=false</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Build application</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm run build</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Login to Container Registry</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker/login-action@v3</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      with</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        registry</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ env.REGISTRY }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        username</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ github.actor }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        password</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ secrets.GITHUB_TOKEN }}</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Extract metadata</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      id</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">meta</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker/metadata-action@v5</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      with</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        images</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ env.REGISTRY }}/\${{ env.IMAGE_NAME }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        tags</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#D73A49;--shiki-dark:#F97583">|</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">          type=ref,event=branch</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">          type=ref,event=pr</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">          type=sha,prefix={{branch}}-</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">          </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Build and push Docker image</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker/build-push-action@v5</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      with</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        context</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">.</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        push</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">true</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        tags</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ steps.meta.outputs.tags }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        labels</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ steps.meta.outputs.labels }}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  deploy</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    needs</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">build</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    runs-on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ubuntu-latest</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    if</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">github.ref == 'refs/heads/main'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    steps</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Deploy to staging</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">appleboy/ssh-action@v1.0.0</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      with</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        host</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ secrets.STAGING_HOST }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        username</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ secrets.STAGING_USER }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        key</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ secrets.STAGING_SSH_KEY }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#D73A49;--shiki-dark:#F97583">|</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">          docker pull \${{ env.REGISTRY }}/\${{ env.IMAGE_NAME }}:\${{ github.sha }}</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">          docker stop myapp || true</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">          docker rm myapp || true</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">          docker run -d --name myapp \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">            -p 3000:3000 \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">            \${{ env.REGISTRY }}/\${{ env.IMAGE_NAME }}:\${{ github.sha }}</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">            </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  smoke-tests</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    needs</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">deploy</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    runs-on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ubuntu-latest</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    steps</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Run smoke tests</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#D73A49;--shiki-dark:#F97583">|</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        npm install -g cypress</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        cypress run --spec "cypress/integration/smoke.spec.js"</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      env</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        CYPRESS_BASE_URL</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ secrets.STAGING_URL }}</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  production-deploy</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    needs</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="color:#032F62;--shiki-dark:#9ECBFF">deploy</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">smoke-tests</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    runs-on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ubuntu-latest</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    if</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">success()</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    steps</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Deploy to production</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#D73A49;--shiki-dark:#F97583">|</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        echo "Deploying to production..."</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        # Production deployment logic</span></span></code></pre>
<h3 id="matrix-builds">Matrix Builds</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># .github/workflows/matrix.yml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Matrix Build</span></span>
<span class="line"></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="color:#032F62;--shiki-dark:#9ECBFF">push</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">jobs</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  test</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    runs-on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ubuntu-latest</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    strategy</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      fail-fast</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">false</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      matrix</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        node-version</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="color:#005CC5;--shiki-dark:#79B8FF">16</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">18</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">20</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        os</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="color:#032F62;--shiki-dark:#9ECBFF">ubuntu-latest</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">windows-latest</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">macos-latest</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    steps</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">actions/checkout@v4</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Setup Node.js \${{ matrix.node-version }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      uses</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">actions/setup-node@v4</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      with</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        node-version</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">\${{ matrix.node-version }}</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        cache</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'npm'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Install dependencies</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm ci</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Run tests</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      run</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm test</span></span></code></pre>
<h2 id="gitlab-ci">GitLab CI</h2>
<h3 id="basic-gitlab-ciyml">Basic .gitlab-ci.yml</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># .gitlab-ci.yml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">stages</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">install</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">test</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">build</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">deploy</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">variables</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  NODE_VERSION</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"18"</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  DOCKER_REGISTRY</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"registry.gitlab.com"</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  IMAGE_NAME</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"$DOCKER_REGISTRY/$CI_PROJECT_PATH"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">cache</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  paths</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">node_modules/</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">install</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">install</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">node:$NODE_VERSION</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm ci</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  artifacts</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    paths</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">node_modules/</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    expire_in</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">1 hour</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">lint</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">test</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">node:$NODE_VERSION</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm run lint</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  artifacts</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    paths</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">coverage/</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    reports</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      junit</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">coverage/junit.xml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      coverage_report</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        coverage_format</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">cobertura</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        path</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">coverage/cobertura-coverage.xml</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">unit-tests</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">test</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">node:$NODE_VERSION</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm test -- --coverage --watchAll=false</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  coverage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'/All files[^|]*\\|[^|]*\\s+([\\d\\.]+)/'</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  artifacts</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    paths</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">coverage/</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    expire_in</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">1 week</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  coverage_report</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    coverage_format</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">cobertura</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    path</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">coverage/cobertura-coverage.xml</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">build</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">build</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker:latest</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  services</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker:dind</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker build -t $IMAGE_NAME:$CI_COMMIT_SHA .</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker tag $IMAGE_NAME:$CI_COMMIT_SHA $IMAGE_NAME:latest</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker push $IMAGE_NAME:$CI_COMMIT_SHA</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker push $IMAGE_NAME:latest</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  only</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">main</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">deploy-staging</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">deploy</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">alpine:latest</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">apk add --no-cache openssh-client</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">echo "$STAGING_SSH_KEY" > /tmp/id_rsa</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">chmod 600 /tmp/id_rsa</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ssh -i /tmp/id_rsa -o StrictHostKeyChecking=no $STAGING_USER@$STAGING_HOST "cd /app &#x26;&#x26; docker pull $IMAGE_NAME:$CI_COMMIT_SHA"</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ssh -i /tmp/id_rsa -o StrictHostKeyChecking=no $STAGING_USER@$STAGING_HOST "docker stop myapp || true"</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ssh -i /tmp/id_rsa -o StrictHostKeyChecking=no $STAGING_USER@$STAGING_HOST "docker rm myapp || true"</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">ssh -i /tmp/id_rsa -o StrictHostKeyChecking=no $STAGING_USER@$STAGING_HOST "docker run -d --name myapp -p 3000:3000 $IMAGE_NAME:$CI_COMMIT_SHA"</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  environment</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">staging</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    url</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">https://staging.example.com</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  only</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">main</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">deploy-production</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">deploy</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">alpine:latest</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">echo "Deploying to production..."</span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">    # Production deployment logic</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  environment</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">production</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    url</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">https://example.com</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  when</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">manual</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  only</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">main</span></span></code></pre>
<h2 id="jenkins-pipeline">Jenkins Pipeline</h2>
<h3 id="jenkinsfile">Jenkinsfile</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="groovy"><code><span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">pipeline {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    agent any</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    environment {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        NODE_VERSION</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> '18'</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        DOCKER_REGISTRY</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> 'docker.io'</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        IMAGE_NAME</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> 'myorg/myapp'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    options {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        buildDiscarder(logRotator(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">numToKeepStr</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'10'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">))</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        timeout(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">time</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">60</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">unit</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'MINUTES'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    stages {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        stage(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Checkout'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            steps {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                checkout scm</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        stage(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Install Dependencies'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            steps {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                script {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    docker</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">image(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"node:\${NODE_VERSION}"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">inside {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                        sh </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'npm ci'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        stage(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Lint'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            steps {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                script {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    docker</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">image(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"node:\${NODE_VERSION}"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">inside {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                        sh </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'npm run lint'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        stage(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Test'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            steps {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                script {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    docker</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">image(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"node:\${NODE_VERSION}"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">inside {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                        sh </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'npm test -- --coverage'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            post {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                always {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    publishHTML([</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">                        allowMissing</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">false</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">                        alwaysLinkToLastBuild</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">true</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">                        keepAll</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">true</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">                        reportDir</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'coverage/lcov-report'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">                        reportFiles</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'index.html'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">                        reportName</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Coverage Report'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    ])</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        stage(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Build'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            steps {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                script {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">                    def</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> image </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> docker</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">build(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"\${IMAGE_NAME}:\${env.BUILD_ID}"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    docker</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">withRegistry(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">''</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'docker-hub-credentials'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                        image</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">push()</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                        image</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">push(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'latest'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        stage(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Deploy to Staging'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            when {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                branch </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'main'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            steps {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                script {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    sshagent([</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'staging-ssh-key'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                        sh </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'''</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                            ssh -o StrictHostKeyChecking=no staging-user@staging-host \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                            "docker pull \${IMAGE_NAME}:\${BUILD_ID} &#x26;&#x26; \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                             docker stop myapp || true &#x26;&#x26; \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                             docker rm myapp || true &#x26;&#x26; \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                             docker run -d --name myapp -p 3000:3000 \${IMAGE_NAME}:\${BUILD_ID}"</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                        '''</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        stage(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Smoke Tests'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            when {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                branch </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'main'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            steps {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                script {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    docker</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">image(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'cypress/included:latest'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span><span style="color:#D73A49;--shiki-dark:#F97583">.</span><span style="color:#24292E;--shiki-dark:#E1E4E8">inside {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                        sh </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'cypress run --spec "cypress/integration/smoke.spec.js"'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        stage(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Deploy to Production'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            when {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                branch </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'main'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            steps {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                timeout(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">time</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">5</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">unit</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'MINUTES'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    input </span><span style="color:#005CC5;--shiki-dark:#79B8FF">message</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Deploy to production?'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">ok</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Deploy'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                script {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    sshagent([</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'production-ssh-key'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]) {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                        sh </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'''</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                            ssh -o StrictHostKeyChecking=no production-user@production-host \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                            "docker pull \${IMAGE_NAME}:\${BUILD_ID} &#x26;&#x26; \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                             docker stop myapp || true &#x26;&#x26; \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                             docker rm myapp || true &#x26;&#x26; \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                             docker run -d --name myapp -p 3000:3000 \${IMAGE_NAME}:\${BUILD_ID}"</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">                        '''</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">                }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    post {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        always {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            cleanWs()</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        success {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            echo </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Pipeline completed successfully!'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        failure {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            emailext (</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">                subject</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"Build Failed: \${env.JOB_NAME} - \${env.BUILD_NUMBER}"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">                body</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"Build failed. Check the console output at \${env.BUILD_URL}"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">                to</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"\${env.CHANGE_AUTHOR_EMAIL}"</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            )</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">}</span></span></code></pre>
<h2 id="advanced-cicd-patterns">Advanced CI/CD Patterns</h2>
<h3 id="testing-strategies">Testing Strategies</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Multi-stage testing</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">unit-tests</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">test</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm test</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">integration-tests</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">test</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm run test:integration</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  services</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">postgres:13</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">redis:6</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">e2e-tests</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">test</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm run test:e2e</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">cypress/browsers:node-18.12.0-chrome-107</span></span></code></pre>
<h3 id="security-scanning">Security Scanning</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Security scanning in pipeline</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">security-scan</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">security</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">    # Dependency vulnerability scan</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm audit --audit-level moderate</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">    # SAST (Static Application Security Testing)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">semgrep --config=auto --json -o semgrep-report.json src/</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">    # Container vulnerability scan</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">docker run --rm -v $PWD:/app clair-scanner</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  artifacts</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    paths</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">semgrep-report.json</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    expire_in</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">1 week</span></span></code></pre>
<h3 id="performance-testing">Performance Testing</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Performance testing</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">performance-tests</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">performance</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm install -g artillery</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">artillery run --output performance-report.json performance/test-config.yml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  artifacts</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    paths</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">performance-report.json</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    expire_in</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">1 week</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  only</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">main</span></span></code></pre>
<h3 id="database-migrations">Database Migrations</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Database migration job</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">migration</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">deploy</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">npm run db:migrate</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  environment</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">database</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  when</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">manual</span></span></code></pre>
<h3 id="notification-integration">Notification Integration</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Slack notifications</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">notify-slack</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">notify</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#D73A49;--shiki-dark:#F97583">|</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">      if [ "$CI_JOB_STATUS" = "success" ]; then</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        curl -X POST -H 'Content-type: application/json' \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        --data '{"text":"✅ Build $CI_JOB_NAME completed successfully!"}' \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        $SLACK_WEBHOOK_URL</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">      else</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        curl -X POST -H 'Content-type: application/json' \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        --data '{"text":"❌ Build $CI_JOB_NAME failed! Check logs: $CI_JOB_URL"}' \\</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        $SLACK_WEBHOOK_URL</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">      fi</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  when</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">always</span></span></code></pre>
<h2 id="best-practices">Best Practices</h2>
<h3 id="pipeline-structure">Pipeline Structure</h3>
<ol>
<li><strong>Fast Feedback</strong>: Run unit tests and linting first</li>
<li><strong>Parallel Execution</strong>: Run independent jobs in parallel</li>
<li><strong>Caching</strong>: Cache dependencies to speed up builds</li>
<li><strong>Artifacts</strong>: Preserve build artifacts and test reports</li>
</ol>
<h3 id="security">Security</h3>
<ul>
<li><strong>Secrets Management</strong>: Use secure secret storage</li>
<li><strong>Access Control</strong>: Limit deployment permissions</li>
<li><strong>Image Scanning</strong>: Scan Docker images for vulnerabilities</li>
<li><strong>Dependency Scanning</strong>: Monitor for vulnerable dependencies</li>
</ul>
<h3 id="monitoring">Monitoring</h3>
<ul>
<li><strong>Pipeline Metrics</strong>: Track build times and success rates</li>
<li><strong>Deployment Metrics</strong>: Monitor deployment frequency and lead time</li>
<li><strong>Error Tracking</strong>: Integrate with error monitoring tools</li>
</ul>
<h3 id="rollback-strategies">Rollback Strategies</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Blue-green deployment</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">blue-green-deploy</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">deploy</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">./scripts/blue-green-deploy.sh</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  environment</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">production</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    on_stop</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">rollback-production</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">rollback-production</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  stage</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">rollback</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  script</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">./scripts/rollback.sh</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  environment</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">production</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    action</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">stop</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  when</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">manual</span></span></code></pre>
<p>CI/CD pipelines are essential for modern software development. Start with basic automation and gradually add more sophisticated features like testing, security scanning, and deployment strategies.</p>`;
const frontmatter = { "author": "Rafi", "category": "DevOps", "date": "2024-09-15", "description": "Master continuous integration and continuous deployment with GitHub Actions, GitLab CI, Jenkins, and automated testing strategies.", "priority": 10, "draft": false, "image": { "alt": "Blog post hero image", "src": "/images/blog/devops/30.CICD_Pipelines/30.CICD_Pipelines.webp" }, "layout": "../../../layouts/BlogPostLayout.astro", "tags": ["CI/CD", "GitHub Actions", "Automation", "DevOps"], "title": "CI/CD Pipelines: Automating Software Delivery" };
const file = "/home/krafi/web/krafi-site/src/pages/blog/devops/30.CICD_Pipelines.md";
const url = "/blog/devops/30.CICD_Pipelines";
function rawContent() {
  return "   \n            \n                \n                  \n                                                                                                                                               \n            \n            \n      \n                               \n                                                                       \n                                             \n     \n           \n                    \n                \n            \n                                                      \n   \n\n# CI/CD Pipelines: Automating Software Delivery\n\nContinuous Integration and Continuous Deployment (CI/CD) pipelines are essential for modern software development, enabling automated testing, building, and deployment of applications.\n\n## Understanding CI/CD\n\n### Continuous Integration (CI)\n- **Automated Testing**: Run tests on every code change\n- **Build Automation**: Compile and package applications automatically\n- **Quality Checks**: Linting, security scanning, and code quality metrics\n- **Fast Feedback**: Immediate feedback on code changes\n\n### Continuous Deployment (CD)\n- **Automated Deployment**: Deploy to staging and production environments\n- **Environment Promotion**: Promote through development, staging, and production\n- **Rollback Capability**: Quick rollback on issues\n- **Infrastructure as Code**: Manage infrastructure through code\n\n## GitHub Actions\n\n### Basic Workflow\n```yaml\n# .github/workflows/ci.yml\nname: CI Pipeline\n\non:\n  push:\n    branches: [ main, develop ]\n  pull_request:\n    branches: [ main ]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    \n    strategy:\n      matrix:\n        node-version: [16, 18, 20]\n    \n    steps:\n    - name: Checkout code\n      uses: actions/checkout@v4\n      \n    - name: Setup Node.js ${{ matrix.node-version }}\n      uses: actions/setup-node@v4\n      with:\n        node-version: ${{ matrix.node-version }}\n        cache: 'npm'\n        \n    - name: Install dependencies\n      run: npm ci\n      \n    - name: Run linting\n      run: npm run lint\n      \n    - name: Run unit tests\n      run: npm test\n      \n    - name: Generate coverage report\n      run: npm run coverage\n      \n    - name: Upload coverage to Codecov\n      uses: codecov/codecov-action@v3\n      with:\n        file: ./coverage/lcov.info\n```\n\n### Build and Deploy Workflow\n```yaml\n# .github/workflows/build-and-deploy.yml\nname: Build and Deploy\n\non:\n  push:\n    branches: [ main ]\n\nenv:\n  NODE_VERSION: '18'\n  REGISTRY: ghcr.io\n  IMAGE_NAME: ${{ github.repository }}\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    \n    steps:\n    - name: Checkout code\n      uses: actions/checkout@v4\n      \n    - name: Setup Node.js\n      uses: actions/setup-node@v4\n      with:\n        node-version: ${{ env.NODE_VERSION }}\n        cache: 'npm'\n        \n    - name: Install dependencies\n      run: npm ci\n      \n    - name: Run tests\n      run: npm test -- --coverage --watchAll=false\n      \n    - name: Build application\n      run: npm run build\n      \n    - name: Login to Container Registry\n      uses: docker/login-action@v3\n      with:\n        registry: ${{ env.REGISTRY }}\n        username: ${{ github.actor }}\n        password: ${{ secrets.GITHUB_TOKEN }}\n        \n    - name: Extract metadata\n      id: meta\n      uses: docker/metadata-action@v5\n      with:\n        images: ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}\n        tags: |\n          type=ref,event=branch\n          type=ref,event=pr\n          type=sha,prefix={{branch}}-\n          \n    - name: Build and push Docker image\n      uses: docker/build-push-action@v5\n      with:\n        context: .\n        push: true\n        tags: ${{ steps.meta.outputs.tags }}\n        labels: ${{ steps.meta.outputs.labels }}\n\n  deploy:\n    needs: build\n    runs-on: ubuntu-latest\n    if: github.ref == 'refs/heads/main'\n    \n    steps:\n    - name: Deploy to staging\n      uses: appleboy/ssh-action@v1.0.0\n      with:\n        host: ${{ secrets.STAGING_HOST }}\n        username: ${{ secrets.STAGING_USER }}\n        key: ${{ secrets.STAGING_SSH_KEY }}\n        script: |\n          docker pull ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:${{ github.sha }}\n          docker stop myapp || true\n          docker rm myapp || true\n          docker run -d --name myapp \\\n            -p 3000:3000 \\\n            ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:${{ github.sha }}\n            \n  smoke-tests:\n    needs: deploy\n    runs-on: ubuntu-latest\n    steps:\n    - name: Run smoke tests\n      run: |\n        npm install -g cypress\n        cypress run --spec \"cypress/integration/smoke.spec.js\"\n      env:\n        CYPRESS_BASE_URL: ${{ secrets.STAGING_URL }}\n        \n  production-deploy:\n    needs: [deploy, smoke-tests]\n    runs-on: ubuntu-latest\n    if: success()\n    \n    steps:\n    - name: Deploy to production\n      run: |\n        echo \"Deploying to production...\"\n        # Production deployment logic\n```\n\n### Matrix Builds\n```yaml\n# .github/workflows/matrix.yml\nname: Matrix Build\n\non: [push]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    \n    strategy:\n      fail-fast: false\n      matrix:\n        node-version: [16, 18, 20]\n        os: [ubuntu-latest, windows-latest, macos-latest]\n        \n    steps:\n    - uses: actions/checkout@v4\n    \n    - name: Setup Node.js ${{ matrix.node-version }}\n      uses: actions/setup-node@v4\n      with:\n        node-version: ${{ matrix.node-version }}\n        cache: 'npm'\n        \n    - name: Install dependencies\n      run: npm ci\n      \n    - name: Run tests\n      run: npm test\n```\n\n## GitLab CI\n\n### Basic .gitlab-ci.yml\n```yaml\n# .gitlab-ci.yml\nstages:\n  - install\n  - test\n  - build\n  - deploy\n\nvariables:\n  NODE_VERSION: \"18\"\n  DOCKER_REGISTRY: \"registry.gitlab.com\"\n  IMAGE_NAME: \"$DOCKER_REGISTRY/$CI_PROJECT_PATH\"\n\ncache:\n  paths:\n    - node_modules/\n\ninstall:\n  stage: install\n  image: node:$NODE_VERSION\n  script:\n    - npm ci\n  artifacts:\n    paths:\n      - node_modules/\n    expire_in: 1 hour\n\nlint:\n  stage: test\n  image: node:$NODE_VERSION\n  script:\n    - npm run lint\n  artifacts:\n    paths:\n      - coverage/\n    reports:\n      junit: coverage/junit.xml\n      coverage_report:\n        coverage_format: cobertura\n        path: coverage/cobertura-coverage.xml\n\nunit-tests:\n  stage: test\n  image: node:$NODE_VERSION\n  script:\n    - npm test -- --coverage --watchAll=false\n  coverage: '/All files[^|]*\\|[^|]*\\s+([\\d\\.]+)/'\n  artifacts:\n    paths:\n      - coverage/\n    expire_in: 1 week\n  coverage_report:\n    coverage_format: cobertura\n    path: coverage/cobertura-coverage.xml\n\nbuild:\n  stage: build\n  image: docker:latest\n  services:\n    - docker:dind\n  script:\n    - docker build -t $IMAGE_NAME:$CI_COMMIT_SHA .\n    - docker tag $IMAGE_NAME:$CI_COMMIT_SHA $IMAGE_NAME:latest\n    - docker push $IMAGE_NAME:$CI_COMMIT_SHA\n    - docker push $IMAGE_NAME:latest\n  only:\n    - main\n\ndeploy-staging:\n  stage: deploy\n  image: alpine:latest\n  script:\n    - apk add --no-cache openssh-client\n    - echo \"$STAGING_SSH_KEY\" > /tmp/id_rsa\n    - chmod 600 /tmp/id_rsa\n    - ssh -i /tmp/id_rsa -o StrictHostKeyChecking=no $STAGING_USER@$STAGING_HOST \"cd /app && docker pull $IMAGE_NAME:$CI_COMMIT_SHA\"\n    - ssh -i /tmp/id_rsa -o StrictHostKeyChecking=no $STAGING_USER@$STAGING_HOST \"docker stop myapp || true\"\n    - ssh -i /tmp/id_rsa -o StrictHostKeyChecking=no $STAGING_USER@$STAGING_HOST \"docker rm myapp || true\"\n    - ssh -i /tmp/id_rsa -o StrictHostKeyChecking=no $STAGING_USER@$STAGING_HOST \"docker run -d --name myapp -p 3000:3000 $IMAGE_NAME:$CI_COMMIT_SHA\"\n  environment:\n    name: staging\n    url: https://staging.example.com\n  only:\n    - main\n\ndeploy-production:\n  stage: deploy\n  image: alpine:latest\n  script:\n    - echo \"Deploying to production...\"\n    # Production deployment logic\n  environment:\n    name: production\n    url: https://example.com\n  when: manual\n  only:\n    - main\n```\n\n## Jenkins Pipeline\n\n### Jenkinsfile\n```groovy\npipeline {\n    agent any\n    \n    environment {\n        NODE_VERSION = '18'\n        DOCKER_REGISTRY = 'docker.io'\n        IMAGE_NAME = 'myorg/myapp'\n    }\n    \n    options {\n        buildDiscarder(logRotator(numToKeepStr: '10'))\n        timeout(time: 60, unit: 'MINUTES')\n    }\n    \n    stages {\n        stage('Checkout') {\n            steps {\n                checkout scm\n            }\n        }\n        \n        stage('Install Dependencies') {\n            steps {\n                script {\n                    docker.image(\"node:${NODE_VERSION}\").inside {\n                        sh 'npm ci'\n                    }\n                }\n            }\n        }\n        \n        stage('Lint') {\n            steps {\n                script {\n                    docker.image(\"node:${NODE_VERSION}\").inside {\n                        sh 'npm run lint'\n                    }\n                }\n            }\n        }\n        \n        stage('Test') {\n            steps {\n                script {\n                    docker.image(\"node:${NODE_VERSION}\").inside {\n                        sh 'npm test -- --coverage'\n                    }\n                }\n            }\n            post {\n                always {\n                    publishHTML([\n                        allowMissing: false,\n                        alwaysLinkToLastBuild: true,\n                        keepAll: true,\n                        reportDir: 'coverage/lcov-report',\n                        reportFiles: 'index.html',\n                        reportName: 'Coverage Report'\n                    ])\n                }\n            }\n        }\n        \n        stage('Build') {\n            steps {\n                script {\n                    def image = docker.build(\"${IMAGE_NAME}:${env.BUILD_ID}\")\n                    docker.withRegistry('', 'docker-hub-credentials') {\n                        image.push()\n                        image.push('latest')\n                    }\n                }\n            }\n        }\n        \n        stage('Deploy to Staging') {\n            when {\n                branch 'main'\n            }\n            steps {\n                script {\n                    sshagent(['staging-ssh-key']) {\n                        sh '''\n                            ssh -o StrictHostKeyChecking=no staging-user@staging-host \\\n                            \"docker pull ${IMAGE_NAME}:${BUILD_ID} && \\\n                             docker stop myapp || true && \\\n                             docker rm myapp || true && \\\n                             docker run -d --name myapp -p 3000:3000 ${IMAGE_NAME}:${BUILD_ID}\"\n                        '''\n                    }\n                }\n            }\n        }\n        \n        stage('Smoke Tests') {\n            when {\n                branch 'main'\n            }\n            steps {\n                script {\n                    docker.image('cypress/included:latest').inside {\n                        sh 'cypress run --spec \"cypress/integration/smoke.spec.js\"'\n                    }\n                }\n            }\n        }\n        \n        stage('Deploy to Production') {\n            when {\n                branch 'main'\n            }\n            steps {\n                timeout(time: 5, unit: 'MINUTES') {\n                    input message: 'Deploy to production?', ok: 'Deploy'\n                }\n                script {\n                    sshagent(['production-ssh-key']) {\n                        sh '''\n                            ssh -o StrictHostKeyChecking=no production-user@production-host \\\n                            \"docker pull ${IMAGE_NAME}:${BUILD_ID} && \\\n                             docker stop myapp || true && \\\n                             docker rm myapp || true && \\\n                             docker run -d --name myapp -p 3000:3000 ${IMAGE_NAME}:${BUILD_ID}\"\n                        '''\n                    }\n                }\n            }\n        }\n    }\n    \n    post {\n        always {\n            cleanWs()\n        }\n        success {\n            echo 'Pipeline completed successfully!'\n        }\n        failure {\n            emailext (\n                subject: \"Build Failed: ${env.JOB_NAME} - ${env.BUILD_NUMBER}\",\n                body: \"Build failed. Check the console output at ${env.BUILD_URL}\",\n                to: \"${env.CHANGE_AUTHOR_EMAIL}\"\n            )\n        }\n    }\n}\n```\n\n## Advanced CI/CD Patterns\n\n### Testing Strategies\n```yaml\n# Multi-stage testing\nunit-tests:\n  stage: test\n  script: npm test\n\nintegration-tests:\n  stage: test\n  script: npm run test:integration\n  services:\n    - postgres:13\n    - redis:6\n\ne2e-tests:\n  stage: test\n  script: npm run test:e2e\n  image: cypress/browsers:node-18.12.0-chrome-107\n```\n\n### Security Scanning\n```yaml\n# Security scanning in pipeline\nsecurity-scan:\n  stage: security\n  script:\n    # Dependency vulnerability scan\n    - npm audit --audit-level moderate\n    \n    # SAST (Static Application Security Testing)\n    - semgrep --config=auto --json -o semgrep-report.json src/\n    \n    # Container vulnerability scan\n    - docker run --rm -v $PWD:/app clair-scanner\n    \n  artifacts:\n    paths:\n      - semgrep-report.json\n    expire_in: 1 week\n```\n\n### Performance Testing\n```yaml\n# Performance testing\nperformance-tests:\n  stage: performance\n  script:\n    - npm install -g artillery\n    - artillery run --output performance-report.json performance/test-config.yml\n  artifacts:\n    paths:\n      - performance-report.json\n    expire_in: 1 week\n  only:\n    - main\n```\n\n### Database Migrations\n```yaml\n# Database migration job\nmigration:\n  stage: deploy\n  script:\n    - npm run db:migrate\n  environment:\n    name: database\n  when: manual\n```\n\n### Notification Integration\n```yaml\n# Slack notifications\nnotify-slack:\n  stage: notify\n  script:\n    - |\n      if [ \"$CI_JOB_STATUS\" = \"success\" ]; then\n        curl -X POST -H 'Content-type: application/json' \\\n        --data '{\"text\":\"✅ Build $CI_JOB_NAME completed successfully!\"}' \\\n        $SLACK_WEBHOOK_URL\n      else\n        curl -X POST -H 'Content-type: application/json' \\\n        --data '{\"text\":\"❌ Build $CI_JOB_NAME failed! Check logs: $CI_JOB_URL\"}' \\\n        $SLACK_WEBHOOK_URL\n      fi\n  when: always\n```\n\n## Best Practices\n\n### Pipeline Structure\n1. **Fast Feedback**: Run unit tests and linting first\n2. **Parallel Execution**: Run independent jobs in parallel\n3. **Caching**: Cache dependencies to speed up builds\n4. **Artifacts**: Preserve build artifacts and test reports\n\n### Security\n- **Secrets Management**: Use secure secret storage\n- **Access Control**: Limit deployment permissions\n- **Image Scanning**: Scan Docker images for vulnerabilities\n- **Dependency Scanning**: Monitor for vulnerable dependencies\n\n### Monitoring\n- **Pipeline Metrics**: Track build times and success rates\n- **Deployment Metrics**: Monitor deployment frequency and lead time\n- **Error Tracking**: Integrate with error monitoring tools\n\n### Rollback Strategies\n```yaml\n# Blue-green deployment\nblue-green-deploy:\n  stage: deploy\n  script:\n    - ./scripts/blue-green-deploy.sh\n  environment:\n    name: production\n    on_stop: rollback-production\n\nrollback-production:\n  stage: rollback\n  script:\n    - ./scripts/rollback.sh\n  environment:\n    name: production\n    action: stop\n  when: manual\n```\n\nCI/CD pipelines are essential for modern software development. Start with basic automation and gradually add more sophisticated features like testing, security scanning, and deployment strategies.";
}
async function compiledContent() {
  return await html();
}
function getHeadings() {
  return [{ "depth": 1, "slug": "cicd-pipelines-automating-software-delivery", "text": "CI/CD Pipelines: Automating Software Delivery" }, { "depth": 2, "slug": "understanding-cicd", "text": "Understanding CI/CD" }, { "depth": 3, "slug": "continuous-integration-ci", "text": "Continuous Integration (CI)" }, { "depth": 3, "slug": "continuous-deployment-cd", "text": "Continuous Deployment (CD)" }, { "depth": 2, "slug": "github-actions", "text": "GitHub Actions" }, { "depth": 3, "slug": "basic-workflow", "text": "Basic Workflow" }, { "depth": 3, "slug": "build-and-deploy-workflow", "text": "Build and Deploy Workflow" }, { "depth": 3, "slug": "matrix-builds", "text": "Matrix Builds" }, { "depth": 2, "slug": "gitlab-ci", "text": "GitLab CI" }, { "depth": 3, "slug": "basic-gitlab-ciyml", "text": "Basic .gitlab-ci.yml" }, { "depth": 2, "slug": "jenkins-pipeline", "text": "Jenkins Pipeline" }, { "depth": 3, "slug": "jenkinsfile", "text": "Jenkinsfile" }, { "depth": 2, "slug": "advanced-cicd-patterns", "text": "Advanced CI/CD Patterns" }, { "depth": 3, "slug": "testing-strategies", "text": "Testing Strategies" }, { "depth": 3, "slug": "security-scanning", "text": "Security Scanning" }, { "depth": 3, "slug": "performance-testing", "text": "Performance Testing" }, { "depth": 3, "slug": "database-migrations", "text": "Database Migrations" }, { "depth": 3, "slug": "notification-integration", "text": "Notification Integration" }, { "depth": 2, "slug": "best-practices", "text": "Best Practices" }, { "depth": 3, "slug": "pipeline-structure", "text": "Pipeline Structure" }, { "depth": 3, "slug": "security", "text": "Security" }, { "depth": 3, "slug": "monitoring", "text": "Monitoring" }, { "depth": 3, "slug": "rollback-strategies", "text": "Rollback Strategies" }];
}
const Content = createComponent((result, _props, slots) => {
  const { layout, ...content } = frontmatter;
  content.file = file;
  content.url = url;
  return renderTemplate`${renderComponent(result, "Layout", $$BlogPostLayout, {
    file,
    url,
    content,
    frontmatter: content,
    headings: getHeadings(),
    rawContent,
    compiledContent,
    "server:root": true
  }, {
    "default": () => renderTemplate`${unescapeHTML(html())}`
  })}`;
});
const __vite_glob_0_16 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Content,
  compiledContent,
  default: Content,
  file,
  frontmatter,
  getHeadings,
  rawContent,
  url
}, Symbol.toStringTag, { value: "Module" }));
export {
  __vite_glob_0_16 as _
};
