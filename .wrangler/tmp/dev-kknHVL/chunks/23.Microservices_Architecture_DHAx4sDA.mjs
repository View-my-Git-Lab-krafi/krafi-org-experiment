var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate, al as unescapeHTML } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$BlogPostLayout } from "./BlogPostLayout_DOsN5Gsf.mjs";
const html = () => `<h1 id="microservices-architecture-design-patterns-and-implementation">Microservices Architecture: Design Patterns and Implementation</h1>
<p>Microservices have become the de facto standard for building scalable, maintainable applications. This comprehensive guide covers everything you need to know.</p>
<h2 id="understanding-microservices">Understanding Microservices</h2>
<p>Microservices are small, independently deployable services that work together to form a larger application. Each service owns its data and business logic.</p>
<h3 id="key-characteristics">Key Characteristics</h3>
<ul>
<li><strong>Single Responsibility</strong>: Each service handles one business capability</li>
<li><strong>Independent Deployment</strong>: Services can be deployed separately</li>
<li><strong>Technology Diversity</strong>: Different services can use different technologies</li>
<li><strong>Fault Isolation</strong>: Failures in one service don’t cascade to others</li>
</ul>
<h2 id="service-decomposition-strategies">Service Decomposition Strategies</h2>
<h3 id="domain-driven-design">Domain-Driven Design</h3>
<ul>
<li>Identify bounded contexts in your domain</li>
<li>Create services around these contexts</li>
<li>Ensure each service has a clear business purpose</li>
</ul>
<h3 id="database-per-service">Database per Service</h3>
<ul>
<li>Each service owns its database</li>
<li>No shared databases between services</li>
<li>Use API calls or messaging for communication</li>
</ul>
<h2 id="common-architecture-patterns">Common Architecture Patterns</h2>
<h3 id="api-gateway-pattern">API Gateway Pattern</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// API Gateway routes requests to appropriate services</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">app.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">use</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'/api/users'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, userServiceRouter);</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">app.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">use</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'/api/products'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, productServiceRouter);</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">app.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">use</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'/api/orders'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, orderServiceRouter);</span></span></code></pre>
<h3 id="event-driven-architecture">Event-Driven Architecture</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Publish events when state changes</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> orderCreated</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  type: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'ORDER_CREATED'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  orderId: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'123'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  userId: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'user456'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  items: [</span><span style="color:#D73A49;--shiki-dark:#F97583">...</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">};</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Event bus forwards to interested services</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">eventBus.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">publish</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'orderCreated'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, orderCreated);</span></span></code></pre>
<h3 id="circuit-breaker-pattern">Circuit Breaker Pattern</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">class</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> CircuitBreaker</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">  constructor</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#E36209;--shiki-dark:#FFAB70">options</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {}) {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.failureThreshold </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> options.failureThreshold </span><span style="color:#D73A49;--shiki-dark:#F97583">||</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 5</span><span style="color:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.timeout </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> options.timeout </span><span style="color:#D73A49;--shiki-dark:#F97583">||</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 60000</span><span style="color:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.state </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> 'CLOSED'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">; </span><span style="color:#6A737D;--shiki-dark:#6A737D">// CLOSED, OPEN, HALF_OPEN</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">  async</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> call</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#E36209;--shiki-dark:#FFAB70">fn</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    if</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="color:#005CC5;--shiki-dark:#79B8FF">this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.state </span><span style="color:#D73A49;--shiki-dark:#F97583">===</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> 'OPEN'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">      if</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> (</span><span style="color:#005CC5;--shiki-dark:#79B8FF">this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">shouldAttemptReset</span><span style="color:#24292E;--shiki-dark:#E1E4E8">()) {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.state </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> 'HALF_OPEN'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">;</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      } </span><span style="color:#D73A49;--shiki-dark:#F97583">else</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        throw</span><span style="color:#D73A49;--shiki-dark:#F97583"> new</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> Error</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Circuit breaker is OPEN'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">      }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    try</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">      const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> result</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#D73A49;--shiki-dark:#F97583"> await</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> fn</span><span style="color:#24292E;--shiki-dark:#E1E4E8">();</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">      this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">onSuccess</span><span style="color:#24292E;--shiki-dark:#E1E4E8">();</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">      return</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> result;</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    } </span><span style="color:#D73A49;--shiki-dark:#F97583">catch</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> (error) {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">      this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">onFailure</span><span style="color:#24292E;--shiki-dark:#E1E4E8">();</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">      throw</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> error;</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">}</span></span></code></pre>
<h2 id="communication-patterns">Communication Patterns</h2>
<h3 id="synchronous-communication">Synchronous Communication</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// REST API calls</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> user</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#D73A49;--shiki-dark:#F97583"> await</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> fetch</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'/api/users/123'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">).</span><span style="color:#6F42C1;--shiki-dark:#B392F0">then</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#E36209;--shiki-dark:#FFAB70">res</span><span style="color:#D73A49;--shiki-dark:#F97583"> =></span><span style="color:#24292E;--shiki-dark:#E1E4E8"> res.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">json</span><span style="color:#24292E;--shiki-dark:#E1E4E8">());</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// GraphQL</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> query</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> \`</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">  query {</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">    user(id: "123") {</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">      name</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">      email</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">      orders {</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        total</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        items</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">      }</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">    }</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">  }</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">\`</span><span style="color:#24292E;--shiki-dark:#E1E4E8">;</span></span></code></pre>
<h3 id="asynchronous-communication">Asynchronous Communication</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Message Queue (RabbitMQ, Apache Kafka)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">channel.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">sendToQueue</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'order_created'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  Buffer.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">from</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">JSON</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">stringify</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(orderData))</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Event Streaming</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">await</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> kafkaProducer.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">send</span><span style="color:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  topic: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'user-events'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  messages: [{ key: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'user123'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, value: userData }]</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">});</span></span></code></pre>
<h2 id="data-management-strategies">Data Management Strategies</h2>
<h3 id="event-sourcing">Event Sourcing</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Store events instead of current state</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> events</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> [</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  { type: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'USER_CREATED'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, data: { userId: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'123'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, name: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'John'</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> } },</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  { type: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'USER_EMAIL_UPDATED'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, data: { userId: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'123'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, email: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'new@email.com'</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> } }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">];</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Rebuild state from events</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> userState</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> events.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">reduce</span><span style="color:#24292E;--shiki-dark:#E1E4E8">((</span><span style="color:#E36209;--shiki-dark:#FFAB70">state</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#E36209;--shiki-dark:#FFAB70">event</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) </span><span style="color:#D73A49;--shiki-dark:#F97583">=></span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">  switch</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> (event.type) {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    case</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> 'USER_CREATED'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">      return</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="color:#D73A49;--shiki-dark:#F97583">...</span><span style="color:#24292E;--shiki-dark:#E1E4E8">state, </span><span style="color:#D73A49;--shiki-dark:#F97583">...</span><span style="color:#24292E;--shiki-dark:#E1E4E8">event.data };</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    case</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> 'USER_EMAIL_UPDATED'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">      return</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> { </span><span style="color:#D73A49;--shiki-dark:#F97583">...</span><span style="color:#24292E;--shiki-dark:#E1E4E8">state, email: event.data.email };</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">}, {});</span></span></code></pre>
<h3 id="cqrs-command-query-responsibility-segregation">CQRS (Command Query Responsibility Segregation)</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Write side - commands</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">class</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> CreateUserCommand</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">  constructor</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#E36209;--shiki-dark:#FFAB70">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#E36209;--shiki-dark:#FFAB70">email</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.name </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> name;</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.email </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> email;</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Read side - queries</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">class</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> GetUserQuery</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">  constructor</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#E36209;--shiki-dark:#FFAB70">userId</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    this</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.userId </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> userId;</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">}</span></span></code></pre>
<h2 id="service-discovery">Service Discovery</h2>
<h3 id="consul-example">Consul Example</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Register service</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">consul.agent.service.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">register</span><span style="color:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  ID: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'user-service'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  Name: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'user-service'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  Address: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'localhost'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  Port: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">3001</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  Check: {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    HTTP: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'http://localhost:3001/health'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    Interval: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'10s'</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">// Discover service</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> services</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#D73A49;--shiki-dark:#F97583"> await</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> consul.health.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">service</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'user-service'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'passing'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> service</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> services[</span><span style="color:#005CC5;--shiki-dark:#79B8FF">0</span><span style="color:#24292E;--shiki-dark:#E1E4E8">];</span></span></code></pre>
<h3 id="netflix-eureka">Netflix Eureka</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># application.yml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">eureka</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  client</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    service-url</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      defaultZone</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">http://localhost:8761/eureka/</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  instance</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    hostname</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">user-service</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    port</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">3001</span></span></code></pre>
<h2 id="deployment-strategies">Deployment Strategies</h2>
<h3 id="container-orchestration-kubernetes">Container Orchestration (Kubernetes)</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># pod.yaml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">apiVersion</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">v1</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">kind</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">Pod</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">metadata</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">user-service</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">spec</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  containers</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">user-service</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    image</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">user-service:latest</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    ports</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">containerPort</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">3001</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    env</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">DATABASE_URL</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">      valueFrom</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        secretKeyRef</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">          name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">db-secret</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">          key</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">url</span></span></code></pre>
<h3 id="service-mesh-istio">Service Mesh (Istio)</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="yaml"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># virtual-service.yaml</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">apiVersion</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">networking.istio.io/v1alpha3</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">kind</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">VirtualService</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">metadata</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  name</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">user-service</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">spec</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  hosts</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  - </span><span style="color:#032F62;--shiki-dark:#9ECBFF">user-service</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">  http</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  - </span><span style="color:#22863A;--shiki-dark:#85E89D">match</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">headers</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        version</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">          exact</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">v2</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">    route</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">destination</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        host</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">user-service</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        subset</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">v2</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  - </span><span style="color:#22863A;--shiki-dark:#85E89D">route</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    - </span><span style="color:#22863A;--shiki-dark:#85E89D">destination</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        host</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">user-service</span></span>
<span class="line"><span style="color:#22863A;--shiki-dark:#85E89D">        subset</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">v1</span></span></code></pre>
<h2 id="monitoring-and-observability">Monitoring and Observability</h2>
<h3 id="distributed-tracing">Distributed Tracing</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> tracer</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> initTracer</span><span style="color:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  serviceName: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'user-service'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  reporter: {</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    logSpans: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">true</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    agentHost: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'jaeger-agent'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    agentPort: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">6832</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> span</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> tracer.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">startSpan</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'getUser'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">span.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">setTag</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'userId'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, userId);</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> user</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#D73A49;--shiki-dark:#F97583"> await</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> getUserFromDB</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(userId);</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">span.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">finish</span><span style="color:#24292E;--shiki-dark:#E1E4E8">();</span></span></code></pre>
<h3 id="metrics-collection">Metrics Collection</h3>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="javascript"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">const</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> client</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#D73A49;--shiki-dark:#F97583"> new</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> StatsD</span><span style="color:#24292E;--shiki-dark:#E1E4E8">({</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  host: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'statsd-agent'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  port: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">8125</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">client.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">increment</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'api.request.count'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">1</span><span style="color:#24292E;--shiki-dark:#E1E4E8">);</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">client.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">timing</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'api.response.time'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, responseTime);</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">client.</span><span style="color:#6F42C1;--shiki-dark:#B392F0">gauge</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'api.connections.active'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, activeConnections);</span></span></code></pre>
<h2 id="challenges-and-solutions">Challenges and Solutions</h2>
<h3 id="data-consistency">Data Consistency</h3>
<ul>
<li>Use saga patterns for distributed transactions</li>
<li>Implement eventual consistency</li>
<li>Consider using event sourcing</li>
</ul>
<h3 id="testing-complexity">Testing Complexity</h3>
<ul>
<li>Contract testing between services</li>
<li>Integration testing with test containers</li>
<li>Chaos engineering for resilience testing</li>
</ul>
<h3 id="security">Security</h3>
<ul>
<li>API authentication and authorization</li>
<li>Network security and service mesh</li>
<li>Data encryption in transit and at rest</li>
</ul>
<p>Microservices offer tremendous benefits but require careful planning and robust tooling. Start with a clear understanding of your domain and build incrementally.</p>`;
const frontmatter = { "author": "Rafi", "category": "Architecture", "date": "2024-06-01", "description": "Learn microservices architecture patterns, service decomposition strategies, and implementation best practices for scalable applications.", "priority": 10, "draft": false, "image": { "alt": "Blog post hero image", "src": "/images/blog/devops/23.Microservices_Architecture/23.Microservices_Architecture.webp" }, "layout": "../../../layouts/BlogPostLayout.astro", "tags": ["Microservices", "Architecture", "Scalability", "Distributed Systems"], "title": "Microservices Architecture: Design Patterns and Implementation" };
const file = "/home/krafi/web/krafi-site/src/pages/blog/devops/23.Microservices_Architecture.md";
const url = "/blog/devops/23.Microservices_Architecture";
function rawContent() {
  return "   \n            \n                      \n                  \n                                                                                                                                                      \n            \n            \n      \n                               \n                                                                                               \n                                             \n     \n                   \n                  \n                 \n                         \n                                                                       \n   \n\n# Microservices Architecture: Design Patterns and Implementation\n\nMicroservices have become the de facto standard for building scalable, maintainable applications. This comprehensive guide covers everything you need to know.\n\n## Understanding Microservices\n\nMicroservices are small, independently deployable services that work together to form a larger application. Each service owns its data and business logic.\n\n### Key Characteristics\n- **Single Responsibility**: Each service handles one business capability\n- **Independent Deployment**: Services can be deployed separately\n- **Technology Diversity**: Different services can use different technologies\n- **Fault Isolation**: Failures in one service don't cascade to others\n\n## Service Decomposition Strategies\n\n### Domain-Driven Design\n- Identify bounded contexts in your domain\n- Create services around these contexts\n- Ensure each service has a clear business purpose\n\n### Database per Service\n- Each service owns its database\n- No shared databases between services\n- Use API calls or messaging for communication\n\n## Common Architecture Patterns\n\n### API Gateway Pattern\n```javascript\n// API Gateway routes requests to appropriate services\napp.use('/api/users', userServiceRouter);\napp.use('/api/products', productServiceRouter);\napp.use('/api/orders', orderServiceRouter);\n```\n\n### Event-Driven Architecture\n```javascript\n// Publish events when state changes\nconst orderCreated = {\n  type: 'ORDER_CREATED',\n  orderId: '123',\n  userId: 'user456',\n  items: [...]\n};\n\n// Event bus forwards to interested services\neventBus.publish('orderCreated', orderCreated);\n```\n\n### Circuit Breaker Pattern\n```javascript\nclass CircuitBreaker {\n  constructor(options = {}) {\n    this.failureThreshold = options.failureThreshold || 5;\n    this.timeout = options.timeout || 60000;\n    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN\n  }\n\n  async call(fn) {\n    if (this.state === 'OPEN') {\n      if (this.shouldAttemptReset()) {\n        this.state = 'HALF_OPEN';\n      } else {\n        throw new Error('Circuit breaker is OPEN');\n      }\n    }\n\n    try {\n      const result = await fn();\n      this.onSuccess();\n      return result;\n    } catch (error) {\n      this.onFailure();\n      throw error;\n    }\n  }\n}\n```\n\n## Communication Patterns\n\n### Synchronous Communication\n```javascript\n// REST API calls\nconst user = await fetch('/api/users/123').then(res => res.json());\n\n// GraphQL\nconst query = `\n  query {\n    user(id: \"123\") {\n      name\n      email\n      orders {\n        total\n        items\n      }\n    }\n  }\n`;\n```\n\n### Asynchronous Communication\n```javascript\n// Message Queue (RabbitMQ, Apache Kafka)\nchannel.sendToQueue('order_created', \n  Buffer.from(JSON.stringify(orderData))\n);\n\n// Event Streaming\nawait kafkaProducer.send({\n  topic: 'user-events',\n  messages: [{ key: 'user123', value: userData }]\n});\n```\n\n## Data Management Strategies\n\n### Event Sourcing\n```javascript\n// Store events instead of current state\nconst events = [\n  { type: 'USER_CREATED', data: { userId: '123', name: 'John' } },\n  { type: 'USER_EMAIL_UPDATED', data: { userId: '123', email: 'new@email.com' } }\n];\n\n// Rebuild state from events\nconst userState = events.reduce((state, event) => {\n  switch (event.type) {\n    case 'USER_CREATED':\n      return { ...state, ...event.data };\n    case 'USER_EMAIL_UPDATED':\n      return { ...state, email: event.data.email };\n  }\n}, {});\n```\n\n### CQRS (Command Query Responsibility Segregation)\n```javascript\n// Write side - commands\nclass CreateUserCommand {\n  constructor(name, email) {\n    this.name = name;\n    this.email = email;\n  }\n}\n\n// Read side - queries\nclass GetUserQuery {\n  constructor(userId) {\n    this.userId = userId;\n  }\n}\n```\n\n## Service Discovery\n\n### Consul Example\n```javascript\n// Register service\nconsul.agent.service.register({\n  ID: 'user-service',\n  Name: 'user-service',\n  Address: 'localhost',\n  Port: 3001,\n  Check: {\n    HTTP: 'http://localhost:3001/health',\n    Interval: '10s'\n  }\n});\n\n// Discover service\nconst services = await consul.health.service('user-service', 'passing');\nconst service = services[0];\n```\n\n### Netflix Eureka\n```yaml\n# application.yml\neureka:\n  client:\n    service-url:\n      defaultZone: http://localhost:8761/eureka/\n  instance:\n    hostname: user-service\n    port: 3001\n```\n\n## Deployment Strategies\n\n### Container Orchestration (Kubernetes)\n```yaml\n# pod.yaml\napiVersion: v1\nkind: Pod\nmetadata:\n  name: user-service\nspec:\n  containers:\n  - name: user-service\n    image: user-service:latest\n    ports:\n    - containerPort: 3001\n    env:\n    - name: DATABASE_URL\n      valueFrom:\n        secretKeyRef:\n          name: db-secret\n          key: url\n```\n\n### Service Mesh (Istio)\n```yaml\n# virtual-service.yaml\napiVersion: networking.istio.io/v1alpha3\nkind: VirtualService\nmetadata:\n  name: user-service\nspec:\n  hosts:\n  - user-service\n  http:\n  - match:\n    - headers:\n        version:\n          exact: v2\n    route:\n    - destination:\n        host: user-service\n        subset: v2\n  - route:\n    - destination:\n        host: user-service\n        subset: v1\n```\n\n## Monitoring and Observability\n\n### Distributed Tracing\n```javascript\nconst tracer = initTracer({\n  serviceName: 'user-service',\n  reporter: {\n    logSpans: true,\n    agentHost: 'jaeger-agent',\n    agentPort: 6832,\n  },\n});\n\nconst span = tracer.startSpan('getUser');\nspan.setTag('userId', userId);\nconst user = await getUserFromDB(userId);\nspan.finish();\n```\n\n### Metrics Collection\n```javascript\nconst client = new StatsD({\n  host: 'statsd-agent',\n  port: 8125,\n});\n\nclient.increment('api.request.count', 1);\nclient.timing('api.response.time', responseTime);\nclient.gauge('api.connections.active', activeConnections);\n```\n\n## Challenges and Solutions\n\n### Data Consistency\n- Use saga patterns for distributed transactions\n- Implement eventual consistency\n- Consider using event sourcing\n\n### Testing Complexity\n- Contract testing between services\n- Integration testing with test containers\n- Chaos engineering for resilience testing\n\n### Security\n- API authentication and authorization\n- Network security and service mesh\n- Data encryption in transit and at rest\n\nMicroservices offer tremendous benefits but require careful planning and robust tooling. Start with a clear understanding of your domain and build incrementally.";
}
async function compiledContent() {
  return await html();
}
function getHeadings() {
  return [{ "depth": 1, "slug": "microservices-architecture-design-patterns-and-implementation", "text": "Microservices Architecture: Design Patterns and Implementation" }, { "depth": 2, "slug": "understanding-microservices", "text": "Understanding Microservices" }, { "depth": 3, "slug": "key-characteristics", "text": "Key Characteristics" }, { "depth": 2, "slug": "service-decomposition-strategies", "text": "Service Decomposition Strategies" }, { "depth": 3, "slug": "domain-driven-design", "text": "Domain-Driven Design" }, { "depth": 3, "slug": "database-per-service", "text": "Database per Service" }, { "depth": 2, "slug": "common-architecture-patterns", "text": "Common Architecture Patterns" }, { "depth": 3, "slug": "api-gateway-pattern", "text": "API Gateway Pattern" }, { "depth": 3, "slug": "event-driven-architecture", "text": "Event-Driven Architecture" }, { "depth": 3, "slug": "circuit-breaker-pattern", "text": "Circuit Breaker Pattern" }, { "depth": 2, "slug": "communication-patterns", "text": "Communication Patterns" }, { "depth": 3, "slug": "synchronous-communication", "text": "Synchronous Communication" }, { "depth": 3, "slug": "asynchronous-communication", "text": "Asynchronous Communication" }, { "depth": 2, "slug": "data-management-strategies", "text": "Data Management Strategies" }, { "depth": 3, "slug": "event-sourcing", "text": "Event Sourcing" }, { "depth": 3, "slug": "cqrs-command-query-responsibility-segregation", "text": "CQRS (Command Query Responsibility Segregation)" }, { "depth": 2, "slug": "service-discovery", "text": "Service Discovery" }, { "depth": 3, "slug": "consul-example", "text": "Consul Example" }, { "depth": 3, "slug": "netflix-eureka", "text": "Netflix Eureka" }, { "depth": 2, "slug": "deployment-strategies", "text": "Deployment Strategies" }, { "depth": 3, "slug": "container-orchestration-kubernetes", "text": "Container Orchestration (Kubernetes)" }, { "depth": 3, "slug": "service-mesh-istio", "text": "Service Mesh (Istio)" }, { "depth": 2, "slug": "monitoring-and-observability", "text": "Monitoring and Observability" }, { "depth": 3, "slug": "distributed-tracing", "text": "Distributed Tracing" }, { "depth": 3, "slug": "metrics-collection", "text": "Metrics Collection" }, { "depth": 2, "slug": "challenges-and-solutions", "text": "Challenges and Solutions" }, { "depth": 3, "slug": "data-consistency", "text": "Data Consistency" }, { "depth": 3, "slug": "testing-complexity", "text": "Testing Complexity" }, { "depth": 3, "slug": "security", "text": "Security" }];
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
const __vite_glob_0_13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
  __vite_glob_0_13 as _
};
