var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate, al as unescapeHTML } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$BlogPostLayout } from "./BlogPostLayout_DOsN5Gsf.mjs";
const html = () => `<h2 id="introduction-to-type-tiles-game">Introduction to Type Tiles Game</h2>
<p>I created a typing game inspired by the popular Piano Tiles game, but instead of tapping tiles, players type letters as they appear. This game helps improve typing speed and accuracy while providing an entertaining experience.</p>
<div class="callout info">
  <h4>🎮 Game Features</h4>
  <p>Type Tiles includes several exciting features:</p>
  <ul>
    <li>Real-time WPM (Words Per Minute) tracking</li>
    <li>Multiple difficulty levels</li>
    <li>English subtitle typing support</li>
    <li>Music and speech integration</li>
    <li>High score system</li>
  </ul>
</div>
<h2 id="getting-started-with-the-game">Getting Started with the Game</h2>
<h3 id="installation-requirements">Installation Requirements</h3>
<p>Before you start playing, make sure you have the following installed:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="bash"><code><span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Install PySide6 for GUI framework</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">pip</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> install</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> PySide6</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Install pygame for audio support</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">pip</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> install</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> pygame</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D"># Install requests for YouTube integration</span></span>
<span class="line"><span style="color:#6F42C1;--shiki-dark:#B392F0">pip</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> install</span><span style="color:#032F62;--shiki-dark:#9ECBFF"> requests</span></span></code></pre>
<div class="callout warning">
  <h4>⚠️ System Requirements</h4>
  <p>This game requires Python 3.8+ and works best on Windows, macOS, and Linux systems with at least 4GB of RAM.</p>
</div>
<h2 id="core-game-mechanics">Core Game Mechanics</h2>
<h3 id="basic-game-loop">Basic Game Loop</h3>
<p>The game operates on a simple but effective game loop:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> sys</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">from</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> PySide6.QtWidgets </span><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> QApplication, QMainWindow</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">from</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> PySide6.QtCore </span><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> QTimer, Qt</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">from</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> PySide6.QtGui </span><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> QPainter, QColor</span></span>
<span class="line"></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">class</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> TypeTilesGame</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#6F42C1;--shiki-dark:#B392F0">QMainWindow</span><span style="color:#24292E;--shiki-dark:#E1E4E8">):</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    def</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> __init__</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self):</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        super</span><span style="color:#24292E;--shiki-dark:#E1E4E8">().</span><span style="color:#005CC5;--shiki-dark:#79B8FF">__init__</span><span style="color:#24292E;--shiki-dark:#E1E4E8">()</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.init_ui()</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.game_timer </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> QTimer()</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.game_timer.timeout.connect(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.update_game)</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.game_timer.start(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">16</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)  </span><span style="color:#6A737D;--shiki-dark:#6A737D"># ~60 FPS</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    def</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> init_ui</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self):</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.setWindowTitle(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">"Type Tiles"</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.setGeometry(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">100</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">100</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">800</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#005CC5;--shiki-dark:#79B8FF">600</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.show()</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    def</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> update_game</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self):</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.update()  </span><span style="color:#6A737D;--shiki-dark:#6A737D"># Trigger paint event</span></span></code></pre>
<h3 id="typing-detection-system">Typing Detection System</h3>
<p>The core typing mechanism uses PySide6’s key press events:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">def</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> keyPressEvent</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self, event):</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    key </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> event.key()</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    </span></span>
<span class="line"><span style="color:#6A737D;--shiki-dark:#6A737D">    # Check if pressed key matches expected tile</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    if</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> key </span><span style="color:#D73A49;--shiki-dark:#F97583">==</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> Qt.Key_A:</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.handle_tile_press(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'a'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    elif</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> key </span><span style="color:#D73A49;--shiki-dark:#F97583">==</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> Qt.Key_S:</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.handle_tile_press(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'s'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    elif</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> key </span><span style="color:#D73A49;--shiki-dark:#F97583">==</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> Qt.Key_D:</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.handle_tile_press(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'d'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    elif</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> key </span><span style="color:#D73A49;--shiki-dark:#F97583">==</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> Qt.Key_F:</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.handle_tile_press(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'f'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">    self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.update()</span></span></code></pre>
<div class="callout success">
  <h4>✅ Performance Tip</h4>
  <p>For optimal performance, use a timer with 16ms intervals (60 FPS) to ensure smooth gameplay without overwhelming the system.</p>
</div>
<h2 id="game-features-implementation">Game Features Implementation</h2>
<h3 id="wpm-calculator">WPM Calculator</h3>
<p>Real-time words per minute calculation:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">def</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> calculate_wpm</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self):</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    if</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.start_time:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        elapsed_time </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> (time.time() </span><span style="color:#D73A49;--shiki-dark:#F97583">-</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.start_time) </span><span style="color:#D73A49;--shiki-dark:#F97583">/</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 60</span><span style="color:#6A737D;--shiki-dark:#6A737D">  # Convert to minutes</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        if</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> elapsed_time </span><span style="color:#D73A49;--shiki-dark:#F97583">></span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 0</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            words_typed </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> len</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.typed_letters) </span><span style="color:#D73A49;--shiki-dark:#F97583">/</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 5</span><span style="color:#6A737D;--shiki-dark:#6A737D">  # Standard: 5 chars = 1 word</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">            self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.wpm </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> int</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(words_typed </span><span style="color:#D73A49;--shiki-dark:#F97583">/</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> elapsed_time)</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">            return</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.wpm</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    return</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> 0</span></span></code></pre>
<h3 id="difficulty-levels">Difficulty Levels</h3>
<p>The game includes multiple difficulty settings:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">DIFFICULTY_SETTINGS</span><span style="color:#D73A49;--shiki-dark:#F97583"> =</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">    'easy'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: {</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        'tile_speed'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">2</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        'spawn_rate'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">1500</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,  </span><span style="color:#6A737D;--shiki-dark:#6A737D"># ms</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        'tile_colors'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'green'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'blue'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    },</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">    'medium'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: {</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        'tile_speed'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">3</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        'spawn_rate'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">1200</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        'tile_colors'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'yellow'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'orange'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    },</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">    'hard'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: {</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        'tile_speed'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">4</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        'spawn_rate'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">900</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">        'tile_colors'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: [</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'red'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'purple'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">]</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">    }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">}</span></span></code></pre>
<div class="callout tip">
  <h4>💡 Enhancement Ideas</h4>
  <p>Consider adding these features to enhance the game:</p>
  <ul>
    <li>Custom themes and color schemes</li>
    <li>Online leaderboards</li>
    <li>Practice mode with specific word lists</li>
    <li>Sound effects and background music</li>
    <li>Achievement system</li>
  </ul>
</div>
<h2 id="audio-integration">Audio Integration</h2>
<h3 id="youtube-video-support">YouTube Video Support</h3>
<p>The game can integrate with YouTube videos for subtitles:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> youtube_dl</span></span>
<span class="line"></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">class</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> AudioManager</span><span style="color:#24292E;--shiki-dark:#E1E4E8">:</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    def</span><span style="color:#005CC5;--shiki-dark:#79B8FF"> __init__</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self):</span></span>
<span class="line"><span style="color:#005CC5;--shiki-dark:#79B8FF">        self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.ydl_opts </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> {</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">            'format'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'bestaudio/best'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">            'extractaudio'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">True</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">            'audioformat'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'mp3'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#032F62;--shiki-dark:#9ECBFF">            'audioquality'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">: </span><span style="color:#005CC5;--shiki-dark:#79B8FF">192</span><span style="color:#24292E;--shiki-dark:#E1E4E8">,</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        }</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">        </span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">    def</span><span style="color:#6F42C1;--shiki-dark:#B392F0"> download_audio</span><span style="color:#24292E;--shiki-dark:#E1E4E8">(self, video_url):</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">        with</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> youtube_dl.YoutubeDL(</span><span style="color:#005CC5;--shiki-dark:#79B8FF">self</span><span style="color:#24292E;--shiki-dark:#E1E4E8">.ydl_opts) </span><span style="color:#D73A49;--shiki-dark:#F97583">as</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> ydl:</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">            info </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> ydl.extract_info(video_url, </span><span style="color:#E36209;--shiki-dark:#FFAB70">download</span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#005CC5;--shiki-dark:#79B8FF">False</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">            return</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> info.get(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'title'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'Unknown Title'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span></code></pre>
<h2 id="troubleshooting-common-issues">Troubleshooting Common Issues</h2>
<div class="callout error">
  <h4>❌ Common Problems</h4>
  <p><strong>Game running slowly?</strong> Try reducing the FPS or disabling audio processing.</p>
  <p><strong>Key presses not detected?</strong> Ensure the game window has focus and you're using the correct key codes.</p>
  <p><strong>Audio not working?</strong> Check that pygame is properly installed and your system audio drivers are up to date.</p>
</div>
<h2 id="conclusion">Conclusion</h2>
<p>Type Tiles is a fun and educational game that combines entertainment with skill development. The game’s modular design makes it easy to extend with new features, difficulty levels, and customization options.</p>
<p>Whether you’re looking to improve typing speed, create a game for educational purposes, or just have fun with Python game development, Type Tiles provides a solid foundation to build upon.</p>
<div class="callout note">
  <h4>📝 Next Steps</h4>
  <p>Ready to dive deeper? Try implementing these enhancements:</p>
  <ul>
    <li>Add multiplayer functionality</li>
    <li>Create a web-based version using JavaScript</li>
    <li>Implement machine learning for adaptive difficulty</li>
    <li>Add support for multiple languages</li>
  </ul>
</div>`;
const frontmatter = { "author": "Rafi", "category": "Python", "date": "2023-04-22", "description": "Play Type Tiles, a fun typing game inspired by Piano Tiles! Practice typing skills while listening to YouTube music or motivational speeches. Features real-time WPM tracking, multiple difficulty levels, and English subtitle typing. Perfect for improving typing speed and accuracy.", "priority": 10, "difficulty": "Intermediate", "draft": false, "image": { "alt": "Blog post hero image", "src": "/images/blog/gaming/1.Type_Tiles/1.Type_Tiles.webp" }, "layout": "../../../layouts/BlogPostLayout.astro", "prerequisites": ["Basic knowledge of Python programming", "Understanding of PySide6 GUI framework", "Familiarity with event handling and game loops"], "tags": ["Python", "Game Development", "Pyside"], "title": "I Made a Typing Game Inspired by Piano Tiles" };
const file = "/home/krafi/web/krafi-site/src/pages/blog/gaming/1.Type_Tiles.md";
const url = "/blog/gaming/1.Type_Tiles";
function rawContent() {
  return "   \n            \n                \n                  \n                                                                                                                                                                                                                                                                                                     \n            \n                        \n            \n      \n                               \n                                                             \n                                             \n              \n                                           \n                                            \n                                                    \n     \n            \n                      \n            \n                                                   \n   \n\n## Introduction to Type Tiles Game\n\nI created a typing game inspired by the popular Piano Tiles game, but instead of tapping tiles, players type letters as they appear. This game helps improve typing speed and accuracy while providing an entertaining experience.\n\n<div class=\"callout info\">\n  <h4>🎮 Game Features</h4>\n  <p>Type Tiles includes several exciting features:</p>\n  <ul>\n    <li>Real-time WPM (Words Per Minute) tracking</li>\n    <li>Multiple difficulty levels</li>\n    <li>English subtitle typing support</li>\n    <li>Music and speech integration</li>\n    <li>High score system</li>\n  </ul>\n</div>\n\n## Getting Started with the Game\n\n### Installation Requirements\n\nBefore you start playing, make sure you have the following installed:\n\n```bash\n# Install PySide6 for GUI framework\npip install PySide6\n\n# Install pygame for audio support\npip install pygame\n\n# Install requests for YouTube integration\npip install requests\n```\n\n<div class=\"callout warning\">\n  <h4>⚠️ System Requirements</h4>\n  <p>This game requires Python 3.8+ and works best on Windows, macOS, and Linux systems with at least 4GB of RAM.</p>\n</div>\n\n## Core Game Mechanics\n\n### Basic Game Loop\n\nThe game operates on a simple but effective game loop:\n\n```python\nimport sys\nfrom PySide6.QtWidgets import QApplication, QMainWindow\nfrom PySide6.QtCore import QTimer, Qt\nfrom PySide6.QtGui import QPainter, QColor\n\nclass TypeTilesGame(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        self.init_ui()\n        self.game_timer = QTimer()\n        self.game_timer.timeout.connect(self.update_game)\n        self.game_timer.start(16)  # ~60 FPS\n        \n    def init_ui(self):\n        self.setWindowTitle(\"Type Tiles\")\n        self.setGeometry(100, 100, 800, 600)\n        self.show()\n        \n    def update_game(self):\n        self.update()  # Trigger paint event\n```\n\n### Typing Detection System\n\nThe core typing mechanism uses PySide6's key press events:\n\n```python\ndef keyPressEvent(self, event):\n    key = event.key()\n    \n    # Check if pressed key matches expected tile\n    if key == Qt.Key_A:\n        self.handle_tile_press('a')\n    elif key == Qt.Key_S:\n        self.handle_tile_press('s')\n    elif key == Qt.Key_D:\n        self.handle_tile_press('d')\n    elif key == Qt.Key_F:\n        self.handle_tile_press('f')\n        \n    self.update()\n```\n\n<div class=\"callout success\">\n  <h4>✅ Performance Tip</h4>\n  <p>For optimal performance, use a timer with 16ms intervals (60 FPS) to ensure smooth gameplay without overwhelming the system.</p>\n</div>\n\n## Game Features Implementation\n\n### WPM Calculator\n\nReal-time words per minute calculation:\n\n```python\ndef calculate_wpm(self):\n    if self.start_time:\n        elapsed_time = (time.time() - self.start_time) / 60  # Convert to minutes\n        if elapsed_time > 0:\n            words_typed = len(self.typed_letters) / 5  # Standard: 5 chars = 1 word\n            self.wpm = int(words_typed / elapsed_time)\n            return self.wpm\n    return 0\n```\n\n### Difficulty Levels\n\nThe game includes multiple difficulty settings:\n\n```python\nDIFFICULTY_SETTINGS = {\n    'easy': {\n        'tile_speed': 2,\n        'spawn_rate': 1500,  # ms\n        'tile_colors': ['green', 'blue']\n    },\n    'medium': {\n        'tile_speed': 3,\n        'spawn_rate': 1200,\n        'tile_colors': ['yellow', 'orange']\n    },\n    'hard': {\n        'tile_speed': 4,\n        'spawn_rate': 900,\n        'tile_colors': ['red', 'purple']\n    }\n}\n```\n\n<div class=\"callout tip\">\n  <h4>💡 Enhancement Ideas</h4>\n  <p>Consider adding these features to enhance the game:</p>\n  <ul>\n    <li>Custom themes and color schemes</li>\n    <li>Online leaderboards</li>\n    <li>Practice mode with specific word lists</li>\n    <li>Sound effects and background music</li>\n    <li>Achievement system</li>\n  </ul>\n</div>\n\n## Audio Integration\n\n### YouTube Video Support\n\nThe game can integrate with YouTube videos for subtitles:\n\n```python\nimport youtube_dl\n\nclass AudioManager:\n    def __init__(self):\n        self.ydl_opts = {\n            'format': 'bestaudio/best',\n            'extractaudio': True,\n            'audioformat': 'mp3',\n            'audioquality': 192,\n        }\n        \n    def download_audio(self, video_url):\n        with youtube_dl.YoutubeDL(self.ydl_opts) as ydl:\n            info = ydl.extract_info(video_url, download=False)\n            return info.get('title', 'Unknown Title')\n```\n\n## Troubleshooting Common Issues\n\n<div class=\"callout error\">\n  <h4>❌ Common Problems</h4>\n  <p><strong>Game running slowly?</strong> Try reducing the FPS or disabling audio processing.</p>\n  <p><strong>Key presses not detected?</strong> Ensure the game window has focus and you're using the correct key codes.</p>\n  <p><strong>Audio not working?</strong> Check that pygame is properly installed and your system audio drivers are up to date.</p>\n</div>\n\n## Conclusion\n\nType Tiles is a fun and educational game that combines entertainment with skill development. The game's modular design makes it easy to extend with new features, difficulty levels, and customization options.\n\nWhether you're looking to improve typing speed, create a game for educational purposes, or just have fun with Python game development, Type Tiles provides a solid foundation to build upon.\n\n<div class=\"callout note\">\n  <h4>📝 Next Steps</h4>\n  <p>Ready to dive deeper? Try implementing these enhancements:</p>\n  <ul>\n    <li>Add multiplayer functionality</li>\n    <li>Create a web-based version using JavaScript</li>\n    <li>Implement machine learning for adaptive difficulty</li>\n    <li>Add support for multiple languages</li>\n  </ul>\n</div>\n";
}
async function compiledContent() {
  return await html();
}
function getHeadings() {
  return [{ "depth": 2, "slug": "introduction-to-type-tiles-game", "text": "Introduction to Type Tiles Game" }, { "depth": 2, "slug": "getting-started-with-the-game", "text": "Getting Started with the Game" }, { "depth": 3, "slug": "installation-requirements", "text": "Installation Requirements" }, { "depth": 2, "slug": "core-game-mechanics", "text": "Core Game Mechanics" }, { "depth": 3, "slug": "basic-game-loop", "text": "Basic Game Loop" }, { "depth": 3, "slug": "typing-detection-system", "text": "Typing Detection System" }, { "depth": 2, "slug": "game-features-implementation", "text": "Game Features Implementation" }, { "depth": 3, "slug": "wpm-calculator", "text": "WPM Calculator" }, { "depth": 3, "slug": "difficulty-levels", "text": "Difficulty Levels" }, { "depth": 2, "slug": "audio-integration", "text": "Audio Integration" }, { "depth": 3, "slug": "youtube-video-support", "text": "YouTube Video Support" }, { "depth": 2, "slug": "troubleshooting-common-issues", "text": "Troubleshooting Common Issues" }, { "depth": 2, "slug": "conclusion", "text": "Conclusion" }];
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
const __vite_glob_0_18 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
  __vite_glob_0_18 as _
};
