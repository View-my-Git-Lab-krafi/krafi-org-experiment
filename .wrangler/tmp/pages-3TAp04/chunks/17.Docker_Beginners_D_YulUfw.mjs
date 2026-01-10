var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate, al as unescapeHTML } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$BlogPostLayout } from "./BlogPostLayout_DOsN5Gsf.mjs";
const html = () => `<h1 id="docker-containerization-for-beginners">Docker Containerization for Beginners</h1>
<p>Docker has revolutionized how we build, ship, and run applications. This comprehensive guide will get you started with containerization and help you understand why it’s become an essential tool in modern software development.</p>
<h2 id="what-is-docker">What is Docker?</h2>
<p>Docker is a platform for developing, shipping, and running applications in containers. Containers package an application with all its dependencies into a standardized unit that can run consistently across different environments.</p>
<div class="callout info">
  <h4>🐳 What Makes Docker Special?</h4>
  <p>Docker uses containerization technology that allows multiple containers to run on the same host, sharing the same kernel but isolated from each other. This is different from virtual machines which each require their own full operating system.</p>
</div>
<h3 id="key-benefits">Key Benefits</h3>
<ul>
<li><strong>Consistent environments</strong> across development, testing, and production</li>
<li><strong>Lightweight and fast</strong> compared to virtual machines</li>
<li><strong>Easy scaling and deployment</strong> with simple commands</li>
<li><strong>Resource efficiency</strong> - containers share the host OS kernel</li>
<li><strong>Portability</strong> - runs the same way on any system with Docker</li>
<li><strong>Isolation</strong> - applications are isolated from each other and the host</li>
</ul>
<h3 id="docker-vs-virtual-machines">Docker vs Virtual Machines</h3>



































<table><thead><tr><th>Feature</th><th>Docker Containers</th><th>Virtual Machines</th></tr></thead><tbody><tr><td><strong>Size</strong></td><td>Megabytes</td><td>Gigabytes</td></tr><tr><td><strong>Startup Time</strong></td><td>Seconds</td><td>Minutes</td></tr><tr><td><strong>Resource Usage</strong></td><td>Low (share OS kernel)</td><td>High (full OS per VM)</td></tr><tr><td><strong>Isolation</strong></td><td>Process-level</td><td>Hardware-level</td></tr><tr><td><strong>Performance</strong></td><td>Near native</td><td>Some overhead</td></tr></tbody></table>
<h2 id="getting-started-with-docker">Getting Started with Docker</h2>
<h3 id="installation">Installation</h3>
<h4 id="on-linux-ubuntudebian">On Linux (Ubuntu/Debian)</h4>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Update package index</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">sudo</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> apt</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> update</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Install prerequisites</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">sudo</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> apt</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> install</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> apt-transport-https</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> ca-certificates</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> curl</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> gnupg</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> lsb-release</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Add Docker's official GPG key</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">curl</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -fsSL</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> https://download.docker.com/linux/ubuntu/gpg</span><span style="color:#D73A49;--shiki-dark:#F97583"> |</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> sudo</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> gpg</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --dearmor</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -o</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> /usr/share/keyrings/docker-archive-keyring.gpg</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Set up the stable repository</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">echo</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(</span><span style="color:#6F42C1;--shiki-dark:#B392F0">lsb_release</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -cs</span><span style="color:#032F62;--shiki-dark:#9ECBFF">) stable"</span><span style="color:#D73A49;--shiki-dark:#F97583"> |</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> sudo</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> tee</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> /etc/apt/sources.list.d/docker.list</span><span style="color:#D73A49;--shiki-dark:#F97583"> ></span><span style="color:#032F62;--shiki-dark:#9ECBFF"> /dev/null</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Install Docker Engine</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">sudo</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> apt</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> update</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">sudo</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> apt</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> install</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> docker-ce</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> docker-ce-cli</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> containerd.io</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> docker-compose-plugin</span></span></code></pre>
<h4 id="on-macos">On macOS</h4>
<ol>
<li>Download Docker Desktop from <a href="https://www.docker.com/products/docker-desktop">docker.com</a></li>
<li>Install the <code>.dmg</code> file</li>
<li>Start Docker Desktop from Applications</li>
</ol>
<h4 id="on-windows">On Windows</h4>
<ol>
<li>Download Docker Desktop for Windows</li>
<li>Run the installer and follow the instructions</li>
<li>Enable WSL 2 for better performance</li>
</ol>
<div class="callout warning">
  <h4>⚠️ System Requirements</h4>
  <p>Make sure your system meets the minimum requirements before installation:</p>
  <ul>
    <li><strong>Linux:</strong> 64-bit kernel, 4.14+ recommended</li>
    <li><strong>macOS:</strong> macOS 10.15+ (Catalina) or newer</li>
    <li><strong>Windows:</strong> Windows 10 64-bit or Windows Server 2019+</li>
  </ul>
</div>
<h3 id="first-docker-commands">First Docker Commands</h3>
<p>Let’s verify your installation and run your first container:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Check Docker version</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --version</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Run the hello-world container</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> hello-world</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># List all containers (including stopped ones)</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> ps</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -a</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># List running containers</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> ps</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Get system information</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> info</span></span></code></pre>
<div class="callout success">
  <h4>✅ Success Indicator</h4>
  <p>If you see the "Hello from Docker!" message, your installation is working correctly. You're now ready to explore more advanced Docker features!</p>
</div>
<h2 id="understanding-docker-images-and-containers">Understanding Docker Images and Containers</h2>
<h3 id="what-are-docker-images">What are Docker Images?</h3>
<p>A Docker image is a read-only template that contains the application and all its dependencies. Images are used to create containers.</p>
<h3 id="what-are-docker-containers">What are Docker Containers?</h3>
<p>A container is a running instance of an image. You can run multiple containers from the same image.</p>
<h3 id="working-with-images">Working with Images</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Search for images on Docker Hub</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> search</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> ubuntu</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Pull an image from Docker Hub</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> pull</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> ubuntu:20.04</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># List downloaded images</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> images</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Remove an image</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> rmi</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> ubuntu:20.04</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Build an image from a Dockerfile</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> build</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -t</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-app</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> .</span></span></code></pre>
<h3 id="working-with-containers">Working with Containers</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Run a container from an image</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> ubuntu:20.04</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Run a container with a custom name</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --name</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-container</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> ubuntu:20.04</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Run a container in the background</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -d</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> nginx</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Execute commands in a running container</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> exec</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-container</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> ls</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -la</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Start, stop, and restart containers</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> start</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-container</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> stop</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-container</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> restart</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-container</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Remove a container</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> rm</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-container</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># View container logs</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> logs</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-container</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Monitor container resources</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> stats</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-container</span></span></code></pre>
<h2 id="creating-your-first-dockerfile">Creating Your First Dockerfile</h2>
<p>A Dockerfile is a text file that contains instructions for building a Docker image. Let’s create one for a simple Python application.</p>
<div class="callout tip">
  <h4>💡 Dockerfile Best Practices</h4>
  <ul>
    <li>Start with the most specific base image possible</li>
    <li>Use multi-stage builds to reduce image size</li>
    <li>Order instructions from least to most frequently changing</li>
    <li>Use \`.dockerignore\` to exclude unnecessary files</li>
  </ul>
</div>
<h3 id="simple-python-application">Simple Python Application</h3>
<p>First, let’s create a simple Python application:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># app.py</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">from</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> flask </span><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> Flask</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> os</span></span>
<span class="line"></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">app </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> Flask(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">__name__</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">@app.route</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'/'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">def</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> hello</span><span style="color:#24292E;--shiki-dark:#E1E4E8">():</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    return</span><span style="color:#D73A49;--shiki-dark:#F97583"> f</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"Hello from Docker! Host: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">{</span><span style="color:#24292E;--shiki-dark:#E1E4E8">os.getenv(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'HOSTNAME'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'unknown'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span><span style="color:#005CC5;--shiki-dark:#79B8FF">}</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"</span></span>
<span class="line"></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">if</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> __name__</span><span style="color:#D73A49;--shiki-dark:#F97583"> ==</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> '__main__'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    app.run(</span><span style="color:#E36209;--shiki-dark:#FFAB70">host</span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'0.0.0.0'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#E36209;--shiki-dark:#FFAB70">port</span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF">5000</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span></code></pre>
<h3 id="requirements-file">Requirements File</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="plaintext"><code><span class="line"><span># requirements.txt</span></span>
<span class="line"><span>flask==2.3.2</span></span></code></pre>
<h3 id="creating-the-dockerfile">Creating the Dockerfile</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="dockerfile"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Use Python 3.11 slim image as base</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">FROM</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> python:3.11-slim</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Set working directory</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">WORKDIR</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> /app</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Copy requirements first (for better caching)</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">COPY</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> requirements.txt .</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Install Python dependencies</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">RUN</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> pip install --no-cache-dir -r requirements.txt</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Copy application code</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">COPY</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> . .</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Expose port 5000</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">EXPOSE</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> 5000</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Set environment variables</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">ENV</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> FLASK_APP=app.py</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">ENV</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> FLASK_ENV=development</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Run the application</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">CMD</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> [</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"python"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"app.py"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span></code></pre>
<div class="callout info">
  <h4>🔧 Dockerfile Instructions Explained</h4>
  <ul>
    <li><strong>FROM:</strong> Specifies the base image</li>
    <li><strong>WORKDIR:</strong> Sets the working directory</li>
    <li><strong>COPY:</strong> Copies files from host to container</li>
    <li><strong>RUN:</strong> Executes commands during build</li>
    <li><strong>EXPOSE:</strong> Documents which port the container listens on</li>
    <li><strong>CMD:</strong> Provides default command for container</li>
  </ul>
</div>
<h3 id="building-and-running">Building and Running</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Build the Docker image</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> build</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -t</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-python-app</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> .</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Run the container</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -p</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> 5000:5000</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --name</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-app</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-python-app</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Run in the background</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -d</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -p</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> 5000:5000</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --name</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-app</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-python-app</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Test the application</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">curl</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> http://localhost:5000</span></span></code></pre>
<h2 id="docker-compose-for-multi-container-applications">Docker Compose for Multi-Container Applications</h2>
<p>Docker Compose is a tool for defining and running multi-container Docker applications. It uses YAML files to configure application services.</p>
<h3 id="creating-a-docker-compose-file">Creating a Docker Compose File</h3>
<p>Let’s create a compose file for a web application with a database:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># docker-compose.yml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">version</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'3.8'</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">services</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  web</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    build</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">.</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    ports</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"5000:5000"</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    environment</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">FLASK_ENV=development</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">DATABASE_URL=postgresql://postgres:password@db:5432/myapp</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    depends_on</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">db</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    volumes</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">.:/app</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    restart</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">unless-stopped</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  db</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">postgres:13</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    environment</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      POSTGRES_DB</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">myapp</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      POSTGRES_USER</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">postgres</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      POSTGRES_PASSWORD</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">password</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    volumes</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">postgres_data:/var/lib/postgresql/data</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    ports</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"5432:5432"</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    restart</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">unless-stopped</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  redis</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">redis:6-alpine</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    ports</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"6379:6379"</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    restart</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">unless-stopped</span></span>
<span class="line"></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">volumes</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  postgres_data</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span></code></pre>
<div class="callout warning">
  <h4>⚠️ Security Note</h4>
  <p>Never hardcode passwords in your Docker Compose files. Use environment variables or Docker secrets for production deployments.</p>
</div>
<h3 id="docker-compose-commands">Docker Compose Commands</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Start all services</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker-compose</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> up</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Start in detached mode</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker-compose</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> up</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -d</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Stop all services</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker-compose</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> down</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Rebuild services</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker-compose</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> up</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --build</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># View logs</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker-compose</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> logs</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -f</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Execute commands in a service</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker-compose</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> exec</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> web</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> bash</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Scale services</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker-compose</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> up</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --scale</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> web=</span><span style="color:#005CC5;--shiki-dark:#79B8FF">3</span></span></code></pre>
<h2 id="advanced-docker-concepts">Advanced Docker Concepts</h2>
<h3 id="multi-stage-builds">Multi-Stage Builds</h3>
<p>Multi-stage builds help reduce final image size by using multiple FROM statements:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="dockerfile"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Build stage</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">FROM</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> python:3.11-slim </span><span style="color:#D73A49;--shiki-dark:#F97583">as</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> builder</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">WORKDIR</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> /app</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">COPY</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> requirements.txt .</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">RUN</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> pip install --user --no-cache-dir -r requirements.txt</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Production stage</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">FROM</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> python:3.11-slim</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">WORKDIR</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> /app</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">COPY</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> --from=builder /root/.local /root/.local</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">COPY</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> . .</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">ENV</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> PATH=/root/.local/bin:$PATH</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">CMD</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> [</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"python"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"app.py"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span></code></pre>
<h3 id="environment-variables-and-secrets">Environment Variables and Secrets</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Using environment variables</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> -e</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> DATABASE_URL=postgresql://...</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-app</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Using a .env file</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --env-file</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> .env</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-app</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Using Docker secrets (for Swarm mode)</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">echo</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> "my-secret"</span><span style="color:#D73A49;--shiki-dark:#F97583"> |</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> secret</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> create</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> db_password</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> -</span></span></code></pre>
<h3 id="networking">Networking</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Create a network</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> network</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> create</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-network</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Run containers in the same network</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --network</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-network</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --name</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> web</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-app</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> run</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --network</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> my-network</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --name</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> db</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> postgres</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Containers can communicate using container names</span></span></code></pre>
<h2 id="common-docker-issues-and-troubleshooting">Common Docker Issues and Troubleshooting</h2>
<div class="callout error">
  <h4>❌ Common Problems and Solutions</h4>
  <ul>
    <li><strong>Permission denied:</strong> Add your user to the docker group or use sudo</li>
    <li><strong>Port already in use:</strong> Change the port mapping or stop the conflicting service</li>
    <li><strong>Image not found:</strong> Check image name and registry, ensure it's available</li>
    <li><strong>Container exits immediately:</strong> Check logs with \`docker logs container_name\`</li>
    <li><strong>Out of disk space:</strong> Clean up unused images and containers</li>
  </ul>
</div>
<h3 id="useful-troubleshooting-commands">Useful Troubleshooting Commands</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># View detailed container information</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> inspect</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> container_name</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Check container resource usage</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> stats</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># View Docker system information</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> system</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> df</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Clean up unused resources</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> system</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> prune</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># View logs for all services in compose</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">docker-compose</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> logs</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> --tail=50</span></span></code></pre>
<h3 id="performance-optimization">Performance Optimization</h3>
<div class="callout tip">
  <h4>💡 Performance Tips</h4>
  <ul>
    <li>Use \`.dockerignore\` to exclude unnecessary files from build context</li>
    <li>Leverage Docker layer caching by ordering Dockerfile instructions smartly</li>
    <li>Use multi-stage builds to keep images small</li>
    <li>Monitor container resource usage and set appropriate limits</li>
    <li>Use specific base image tags instead of 'latest' for reproducibility</li>
  </ul>
</div>
<h2 id="best-practices-for-production">Best Practices for Production</h2>
<h3 id="security">Security</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="dockerfile"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Use non-root user</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">RUN</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> groupadd -r appuser &#x26;&#x26; useradd -r -g appuser appuser</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">USER</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> appuser</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Don't include secrets in images</span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Use environment variables or runtime secrets</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Keep images updated</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">FROM</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> python:3.11-slim  # Use specific version, not latest</span></span></code></pre>
<h3 id="health-checks">Health Checks</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="dockerfile"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">HEALTHCHECK</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> --interval=30s --timeout=3s --start-period=5s --retries=3 \\</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">  CMD</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> curl -f http://localhost:5000/health || exit 1</span></span></code></pre>
<h3 id="resource-limits">Resource Limits</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">services</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  web</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    deploy</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      resources</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        limits</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">          cpus</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'0.5'</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">          memory</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">512M</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        reservations</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">          cpus</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'0.25'</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">          memory</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">256M</span></span></code></pre>
<h2 id="conclusion">Conclusion</h2>
<p>Docker has transformed how we develop, test, and deploy applications. By understanding the core concepts of images, containers, and orchestration, you’re well-equipped to leverage this powerful technology.</p>
<div class="callout note">
  <h4>📝 Next Steps</h4>
  <p>Continue your Docker journey with these advanced topics:</p>
  <ul>
    <li>Kubernetes for container orchestration</li>
    <li>Docker Swarm for clustering</li>
    <li>CI/CD pipelines with Docker</li>
    <li>Monitoring and logging with Docker</li>
    <li>Docker security best practices</li>
  </ul>
</div>
<h3 id="recommended-resources">Recommended Resources</h3>
<ul>
<li><a href="https://docs.docker.com/">Docker Official Documentation</a></li>
<li><a href="https://hub.docker.com/">Docker Hub</a> for finding and sharing images</li>
<li><a href="https://docs.docker.com/compose/">Docker Compose Documentation</a></li>
<li><a href="https://labs.play-with-docker.com/">Play with Docker</a> for hands-on practice</li>
</ul>
<h3 id="practice-projects">Practice Projects</h3>
<ol>
<li><strong>Containerize a simple web application</strong></li>
<li><strong>Set up a multi-container development environment</strong></li>
<li><strong>Create a CI/CD pipeline with Docker</strong></li>
<li><strong>Deploy a containerized application to the cloud</strong></li>
</ol>
<p>Docker mastery comes with practice, so start experimenting with your own applications today!</p>`;
const frontmatter = { "author": "Rafi", "category": "DevOps", "date": "2024-02-20", "description": "Learn Docker containerization from scratch. Master container creation, Dockerfiles, Compose, and deployment strategies.", "priority": 10, "difficulty": "Beginner", "draft": false, "image": { "alt": "Blog post hero image", "src": "/images/blog/devops/17.Docker_Beginners/17.Docker_Beginners.webp" }, "layout": "../../../layouts/BlogPostLayout.astro", "prerequisites": ["Basic understanding of Linux command line", "Familiarity with programming concepts", "Basic knowledge of web applications"], "tags": ["Docker", "Containers", "DevOps", "Deployment"], "title": "Docker Containerization for Beginners" };
const file = "/home/krafi/web/krafi-site/src/pages/blog/devops/17.Docker_Beginners.md";
const url = "/blog/devops/17.Docker_Beginners";
function rawContent() {
  return '   \n            \n                \n                  \n                                                                                                                                    \n            \n                    \n            \n      \n                               \n                                                                           \n                                             \n              \n                                               \n                                           \n                                         \n     \n            \n                \n            \n                \n                                            \n   \n\n# Docker Containerization for Beginners\n\nDocker has revolutionized how we build, ship, and run applications. This comprehensive guide will get you started with containerization and help you understand why it\'s become an essential tool in modern software development.\n\n## What is Docker?\n\nDocker is a platform for developing, shipping, and running applications in containers. Containers package an application with all its dependencies into a standardized unit that can run consistently across different environments.\n\n<div class="callout info">\n  <h4>🐳 What Makes Docker Special?</h4>\n  <p>Docker uses containerization technology that allows multiple containers to run on the same host, sharing the same kernel but isolated from each other. This is different from virtual machines which each require their own full operating system.</p>\n</div>\n\n### Key Benefits\n\n- **Consistent environments** across development, testing, and production\n- **Lightweight and fast** compared to virtual machines\n- **Easy scaling and deployment** with simple commands\n- **Resource efficiency** - containers share the host OS kernel\n- **Portability** - runs the same way on any system with Docker\n- **Isolation** - applications are isolated from each other and the host\n\n### Docker vs Virtual Machines\n\n| Feature | Docker Containers | Virtual Machines |\n|---------|------------------|------------------|\n| **Size** | Megabytes | Gigabytes |\n| **Startup Time** | Seconds | Minutes |\n| **Resource Usage** | Low (share OS kernel) | High (full OS per VM) |\n| **Isolation** | Process-level | Hardware-level |\n| **Performance** | Near native | Some overhead |\n\n## Getting Started with Docker\n\n### Installation\n\n#### On Linux (Ubuntu/Debian)\n\n```bash\n# Update package index\nsudo apt update\n\n# Install prerequisites\nsudo apt install apt-transport-https ca-certificates curl gnupg lsb-release\n\n# Add Docker\'s official GPG key\ncurl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg\n\n# Set up the stable repository\necho "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null\n\n# Install Docker Engine\nsudo apt update\nsudo apt install docker-ce docker-ce-cli containerd.io docker-compose-plugin\n```\n\n#### On macOS\n\n1. Download Docker Desktop from [docker.com](https://www.docker.com/products/docker-desktop)\n2. Install the `.dmg` file\n3. Start Docker Desktop from Applications\n\n#### On Windows\n\n1. Download Docker Desktop for Windows\n2. Run the installer and follow the instructions\n3. Enable WSL 2 for better performance\n\n<div class="callout warning">\n  <h4>⚠️ System Requirements</h4>\n  <p>Make sure your system meets the minimum requirements before installation:</p>\n  <ul>\n    <li><strong>Linux:</strong> 64-bit kernel, 4.14+ recommended</li>\n    <li><strong>macOS:</strong> macOS 10.15+ (Catalina) or newer</li>\n    <li><strong>Windows:</strong> Windows 10 64-bit or Windows Server 2019+</li>\n  </ul>\n</div>\n\n### First Docker Commands\n\nLet\'s verify your installation and run your first container:\n\n```bash\n# Check Docker version\ndocker --version\n\n# Run the hello-world container\ndocker run hello-world\n\n# List all containers (including stopped ones)\ndocker ps -a\n\n# List running containers\ndocker ps\n\n# Get system information\ndocker info\n```\n\n<div class="callout success">\n  <h4>✅ Success Indicator</h4>\n  <p>If you see the "Hello from Docker!" message, your installation is working correctly. You\'re now ready to explore more advanced Docker features!</p>\n</div>\n\n## Understanding Docker Images and Containers\n\n### What are Docker Images?\n\nA Docker image is a read-only template that contains the application and all its dependencies. Images are used to create containers.\n\n### What are Docker Containers?\n\nA container is a running instance of an image. You can run multiple containers from the same image.\n\n### Working with Images\n\n```bash\n# Search for images on Docker Hub\ndocker search ubuntu\n\n# Pull an image from Docker Hub\ndocker pull ubuntu:20.04\n\n# List downloaded images\ndocker images\n\n# Remove an image\ndocker rmi ubuntu:20.04\n\n# Build an image from a Dockerfile\ndocker build -t my-app .\n```\n\n### Working with Containers\n\n```bash\n# Run a container from an image\ndocker run ubuntu:20.04\n\n# Run a container with a custom name\ndocker run --name my-container ubuntu:20.04\n\n# Run a container in the background\ndocker run -d nginx\n\n# Execute commands in a running container\ndocker exec my-container ls -la\n\n# Start, stop, and restart containers\ndocker start my-container\ndocker stop my-container\ndocker restart my-container\n\n# Remove a container\ndocker rm my-container\n\n# View container logs\ndocker logs my-container\n\n# Monitor container resources\ndocker stats my-container\n```\n\n## Creating Your First Dockerfile\n\nA Dockerfile is a text file that contains instructions for building a Docker image. Let\'s create one for a simple Python application.\n\n<div class="callout tip">\n  <h4>💡 Dockerfile Best Practices</h4>\n  <ul>\n    <li>Start with the most specific base image possible</li>\n    <li>Use multi-stage builds to reduce image size</li>\n    <li>Order instructions from least to most frequently changing</li>\n    <li>Use `.dockerignore` to exclude unnecessary files</li>\n  </ul>\n</div>\n\n### Simple Python Application\n\nFirst, let\'s create a simple Python application:\n\n```python\n# app.py\nfrom flask import Flask\nimport os\n\napp = Flask(__name__)\n\n@app.route(\'/\')\ndef hello():\n    return f"Hello from Docker! Host: {os.getenv(\'HOSTNAME\', \'unknown\')}"\n\nif __name__ == \'__main__\':\n    app.run(host=\'0.0.0.0\', port=5000)\n```\n\n### Requirements File\n\n```\n# requirements.txt\nflask==2.3.2\n```\n\n### Creating the Dockerfile\n\n```dockerfile\n# Use Python 3.11 slim image as base\nFROM python:3.11-slim\n\n# Set working directory\nWORKDIR /app\n\n# Copy requirements first (for better caching)\nCOPY requirements.txt .\n\n# Install Python dependencies\nRUN pip install --no-cache-dir -r requirements.txt\n\n# Copy application code\nCOPY . .\n\n# Expose port 5000\nEXPOSE 5000\n\n# Set environment variables\nENV FLASK_APP=app.py\nENV FLASK_ENV=development\n\n# Run the application\nCMD ["python", "app.py"]\n```\n\n<div class="callout info">\n  <h4>🔧 Dockerfile Instructions Explained</h4>\n  <ul>\n    <li><strong>FROM:</strong> Specifies the base image</li>\n    <li><strong>WORKDIR:</strong> Sets the working directory</li>\n    <li><strong>COPY:</strong> Copies files from host to container</li>\n    <li><strong>RUN:</strong> Executes commands during build</li>\n    <li><strong>EXPOSE:</strong> Documents which port the container listens on</li>\n    <li><strong>CMD:</strong> Provides default command for container</li>\n  </ul>\n</div>\n\n### Building and Running\n\n```bash\n# Build the Docker image\ndocker build -t my-python-app .\n\n# Run the container\ndocker run -p 5000:5000 --name my-app my-python-app\n\n# Run in the background\ndocker run -d -p 5000:5000 --name my-app my-python-app\n\n# Test the application\ncurl http://localhost:5000\n```\n\n## Docker Compose for Multi-Container Applications\n\nDocker Compose is a tool for defining and running multi-container Docker applications. It uses YAML files to configure application services.\n\n### Creating a Docker Compose File\n\nLet\'s create a compose file for a web application with a database:\n\n```yaml\n# docker-compose.yml\nversion: \'3.8\'\n\nservices:\n  web:\n    build: .\n    ports:\n      - "5000:5000"\n    environment:\n      - FLASK_ENV=development\n      - DATABASE_URL=postgresql://postgres:password@db:5432/myapp\n    depends_on:\n      - db\n    volumes:\n      - .:/app\n    restart: unless-stopped\n\n  db:\n    image: postgres:13\n    environment:\n      POSTGRES_DB: myapp\n      POSTGRES_USER: postgres\n      POSTGRES_PASSWORD: password\n    volumes:\n      - postgres_data:/var/lib/postgresql/data\n    ports:\n      - "5432:5432"\n    restart: unless-stopped\n\n  redis:\n    image: redis:6-alpine\n    ports:\n      - "6379:6379"\n    restart: unless-stopped\n\nvolumes:\n  postgres_data:\n```\n\n<div class="callout warning">\n  <h4>⚠️ Security Note</h4>\n  <p>Never hardcode passwords in your Docker Compose files. Use environment variables or Docker secrets for production deployments.</p>\n</div>\n\n### Docker Compose Commands\n\n```bash\n# Start all services\ndocker-compose up\n\n# Start in detached mode\ndocker-compose up -d\n\n# Stop all services\ndocker-compose down\n\n# Rebuild services\ndocker-compose up --build\n\n# View logs\ndocker-compose logs -f\n\n# Execute commands in a service\ndocker-compose exec web bash\n\n# Scale services\ndocker-compose up --scale web=3\n```\n\n## Advanced Docker Concepts\n\n### Multi-Stage Builds\n\nMulti-stage builds help reduce final image size by using multiple FROM statements:\n\n```dockerfile\n# Build stage\nFROM python:3.11-slim as builder\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --user --no-cache-dir -r requirements.txt\n\n# Production stage\nFROM python:3.11-slim\nWORKDIR /app\nCOPY --from=builder /root/.local /root/.local\nCOPY . .\nENV PATH=/root/.local/bin:$PATH\nCMD ["python", "app.py"]\n```\n\n### Environment Variables and Secrets\n\n```bash\n# Using environment variables\ndocker run -e DATABASE_URL=postgresql://... my-app\n\n# Using a .env file\ndocker run --env-file .env my-app\n\n# Using Docker secrets (for Swarm mode)\necho "my-secret" | docker secret create db_password -\n```\n\n### Networking\n\n```bash\n# Create a network\ndocker network create my-network\n\n# Run containers in the same network\ndocker run --network my-network --name web my-app\ndocker run --network my-network --name db postgres\n\n# Containers can communicate using container names\n```\n\n## Common Docker Issues and Troubleshooting\n\n<div class="callout error">\n  <h4>❌ Common Problems and Solutions</h4>\n  <ul>\n    <li><strong>Permission denied:</strong> Add your user to the docker group or use sudo</li>\n    <li><strong>Port already in use:</strong> Change the port mapping or stop the conflicting service</li>\n    <li><strong>Image not found:</strong> Check image name and registry, ensure it\'s available</li>\n    <li><strong>Container exits immediately:</strong> Check logs with `docker logs container_name`</li>\n    <li><strong>Out of disk space:</strong> Clean up unused images and containers</li>\n  </ul>\n</div>\n\n### Useful Troubleshooting Commands\n\n```bash\n# View detailed container information\ndocker inspect container_name\n\n# Check container resource usage\ndocker stats\n\n# View Docker system information\ndocker system df\n\n# Clean up unused resources\ndocker system prune\n\n# View logs for all services in compose\ndocker-compose logs --tail=50\n```\n\n### Performance Optimization\n\n<div class="callout tip">\n  <h4>💡 Performance Tips</h4>\n  <ul>\n    <li>Use `.dockerignore` to exclude unnecessary files from build context</li>\n    <li>Leverage Docker layer caching by ordering Dockerfile instructions smartly</li>\n    <li>Use multi-stage builds to keep images small</li>\n    <li>Monitor container resource usage and set appropriate limits</li>\n    <li>Use specific base image tags instead of \'latest\' for reproducibility</li>\n  </ul>\n</div>\n\n## Best Practices for Production\n\n### Security\n\n```dockerfile\n# Use non-root user\nRUN groupadd -r appuser && useradd -r -g appuser appuser\nUSER appuser\n\n# Don\'t include secrets in images\n# Use environment variables or runtime secrets\n\n# Keep images updated\nFROM python:3.11-slim  # Use specific version, not latest\n```\n\n### Health Checks\n\n```dockerfile\nHEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\\n  CMD curl -f http://localhost:5000/health || exit 1\n```\n\n### Resource Limits\n\n```yaml\nservices:\n  web:\n    deploy:\n      resources:\n        limits:\n          cpus: \'0.5\'\n          memory: 512M\n        reservations:\n          cpus: \'0.25\'\n          memory: 256M\n```\n\n## Conclusion\n\nDocker has transformed how we develop, test, and deploy applications. By understanding the core concepts of images, containers, and orchestration, you\'re well-equipped to leverage this powerful technology.\n\n<div class="callout note">\n  <h4>📝 Next Steps</h4>\n  <p>Continue your Docker journey with these advanced topics:</p>\n  <ul>\n    <li>Kubernetes for container orchestration</li>\n    <li>Docker Swarm for clustering</li>\n    <li>CI/CD pipelines with Docker</li>\n    <li>Monitoring and logging with Docker</li>\n    <li>Docker security best practices</li>\n  </ul>\n</div>\n\n### Recommended Resources\n\n- [Docker Official Documentation](https://docs.docker.com/)\n- [Docker Hub](https://hub.docker.com/) for finding and sharing images\n- [Docker Compose Documentation](https://docs.docker.com/compose/)\n- [Play with Docker](https://labs.play-with-docker.com/) for hands-on practice\n\n### Practice Projects\n\n1. **Containerize a simple web application**\n2. **Set up a multi-container development environment**\n3. **Create a CI/CD pipeline with Docker**\n4. **Deploy a containerized application to the cloud**\n\nDocker mastery comes with practice, so start experimenting with your own applications today!\n';
}
async function compiledContent() {
  return await html();
}
function getHeadings() {
  return [{ "depth": 1, "slug": "docker-containerization-for-beginners", "text": "Docker Containerization for Beginners" }, { "depth": 2, "slug": "what-is-docker", "text": "What is Docker?" }, { "depth": 3, "slug": "key-benefits", "text": "Key Benefits" }, { "depth": 3, "slug": "docker-vs-virtual-machines", "text": "Docker vs Virtual Machines" }, { "depth": 2, "slug": "getting-started-with-docker", "text": "Getting Started with Docker" }, { "depth": 3, "slug": "installation", "text": "Installation" }, { "depth": 4, "slug": "on-linux-ubuntudebian", "text": "On Linux (Ubuntu/Debian)" }, { "depth": 4, "slug": "on-macos", "text": "On macOS" }, { "depth": 4, "slug": "on-windows", "text": "On Windows" }, { "depth": 3, "slug": "first-docker-commands", "text": "First Docker Commands" }, { "depth": 2, "slug": "understanding-docker-images-and-containers", "text": "Understanding Docker Images and Containers" }, { "depth": 3, "slug": "what-are-docker-images", "text": "What are Docker Images?" }, { "depth": 3, "slug": "what-are-docker-containers", "text": "What are Docker Containers?" }, { "depth": 3, "slug": "working-with-images", "text": "Working with Images" }, { "depth": 3, "slug": "working-with-containers", "text": "Working with Containers" }, { "depth": 2, "slug": "creating-your-first-dockerfile", "text": "Creating Your First Dockerfile" }, { "depth": 3, "slug": "simple-python-application", "text": "Simple Python Application" }, { "depth": 3, "slug": "requirements-file", "text": "Requirements File" }, { "depth": 3, "slug": "creating-the-dockerfile", "text": "Creating the Dockerfile" }, { "depth": 3, "slug": "building-and-running", "text": "Building and Running" }, { "depth": 2, "slug": "docker-compose-for-multi-container-applications", "text": "Docker Compose for Multi-Container Applications" }, { "depth": 3, "slug": "creating-a-docker-compose-file", "text": "Creating a Docker Compose File" }, { "depth": 3, "slug": "docker-compose-commands", "text": "Docker Compose Commands" }, { "depth": 2, "slug": "advanced-docker-concepts", "text": "Advanced Docker Concepts" }, { "depth": 3, "slug": "multi-stage-builds", "text": "Multi-Stage Builds" }, { "depth": 3, "slug": "environment-variables-and-secrets", "text": "Environment Variables and Secrets" }, { "depth": 3, "slug": "networking", "text": "Networking" }, { "depth": 2, "slug": "common-docker-issues-and-troubleshooting", "text": "Common Docker Issues and Troubleshooting" }, { "depth": 3, "slug": "useful-troubleshooting-commands", "text": "Useful Troubleshooting Commands" }, { "depth": 3, "slug": "performance-optimization", "text": "Performance Optimization" }, { "depth": 2, "slug": "best-practices-for-production", "text": "Best Practices for Production" }, { "depth": 3, "slug": "security", "text": "Security" }, { "depth": 3, "slug": "health-checks", "text": "Health Checks" }, { "depth": 3, "slug": "resource-limits", "text": "Resource Limits" }, { "depth": 2, "slug": "conclusion", "text": "Conclusion" }, { "depth": 3, "slug": "recommended-resources", "text": "Recommended Resources" }, { "depth": 3, "slug": "practice-projects", "text": "Practice Projects" }];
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
const __vite_glob_0_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
  __vite_glob_0_12 as _
};
