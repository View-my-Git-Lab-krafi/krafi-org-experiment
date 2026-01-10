var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate, al as unescapeHTML } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$BlogPostLayout } from "./BlogPostLayout_DOsN5Gsf.mjs";
const html = () => `<h2 id="turbocharge-llama-fine-tuning-with-tuna-asyncio-a-no-code-solution">Turbocharge LLaMA Fine-Tuning with Tuna-Asyncio: A No-Code Solution</h2>
<h3 id="introduction">Introduction</h3>
<p>I was very excited to create my own AI model that I can train with my information data, and the AI will understand me and what I am trying to think or do. It will be like the most powerful assistant in the world. So, I started researching about it and I figured out that creating a custom dataset is the most important part for training AI, or as you can call it, Fine-Tuning.</p>
<p>Now, the question comes: how would the dataset look? Very simple - just one line of question and one line of answer. Creating this kind of dataset from a large data is a very big challenge.</p>
<div class="callout info">
  <h4>🤖 Why Fine-Tuning Matters</h4>
  <p>Fine-tuning allows you to adapt pre-trained models like LLaMA to your specific use case, domain, or style. Instead of training from scratch (which requires massive datasets and computational resources), you can leverage existing knowledge and customize it for your needs.</p>
</div>
<p>Therefore, let me introduce Tuna-asyncio solution.</p>
<p>But first, let me sum up: Fine-tuning large language models (LLMs) like LLaMA can be a complex and resource-intensive process. However, with the introduction of <strong>Tuna-Asyncio with LLaMA</strong>, generating synthetic fine-tuning datasets has never been easier. This no-code tool enables anyone, regardless of technical expertise, to create high-quality training data for LLaMA models.</p>
<h3 id="what-is-tuna-asyncio-with-llama">What is Tuna-Asyncio with LLaMA?</h3>
<div class="callout tip">
  <h4>💡 Key Innovation</h4>
  <p>Tuna-Asyncio solves the biggest bottleneck in fine-tuning: dataset creation. Instead of manually creating question-answer pairs, the tool automatically generates them from your existing data using local LLaMA models.</p>
</div>
<h4 id="1-prepare-your-data">1. Prepare Your Data</h4>
<p>Tuna-Asyncio with LLaMA is a Python-based tool. You have to input <code>chunk.csv</code> where each line will be a chunk of data. It will send it to a local LLaMA model and append to <code>output.csv</code> - what will it append? Question and answer pairs that form your dataset.</p>
<div class="callout warning">
  <h4>⚠️ Data Format Requirements</h4>
  <p>Your input CSV file should contain plain text data, with each row representing one text chunk. The tool will process this text and generate appropriate question-answer pairs.</p>
</div>
<p>Here’s a sample of what your input data should look like:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="csv"><code><span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">content</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">"The weather today is sunny and warm. People are enjoying outdoor activities in the park."</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">"Machine learning is a subset of artificial intelligence that focuses on algorithms."</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">"Python is a versatile programming language used in web development, data science, and automation."</span></span></code></pre>
<h4 id="2-generate-prompt-completion-pairs">2. Generate Prompt-Completion Pairs</h4>
<p>After preparing your data, run the <code>main.py</code> script. This script processes the <code>chunk.csv</code> file and generates a JSON file, <code>output_alpaca.json</code>, in the Alpaca format. This file contains the prompt-completion pairs needed for fine-tuning your LLaMA model.</p>
<div class="callout success">
  <h4>✅ Alpaca Format Benefits</h4>
  <p>The Alpaca format is widely supported by most fine-tuning frameworks, making your generated dataset compatible with tools like LLaMA-Factory, Alpaca-LoRA, and others.</p>
</div>
<p>Here’s the core processing logic:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> asyncio</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> pandas </span><span style="color:#D73A49;--shiki-dark:#F97583">as</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> pd</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> json</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">from</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> llama_cpp </span><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> Llama</span></span>
<span class="line"></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">class</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> TunaAsyncioProcessor</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    def</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> __init__</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self, model_path, chunk_csv_path, output_json_path):</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.model </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> Llama(model_path)</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.chunk_csv </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> chunk_csv_path</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.output_json </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> output_json_path</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    async</span><span style="color:#D73A49;--shiki-dark:#F97583"> def</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> process_chunks</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self):</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        """Process all chunks and generate Q&#x26;A pairs"""</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        df </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> pd.read_csv(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.chunk_csv)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        dataset </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> []</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        for</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> index, row </span><span style="color:#D73A49;--shiki-dark:#F97583">in</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> df.iterrows():</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            content </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> row[</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'content'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            qa_pair </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#D73A49;--shiki-dark:#F97583"> await</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.generate_qa_pair(content)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            dataset.append(qa_pair)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            </span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">        # Save in Alpaca format</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.save_alpaca_format(dataset)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    async</span><span style="color:#D73A49;--shiki-dark:#F97583"> def</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> generate_qa_pair</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self, content):</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        """Generate a question-answer pair from content"""</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        prompt </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#D73A49;--shiki-dark:#F97583"> f</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"""</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        Create a question and answer pair from this text:</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        Text: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">{</span><span style="color:#24292E;--shiki-dark:#E1E4E8">content</span><span style="color:#005CC5;--shiki-dark:#79B8FF">}</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        </span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        Format:</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        Question: [Your question here]</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        Answer: [Your answer here]</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        """</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        response </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.model(prompt, </span><span style="color:#E36209;--shiki-dark:#FFAB70">max_tokens</span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF">200</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#E36209;--shiki-dark:#FFAB70">temperature</span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF">0.7</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        return</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.parse_response(response[</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'choices'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">][</span><span style="color:#005CC5;--shiki-dark:#79B8FF">0</span><span style="color:#24292E;--shiki-dark:#E1E4E8">][</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'text'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">])</span></span></code></pre>
<h3 id="how-to-use-tuna-asyncio-dataset-to-fine-tuning-llama">How to Use Tuna-Asyncio Dataset to Fine-Tuning LLaMA</h3>
<p>So great! Your dataset is ready. Now let’s talk about using this dataset to Fine-Tune LLaMA. First question: Do you have a powerful GPU with minimum of 16GB GPU VRAM? If you don’t, you should use Google Colab because it offers a free limited powerful GPU.</p>
<div class="callout info">
  <h4>🚀 Repository Access</h4>
  <p>Get the complete Tuna-Asyncio implementation at: <a href="https://gitlab.com/krafi/tuna-asyncio-with-llama" target="_blank">GitLab Repository</a></p>
</div>
<h4 id="3-fine-tuning-on-google-colab">3. Fine-Tuning on Google Colab</h4>
<p>Google Colab provides an excellent environment for fine-tuning LLaMA models without requiring expensive hardware:</p>
<ol>
<li>
<p>Open the <a href="https://colab.research.google.com/drive/1eRTPn37ltBbYsISy9Aw2NuI2Aq5CQrD9?usp=sharing">Google Colab link</a></p>
</li>
<li>
<p>Upload your <code>output_alpaca.json</code> file to the <code>LLaMA-Factory/data</code> directory in the Colab file manager</p>
</li>
<li>
<p>Modify the <code>identity.json</code> file in the same directory to include the path to your <code>output_alpaca.json</code> file:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="json"><code><span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">{</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">  "identity"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    "file_name"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"identity.json"</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">  "alpaca_en_demo"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    "file_name"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"alpaca_en_demo.json"</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">  "output_alpaca"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    "file_name"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"output_alpaca.json"</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  },</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">  "alpaca_zh_demo"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: {</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    "file_name"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">"alpaca_zh_demo.json"</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">  }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">}</span></span></code></pre>
</li>
<li>
<p>Continue running the remaining cells in the notebook to complete the fine-tuning process. You can skip the “Fine-tune model via LLaMA Board” section if you don’t need a web interface.</p>
</li>
</ol>
<div class="callout warning">
  <h4>⚠️ Resource Management</h4>
  <p>Google Colab has usage limits. For extensive fine-tuning, consider using paid Colab Pro or setting up your own GPU instance with services like AWS, GCP, or Azure.</p>
</div>
<h3 id="dataset-quality-optimization">Dataset Quality Optimization</h3>
<p>To ensure high-quality synthetic data generation, consider these optimization strategies:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Enhanced prompt engineering for better Q&#x26;A generation</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">ENHANCED_PROMPT_TEMPLATE</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> """</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">You are a helpful assistant. Create a high-quality question-answer pair from the given text.</span></span>
<span class="line"></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">Requirements:</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">1. The question should be clear and specific</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">2. The answer should be informative and accurate</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">3. Include relevant details from the text</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">4. Make it conversational and engaging</span></span>
<span class="line"></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">Text: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">{content}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">Generate a question-answer pair in this exact format:</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">Question: [Your question here]</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">Answer: [Your detailed answer here]</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">"""</span></span>
<span class="line"></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">class</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> QualityOptimizer</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    def</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> __init__</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self):</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.temperature </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 0.7</span><span style="color:#6A737D;--shiki-dark:#6A737D">  # Balance creativity and consistency</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.max_tokens </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 300</span><span style="color:#6A737D;--shiki-dark:#6A737D">   # Allow detailed responses</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    def</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> validate_qa_pair</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self, qa_pair):</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        """Validate generated Q&#x26;A pair quality"""</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        question </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> qa_pair.get(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'instruction'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">''</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        answer </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> qa_pair.get(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'output'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">''</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        quality_score </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 0</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">        # Check question quality</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        if</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> len</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(question) </span><span style="color:#D73A49;--shiki-dark:#F97583">></span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 10</span><span style="color:#D73A49;--shiki-dark:#F97583"> and</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> '?'</span><span style="color:#D73A49;--shiki-dark:#F97583"> in</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> question:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            quality_score </span><span style="color:#D73A49;--shiki-dark:#F97583">+=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 25</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            </span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">        # Check answer quality</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        if</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> len</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(answer) </span><span style="color:#D73A49;--shiki-dark:#F97583">></span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 50</span><span style="color:#D73A49;--shiki-dark:#F97583"> and</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> answer.count(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'.'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">) </span><span style="color:#D73A49;--shiki-dark:#F97583">>=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 2</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            quality_score </span><span style="color:#D73A49;--shiki-dark:#F97583">+=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 25</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            </span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">        # Check relevance (basic keyword matching)</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        if</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.check_relevance(question, answer):</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            quality_score </span><span style="color:#D73A49;--shiki-dark:#F97583">+=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 25</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            </span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">        # Check completeness</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        if</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.check_completeness(answer):</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            quality_score </span><span style="color:#D73A49;--shiki-dark:#F97583">+=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 25</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            </span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        return</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> quality_score </span><span style="color:#D73A49;--shiki-dark:#F97583">>=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 75</span><span style="color:#6A737D;--shiki-dark:#6A737D">  # 75% threshold for quality</span></span></code></pre>
<h3 id="performance-monitoring-and-troubleshooting">Performance Monitoring and Troubleshooting</h3>
<div class="callout error">
  <h4>❌ Common Issues and Solutions</h4>
  <ul>
    <li><strong>Slow generation:</strong> Reduce batch size or use a smaller LLaMA model</li>
    <li><strong>Poor quality output:</strong> Adjust temperature and improve prompt engineering</li>
    <li><strong>Memory errors:</strong> Process data in smaller chunks or use gradient checkpointing</li>
    <li><strong>Format inconsistencies:</strong> Implement strict parsing and validation</li>
  </ul>
</div>
<h3 id="benefits-of-using-tuna-asyncio-with-llama">Benefits of Using Tuna-Asyncio with LLaMA</h3>
<div class="callout success">
  <h4>🎯 Key Advantages</h4>
  <ul>
    <li><strong>Speed and Efficiency:</strong> Quickly generate large volumes of training data with minimal effort</li>
    <li><strong>User-Friendly:</strong> Ideal for users with limited technical expertise</li>
    <li><strong>Customizable:</strong> Fine-tune LLaMA models on datasets tailored to your specific needs</li>
    <li><strong>Cost-Effective:</strong> Reduces the need for manual data annotation</li>
    <li><strong>Scalable:</strong> Can process thousands of text chunks automatically</li>
  </ul>
</div>
<h3 id="advanced-usage-tips">Advanced Usage Tips</h3>
<ol>
<li><strong>Data Preprocessing</strong>: Clean and normalize your input text for better results</li>
<li><strong>Model Selection</strong>: Use larger LLaMA models (13B, 30B) for higher quality generation</li>
<li><strong>Prompt Engineering</strong>: Experiment with different prompt templates for domain-specific content</li>
<li><strong>Quality Control</strong>: Implement validation checks to ensure generated pairs meet quality standards</li>
<li><strong>Iterative Improvement</strong>: Use feedback loops to refine your dataset generation process</li>
</ol>
<h3 id="conclusion">Conclusion</h3>
<p>Tuna-Asyncio with LLaMA is a game-changer for anyone looking to fine-tune LLaMA models. This tool simplifies the process of creating high-quality, synthetic fine-tuning datasets, making it accessible to a broader audience. Whether you’re an AI researcher or a developer, Tuna-Asyncio with LLaMA will help you take your LLaMA models to the next level.</p>
<div class="callout note">
  <h4>📝 Next Steps</h4>
  <p>Ready to get started? Here's your action plan:</p>
  <ol>
    <li>Download the Tuna-Asyncio repository from GitLab</li>
    <li>Prepare your source data in CSV format</li>
    <li>Run the dataset generation process</li>
    <li>Upload your generated dataset to Google Colab</li>
    <li>Fine-tune your LLaMA model</li>
    <li>Test and iterate on your results</li>
  </ol>
</div>
<hr>
<p><strong>Repository:</strong> <a href="https://gitlab.com/krafi/tuna-asyncio-with-llama">https://gitlab.com/krafi/tuna-asyncio-with-llama</a></p>
<h3 id="related-ai--machine-learning-projects">Related AI &#x26; Machine Learning Projects</h3>
<p>If you’re working with AI and machine learning, you might also find these helpful:</p>
<ul>
<li><strong><a href="/blog/9">WhisperWeb: Audio Transcription</a></strong> - Another AI tool for processing audio content</li>
<li><strong><a href="/blog/6">ChatGPT on Linux Terminal</a></strong> - Integrate AI assistance into your development workflow</li>
<li><strong><a href="/blog/11">Screenshot2Translate</a></strong> - AI-powered OCR and translation tool</li>
</ul>
<h3 id="python-development-resources">Python Development Resources</h3>
<ul>
<li><strong><a href="/blog/1">Type Tiles Game</a></strong> - Python game development with Pygame</li>
<li><strong><a href="/blog/4">Unsplash Wallpaper Changer</a></strong> - Python automation scripts</li>
<li><strong><a href="/blog/7">Git-Backed Diary</a></strong> - Python application with encryption features</li>
</ul>`;
const frontmatter = { "author": "Rafi", "category": "AI & Machine Learning", "date": "2023-06-18T00:00:00.000Z", "description": "Learn how to quickly generate synthetic fine-tuning datasets for LLaMA models using Tuna-Asyncio, a no-code tool that simplifies the process for everyone.", "priority": 10, "difficulty": "Advanced", "draft": false, "image": { "alt": "Blog post hero image", "src": "/images/blog/ai_ml/10.Tuna-Asyncio_Fine_Tuning_Llama/10.Tuna-Asyncio_Fine_Tuning_Llama.webp" }, "layout": "../../../layouts/BlogPostLayout.astro", "prerequisites": ["Understanding of large language models and fine-tuning", "Basic knowledge of Python and async programming", "Familiarity with machine learning datasets", "GPU access (recommended 16GB+ VRAM)"], "quiz": { "description": "Test your knowledge about LLaMA fine-tuning, synthetic datasets, and Tuna-Asyncio", "questions": [{ "o": ["To make the model run faster", "To adapt the model to specific tasks or domains*", "To increase the model size", "To reduce training costs"], "q": "What is the primary purpose of fine-tuning a language model like LLaMA?" }, { "o": ["Question and answer pairs*", "Multiple choice questions only", "Free-form text paragraphs", "Image and caption pairs"], "q": "What format does a fine-tuning dataset typically use?" }, { "o": ["A new neural network architecture", "A no-code solution for generating synthetic datasets*", "A training optimization algorithm", "A model evaluation framework"], "q": "What does Tuna-Asyncio provide for LLaMA fine-tuning?" }, { "o": ["They require less computational power", "They can be generated quickly and at scale*", "They eliminate the need for GPUs", "They work without any training data"], "q": "What is a key benefit of using synthetic datasets?" }, { "o": ["8GB", "12GB", "16GB+*", "32GB only"], "q": "What is the recommended VRAM for optimal performance in LLaMA fine-tuning?" }, { "o": ["Object-oriented programming", "Functional programming", "Asynchronous programming*", "Procedural programming"], "q": "What programming paradigm does Asyncio relate to?" }, { "o": ["Data storage limitations", "Converting large data into question-answer format*", "Network bandwidth issues", "Model inference speed"], "q": "What is the main challenge mentioned in creating datasets from large data?" }, { "o": ["A coding assistant", "A general-purpose AI assistant*", "A mathematical solver", "A translation tool"], "q": "What type of assistant does the author want to create through fine-tuning?" }, { "o": ["Advanced calculus", "Machine learning datasets familiarity*", "Blockchain knowledge", "Web development skills"], "q": "What is a prerequisite for understanding Tuna-Asyncio?" }, { "o": ["It requires no programming at all", "It provides a visual interface for dataset generation*", "It eliminates all coding requirements", "It only works with pre-written code"], "q": "What makes Tuna-Asyncio a no-code solution?" }], "title": "LLaMA Fine-Tuning with Tuna-Asyncio Quiz" }, "tags": ["Python", "LLaMA", "Fine-Tuning", "Synthetic Datasets", "AI Tools", "AI"], "title": "Turbocharge LLaMA Fine-Tuning with Tuna-Asyncio: A No-Code Solution" };
const file = "/home/krafi/web/krafi-site/src/pages/blog/ai_ml/10.Tuna-Asyncio_Fine_Tuning_Llama.md";
const url = "/blog/ai_ml/10.Tuna-Asyncio_Fine_Tuning_Llama";
function rawContent() {
  return '   \n            \n                               \n                          \n                                                                                                                                                                       \n            \n                    \n            \n      \n                               \n                                                                                                      \n                                             \n              \n                                                            \n                                                     \n                                                \n                                         \n     \n                                                                                                  \n              \n            \n                                          \n                                                              \n                                        \n                                      \n                                                                                    \n            \n                                        \n                                            \n                                       \n                                     \n                                                                  \n            \n                                               \n                                                                   \n                                               \n                                          \n                                                                  \n            \n                                                   \n                                                         \n                                              \n                                                 \n                                                               \n            \n                 \n                  \n                    \n                       \n                                                                                       \n            \n                                         \n                                    \n                                       \n                                    \n                                                              \n            \n                                      \n                                                                \n                                      \n                                   \n                                                                                       \n            \n                                \n                                             \n                                   \n                                \n                                                                                       \n            \n                               \n                                                    \n                                  \n                                    \n                                                                   \n            \n                                               \n                                                                    \n                                                   \n                                                 \n                                                        \n                                                   \n     \n            \n           \n                 \n                        \n              \n        \n                                                                            \n   \n\n## Turbocharge LLaMA Fine-Tuning with Tuna-Asyncio: A No-Code Solution\n\n### Introduction\n\nI was very excited to create my own AI model that I can train with my information data, and the AI will understand me and what I am trying to think or do. It will be like the most powerful assistant in the world. So, I started researching about it and I figured out that creating a custom dataset is the most important part for training AI, or as you can call it, Fine-Tuning.\n\nNow, the question comes: how would the dataset look? Very simple - just one line of question and one line of answer. Creating this kind of dataset from a large data is a very big challenge.\n\n<div class="callout info">\n  <h4>🤖 Why Fine-Tuning Matters</h4>\n  <p>Fine-tuning allows you to adapt pre-trained models like LLaMA to your specific use case, domain, or style. Instead of training from scratch (which requires massive datasets and computational resources), you can leverage existing knowledge and customize it for your needs.</p>\n</div>\n\nTherefore, let me introduce Tuna-asyncio solution.\n\nBut first, let me sum up: Fine-tuning large language models (LLMs) like LLaMA can be a complex and resource-intensive process. However, with the introduction of **Tuna-Asyncio with LLaMA**, generating synthetic fine-tuning datasets has never been easier. This no-code tool enables anyone, regardless of technical expertise, to create high-quality training data for LLaMA models.\n\n### What is Tuna-Asyncio with LLaMA?\n\n<div class="callout tip">\n  <h4>💡 Key Innovation</h4>\n  <p>Tuna-Asyncio solves the biggest bottleneck in fine-tuning: dataset creation. Instead of manually creating question-answer pairs, the tool automatically generates them from your existing data using local LLaMA models.</p>\n</div>\n\n#### 1. Prepare Your Data\n\nTuna-Asyncio with LLaMA is a Python-based tool. You have to input `chunk.csv` where each line will be a chunk of data. It will send it to a local LLaMA model and append to `output.csv` - what will it append? Question and answer pairs that form your dataset.\n\n<div class="callout warning">\n  <h4>⚠️ Data Format Requirements</h4>\n  <p>Your input CSV file should contain plain text data, with each row representing one text chunk. The tool will process this text and generate appropriate question-answer pairs.</p>\n</div>\n\nHere\'s a sample of what your input data should look like:\n\n```csv\ncontent\n"The weather today is sunny and warm. People are enjoying outdoor activities in the park."\n"Machine learning is a subset of artificial intelligence that focuses on algorithms."\n"Python is a versatile programming language used in web development, data science, and automation."\n```\n\n#### 2. Generate Prompt-Completion Pairs\n\nAfter preparing your data, run the `main.py` script. This script processes the `chunk.csv` file and generates a JSON file, `output_alpaca.json`, in the Alpaca format. This file contains the prompt-completion pairs needed for fine-tuning your LLaMA model.\n\n<div class="callout success">\n  <h4>✅ Alpaca Format Benefits</h4>\n  <p>The Alpaca format is widely supported by most fine-tuning frameworks, making your generated dataset compatible with tools like LLaMA-Factory, Alpaca-LoRA, and others.</p>\n</div>\n\nHere\'s the core processing logic:\n\n```python\nimport asyncio\nimport pandas as pd\nimport json\nfrom llama_cpp import Llama\n\nclass TunaAsyncioProcessor:\n    def __init__(self, model_path, chunk_csv_path, output_json_path):\n        self.model = Llama(model_path)\n        self.chunk_csv = chunk_csv_path\n        self.output_json = output_json_path\n        \n    async def process_chunks(self):\n        """Process all chunks and generate Q&A pairs"""\n        df = pd.read_csv(self.chunk_csv)\n        dataset = []\n        \n        for index, row in df.iterrows():\n            content = row[\'content\']\n            qa_pair = await self.generate_qa_pair(content)\n            dataset.append(qa_pair)\n            \n        # Save in Alpaca format\n        self.save_alpaca_format(dataset)\n        \n    async def generate_qa_pair(self, content):\n        """Generate a question-answer pair from content"""\n        prompt = f"""\n        Create a question and answer pair from this text:\n        Text: {content}\n        \n        Format:\n        Question: [Your question here]\n        Answer: [Your answer here]\n        """\n        \n        response = self.model(prompt, max_tokens=200, temperature=0.7)\n        return self.parse_response(response[\'choices\'][0][\'text\'])\n```\n\n### How to Use Tuna-Asyncio Dataset to Fine-Tuning LLaMA\n\nSo great! Your dataset is ready. Now let\'s talk about using this dataset to Fine-Tune LLaMA. First question: Do you have a powerful GPU with minimum of 16GB GPU VRAM? If you don\'t, you should use Google Colab because it offers a free limited powerful GPU.\n\n<div class="callout info">\n  <h4>🚀 Repository Access</h4>\n  <p>Get the complete Tuna-Asyncio implementation at: <a href="https://gitlab.com/krafi/tuna-asyncio-with-llama" target="_blank">GitLab Repository</a></p>\n</div>\n\n#### 3. Fine-Tuning on Google Colab\n\nGoogle Colab provides an excellent environment for fine-tuning LLaMA models without requiring expensive hardware:\n\n1. Open the [Google Colab link](https://colab.research.google.com/drive/1eRTPn37ltBbYsISy9Aw2NuI2Aq5CQrD9?usp=sharing)\n2. Upload your `output_alpaca.json` file to the `LLaMA-Factory/data` directory in the Colab file manager\n3. Modify the `identity.json` file in the same directory to include the path to your `output_alpaca.json` file:\n\n   ```json\n   {\n     "identity": {\n       "file_name": "identity.json"\n     },\n     "alpaca_en_demo": {\n       "file_name": "alpaca_en_demo.json"\n     },\n     "output_alpaca": {\n       "file_name": "output_alpaca.json"\n     },\n     "alpaca_zh_demo": {\n       "file_name": "alpaca_zh_demo.json"\n     }\n   }\n   ```\n\n4. Continue running the remaining cells in the notebook to complete the fine-tuning process. You can skip the "Fine-tune model via LLaMA Board" section if you don\'t need a web interface.\n\n<div class="callout warning">\n  <h4>⚠️ Resource Management</h4>\n  <p>Google Colab has usage limits. For extensive fine-tuning, consider using paid Colab Pro or setting up your own GPU instance with services like AWS, GCP, or Azure.</p>\n</div>\n\n### Dataset Quality Optimization\n\nTo ensure high-quality synthetic data generation, consider these optimization strategies:\n\n```python\n# Enhanced prompt engineering for better Q&A generation\nENHANCED_PROMPT_TEMPLATE = """\nYou are a helpful assistant. Create a high-quality question-answer pair from the given text.\n\nRequirements:\n1. The question should be clear and specific\n2. The answer should be informative and accurate\n3. Include relevant details from the text\n4. Make it conversational and engaging\n\nText: {content}\n\nGenerate a question-answer pair in this exact format:\nQuestion: [Your question here]\nAnswer: [Your detailed answer here]\n"""\n\nclass QualityOptimizer:\n    def __init__(self):\n        self.temperature = 0.7  # Balance creativity and consistency\n        self.max_tokens = 300   # Allow detailed responses\n        \n    def validate_qa_pair(self, qa_pair):\n        """Validate generated Q&A pair quality"""\n        question = qa_pair.get(\'instruction\', \'\')\n        answer = qa_pair.get(\'output\', \'\')\n        \n        quality_score = 0\n        \n        # Check question quality\n        if len(question) > 10 and \'?\' in question:\n            quality_score += 25\n            \n        # Check answer quality\n        if len(answer) > 50 and answer.count(\'.\') >= 2:\n            quality_score += 25\n            \n        # Check relevance (basic keyword matching)\n        if self.check_relevance(question, answer):\n            quality_score += 25\n            \n        # Check completeness\n        if self.check_completeness(answer):\n            quality_score += 25\n            \n        return quality_score >= 75  # 75% threshold for quality\n```\n\n### Performance Monitoring and Troubleshooting\n\n<div class="callout error">\n  <h4>❌ Common Issues and Solutions</h4>\n  <ul>\n    <li><strong>Slow generation:</strong> Reduce batch size or use a smaller LLaMA model</li>\n    <li><strong>Poor quality output:</strong> Adjust temperature and improve prompt engineering</li>\n    <li><strong>Memory errors:</strong> Process data in smaller chunks or use gradient checkpointing</li>\n    <li><strong>Format inconsistencies:</strong> Implement strict parsing and validation</li>\n  </ul>\n</div>\n\n### Benefits of Using Tuna-Asyncio with LLaMA\n\n<div class="callout success">\n  <h4>🎯 Key Advantages</h4>\n  <ul>\n    <li><strong>Speed and Efficiency:</strong> Quickly generate large volumes of training data with minimal effort</li>\n    <li><strong>User-Friendly:</strong> Ideal for users with limited technical expertise</li>\n    <li><strong>Customizable:</strong> Fine-tune LLaMA models on datasets tailored to your specific needs</li>\n    <li><strong>Cost-Effective:</strong> Reduces the need for manual data annotation</li>\n    <li><strong>Scalable:</strong> Can process thousands of text chunks automatically</li>\n  </ul>\n</div>\n\n### Advanced Usage Tips\n\n1. **Data Preprocessing**: Clean and normalize your input text for better results\n2. **Model Selection**: Use larger LLaMA models (13B, 30B) for higher quality generation\n3. **Prompt Engineering**: Experiment with different prompt templates for domain-specific content\n4. **Quality Control**: Implement validation checks to ensure generated pairs meet quality standards\n5. **Iterative Improvement**: Use feedback loops to refine your dataset generation process\n\n### Conclusion\n\nTuna-Asyncio with LLaMA is a game-changer for anyone looking to fine-tune LLaMA models. This tool simplifies the process of creating high-quality, synthetic fine-tuning datasets, making it accessible to a broader audience. Whether you\'re an AI researcher or a developer, Tuna-Asyncio with LLaMA will help you take your LLaMA models to the next level.\n\n<div class="callout note">\n  <h4>📝 Next Steps</h4>\n  <p>Ready to get started? Here\'s your action plan:</p>\n  <ol>\n    <li>Download the Tuna-Asyncio repository from GitLab</li>\n    <li>Prepare your source data in CSV format</li>\n    <li>Run the dataset generation process</li>\n    <li>Upload your generated dataset to Google Colab</li>\n    <li>Fine-tune your LLaMA model</li>\n    <li>Test and iterate on your results</li>\n  </ol>\n</div>\n\n---\n\n**Repository:** https://gitlab.com/krafi/tuna-asyncio-with-llama\n\n### Related AI & Machine Learning Projects\n\nIf you\'re working with AI and machine learning, you might also find these helpful:\n\n- **[WhisperWeb: Audio Transcription](/blog/9)** - Another AI tool for processing audio content\n- **[ChatGPT on Linux Terminal](/blog/6)** - Integrate AI assistance into your development workflow\n- **[Screenshot2Translate](/blog/11)** - AI-powered OCR and translation tool\n\n### Python Development Resources\n\n- **[Type Tiles Game](/blog/1)** - Python game development with Pygame\n- **[Unsplash Wallpaper Changer](/blog/4)** - Python automation scripts\n- **[Git-Backed Diary](/blog/7)** - Python application with encryption features\n';
}
async function compiledContent() {
  return await html();
}
function getHeadings() {
  return [{ "depth": 2, "slug": "turbocharge-llama-fine-tuning-with-tuna-asyncio-a-no-code-solution", "text": "Turbocharge LLaMA Fine-Tuning with Tuna-Asyncio: A No-Code Solution" }, { "depth": 3, "slug": "introduction", "text": "Introduction" }, { "depth": 3, "slug": "what-is-tuna-asyncio-with-llama", "text": "What is Tuna-Asyncio with LLaMA?" }, { "depth": 4, "slug": "1-prepare-your-data", "text": "1. Prepare Your Data" }, { "depth": 4, "slug": "2-generate-prompt-completion-pairs", "text": "2. Generate Prompt-Completion Pairs" }, { "depth": 3, "slug": "how-to-use-tuna-asyncio-dataset-to-fine-tuning-llama", "text": "How to Use Tuna-Asyncio Dataset to Fine-Tuning LLaMA" }, { "depth": 4, "slug": "3-fine-tuning-on-google-colab", "text": "3. Fine-Tuning on Google Colab" }, { "depth": 3, "slug": "dataset-quality-optimization", "text": "Dataset Quality Optimization" }, { "depth": 3, "slug": "performance-monitoring-and-troubleshooting", "text": "Performance Monitoring and Troubleshooting" }, { "depth": 3, "slug": "benefits-of-using-tuna-asyncio-with-llama", "text": "Benefits of Using Tuna-Asyncio with LLaMA" }, { "depth": 3, "slug": "advanced-usage-tips", "text": "Advanced Usage Tips" }, { "depth": 3, "slug": "conclusion", "text": "Conclusion" }, { "depth": 3, "slug": "related-ai--machine-learning-projects", "text": "Related AI & Machine Learning Projects" }, { "depth": 3, "slug": "python-development-resources", "text": "Python Development Resources" }];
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
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
  __vite_glob_0_0 as _
};
