// Simple accessible slideshow
document.addEventListener('DOMContentLoaded', () => {
  class Slideshow {
    constructor(root, options = {}) {
      this.root = root;
      this.viewport = root.querySelector('.slideshow-viewport');
      this.slides = Array.from(root.querySelectorAll('.slide'));
      this.prevBtn = root.querySelector('.control.prev');
      this.nextBtn = root.querySelector('.control.next');
      this.dotsWrap = root.querySelector('.dots');
      this.captionEl = root.querySelector('.caption');
      this.total = this.slides.length;
      this.current = Number(root.dataset.start) || 0;
      this.interval = options.interval ?? 4000; // ms
      this.timer = null;
      this.isPlaying = false;
      this.touch = {startX:0, endX:0};

      this.init();
    }

    init(){
      if(!this.total) return;
      this.slides.forEach((s,i) => {
        s.setAttribute('role','group');
        s.setAttribute('aria-roledescription','slide');
        s.setAttribute('aria-label', `Slide ${i+1} of ${this.total}`);
      });

      this.buildDots();
      this.show(this.current, {skipAnimation:true});
      this.bind();
      // Start autoplay unless user prefers reduced motion
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(!reduced) this.start();
    }

    buildDots(){
      this.dotsWrap.innerHTML = '';
      this.dots = [];
      this.slides.forEach((s,i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dot';
        btn.setAttribute('role','tab');
        btn.setAttribute('aria-controls','');
        btn.setAttribute('aria-label', `Go to slide ${i+1}`);
        btn.dataset.index = i;
        btn.addEventListener('click', () => this.goto(i));
        this.dotsWrap.appendChild(btn);
        this.dots.push(btn);
      });
    }

    bind(){
      this.nextBtn.addEventListener('click', ()=> this.next());
      this.prevBtn.addEventListener('click', ()=> this.prev());

      // Pause/resume on hover/focus
      this.root.addEventListener('mouseenter', ()=> this.pause());
      this.root.addEventListener('mouseleave', ()=> this.resume());
      this.root.addEventListener('focusin', ()=> this.pause());
      this.root.addEventListener('focusout', ()=> this.resume());

      // Keyboard navigation
      this.root.addEventListener('keydown', (e) => {
        if(e.key === 'ArrowRight') { e.preventDefault(); this.next(); }
        if(e.key === 'ArrowLeft') { e.preventDefault(); this.prev(); }
      });

      // Make container focusable for keyboard listeners
      if(!this.root.hasAttribute('tabindex')) this.root.setAttribute('tabindex','0');

      // Touch (swipe)
      this.viewport.addEventListener('touchstart', (e)=> {
        this.touch.startX = e.changedTouches[0].clientX;
      }, {passive:true});
      this.viewport.addEventListener('touchend', (e)=> {
        this.touch.endX = e.changedTouches[0].clientX;
        const dx = this.touch.endX - this.touch.startX;
        if(Math.abs(dx) > 40){
          if(dx < 0) this.next();
          else this.prev();
        }
      });

      // Visibility change: pause when tab hidden
      document.addEventListener('visibilitychange', () => {
        if(document.hidden) this.pause(true);
        else this.resume();
      });
    }

    show(index, {skipAnimation=false} = {}){
      index = ((index % this.total) + this.total) % this.total;
      this.slides.forEach((s,i) => {
        s.classList.toggle('is-active', i === index);
        s.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      });
      this.dots.forEach((d,i) => {
        d.setAttribute('aria-current', i === index ? 'true' : 'false');
      });

      // Update caption from alt text of active image
      const img = this.slides[index].querySelector('img');
      const caption = img ? img.alt || `Photo ${index+1}` : '';
      if(this.captionEl) this.captionEl.textContent = caption;

      this.current = index;
    }

    next(){ this.show(this.current + 1); this.restartTimer(); }
    prev(){ this.show(this.current - 1); this.restartTimer(); }
    goto(i){ this.show(i); this.restartTimer(); }

    start(){
      if(this.isPlaying) return;
      this.isPlaying = true;
      this.timer = setInterval(()=> this.next(), this.interval);
    }

    stop(){
      this.isPlaying = false;
      if(this.timer) { clearInterval(this.timer); this.timer = null; }
    }

    pause(permanent=false){
      // permanent true (e.g., visibilitychange) means don't set a resume timeout
      this.stop();
      this._pausedByInteraction = true;
      if(permanent) this._permanentPause = true;
    }

    resume(){
      if(this._permanentPause) return;
      this._pausedByInteraction = false;
      // Slight delay before resuming to avoid rapid restart on focus shifts
      clearTimeout(this._resumeTimeout);
      this._resumeTimeout = setTimeout(()=> {
        if(!this._pausedByInteraction) this.start();
      }, 600);
    }

    restartTimer(){
      // user interacted; restart autoplay interval
      if(this.isPlaying){
        this.stop();
        this.start();
      }
    }
  }

  // Initialize the slideshow(s) on the page
  document.querySelectorAll('.slideshow').forEach((el) => {
    // You can pass { interval: 5000 } to change autoplay timing
    new Slideshow(el, { interval: 4000 });
  });
});