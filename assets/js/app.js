/* =========================================
   巨亨 ONLINE — 全站共用 Alpine.js 邏輯
   ========================================= */

// ── Banner 輪播元件 ──
function bannerSlider(count, autoInterval = 4000) {
  return {
    current: 0,
    total: count,
    timer: null,
    init() {
      this.play();
      this.$el.addEventListener('touchstart', (e) => {
        this._touchX = e.touches[0].clientX;
      });
      this.$el.addEventListener('touchend', (e) => {
        const diff = this._touchX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          diff > 0 ? this.next() : this.prev();
        }
      });
    },
    play() {
      this.timer = setInterval(() => this.next(), autoInterval);
    },
    pause() { clearInterval(this.timer); },
    next() { this.current = (this.current + 1) % this.total; },
    prev() { this.current = (this.current - 1 + this.total) % this.total; },
    goTo(i) { this.current = i; clearInterval(this.timer); this.play(); },
    slideStyle() {
      return `transform: translateX(-${this.current * 100}%)`;
    }
  };
}

// ── 登入 Modal ──
function loginModal() {
  return {
    open: false,
    tab: 'account', // 'account' | 'phone'
    showPwd: false,
    loading: false,
    form: { account: '', password: '', phone: '', code: '' },
    countdown: 0,
    show() { this.open = true; document.body.style.overflow = 'hidden'; },
    hide() { this.open = false; document.body.style.overflow = ''; },
    async sendCode() {
      if (this.countdown > 0 || !this.form.phone) return;
      this.countdown = 60;
      const t = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) clearInterval(t);
      }, 1000);
      // 原型：僅模擬
    },
    async submit() {
      this.loading = true;
      await new Promise(r => setTimeout(r, 1200));
      this.loading = false;
      this.hide();
      // 實際串接 API 在此
    }
  };
}

// ── H5 大廳 Modal ──
function lobbyModal() {
  return {
    open: false,
    iframeUrl: '',
    show(url = '') {
      this.iframeUrl = url;
      this.open = true;
      document.body.style.overflow = 'hidden';
      // 手機提示橫向
    },
    hide() {
      this.open = false;
      this.iframeUrl = '';
      document.body.style.overflow = '';
    }
  };
}

// ── Tab 切換 ──
function tabPanel(defaultTab) {
  return {
    active: defaultTab,
    setTab(tab) { this.active = tab; }
  };
}

// ── FAQ 手風琴 ──
function faqItem() {
  return {
    open: false,
    toggle() { this.open = !this.open; }
  };
}

// ── 儲值選擇 ──
function depositSection() {
  return {
    method: 'credit',  // 'credit' | 'atm' | 'store' | 'card'
    selected: null,
    plans: [
      { amount: 100,  points: 100,  bonus: 0,   bestValue: false },
      { amount: 300,  points: 300,  bonus: 30,  bestValue: false, tag: '首儲加贈10%' },
      { amount: 500,  points: 500,  bonus: 75,  bestValue: false, tag: '加贈15%' },
      { amount: 1000, points: 1000, bonus: 200, bestValue: true,  tag: '加贈20%' },
      { amount: 3000, points: 3000, bonus: 750, bestValue: false, tag: '加贈25%' },
      { amount: 5000, points: 5000, bonus: 1500,bestValue: false, tag: '限時加贈30%' },
    ],
    select(i) { this.selected = i; },
    proceed() {
      if (this.selected === null) return;
      alert('原型模式：金流串接由前端工程師實作');
    }
  };
}

// ── 排行榜計時器（每 30 秒閃爍模擬更新）──
function leaderboardTimer() {
  return {
    lastUpdate: '剛剛',
    tick() {
      let sec = 0;
      setInterval(() => {
        sec++;
        if (sec < 60) this.lastUpdate = `${sec} 秒前`;
        else { sec = 0; this.lastUpdate = '剛剛'; }
      }, 1000);
    },
    init() { this.tick(); }
  };
}

// ── 工具函式 ──
function numberFormat(n) {
  return n.toLocaleString('zh-TW');
}
