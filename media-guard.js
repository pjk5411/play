/* =========================================================
   녹음·듣기 겹침 막기 (모든 화면 공통)
   - 듣기: 소리는 한 번에 하나만. 새로 틀면 앞의 소리는 멈춤.
     같은 녹음을 연달아 누르면 겹치지 않고 처음부터 다시.
   - 녹음: 마이크를 여는 중이거나 방금 녹음을 끝낸 직후(0.8초)에는
     버튼을 또 눌러도 새 녹음을 시작하지 않음 → 녹음이 하나만 생김.
   ========================================================= */
(function () {
  'use strict';
  if (window.__mediaGuard) return;
  window.__mediaGuard = true;

  /* ---------- 듣기: 한 번에 하나 ---------- */
  const M = window.HTMLMediaElement && HTMLMediaElement.prototype;
  if (M && M.play) {
    const origPlay = M.play;
    let current = null;
    M.play = function () {
      if (current && current !== this) {
        try { current.pause(); } catch (e) { }
      }
      // 아직 재생 중인 다른 소리(목록 안의 audio 칸 등)도 멈춤
      try {
        document.querySelectorAll('audio,video').forEach(a => { if (a !== this && !a.paused) a.pause(); });
      } catch (e) { }
      try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { }
      current = this;
      const me = this;
      const clear = () => { if (current === me) current = null; };
      this.addEventListener('ended', clear, { once: true });
      return origPlay.apply(this, arguments);
    };
    // 화면의 ▶ 단추(audio 칸)로 틀 때도 다른 소리는 멈춤
    document.addEventListener('play', e => {
      const t = e.target;
      document.querySelectorAll('audio,video').forEach(a => { if (a !== t && !a.paused) { try { a.pause(); } catch (x) { } } });
      if (current && current !== t) { try { current.pause(); } catch (x) { } current = null; }
    }, true);
  }

  /* ---------- 녹음: 하나만 ---------- */
  const md = navigator.mediaDevices;
  if (md && md.getUserMedia) {
    const origGUM = md.getUserMedia.bind(md);
    let pending = false, lastStop = 0;
    if (window.MediaRecorder && MediaRecorder.prototype.stop) {
      const origStop = MediaRecorder.prototype.stop;
      MediaRecorder.prototype.stop = function () {
        lastStop = Date.now();
        return origStop.apply(this, arguments);
      };
    }
    const never = () => new Promise(() => { });
    md.getUserMedia = function (c) {
      const audioOnly = c && c.audio && !c.video;
      if (!audioOnly) return origGUM(c);
      // 마이크를 여는 중이면 두 번째 녹음은 시작하지 않음
      if (pending) return never();
      // 「다 말했어요」를 두 번 눌러 바로 새 녹음이 시작되는 것 막기
      if (Date.now() - lastStop < 800) return never();
      pending = true;
      return origGUM(c).then(s => { pending = false; return s; }, e => { pending = false; throw e; });
    };
  }
})();
