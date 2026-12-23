/* =========================================================
   문제 여러 개를 차례로 푸는 활동(engSeq)에 「이전」 버튼
   - 두 번째 문제부터 위쪽 ⬅️ 버튼이 보이고, 누르면 바로 앞 문제로 돌아가요.
   - 앞 문제로 돌아가 다시 풀어도 별 계산은 문제마다 한 번만 세요.
   - 수업 화면(수학 방·과학 방·탐구 수업)은 원래 아래쪽에 「◀ 이전」이 있어요.
   ========================================================= */
(function () {
  'use strict';
  if (typeof engSeq !== 'function' || window.__stepBack) return;
  window.__stepBack = true;
  const prevBtn = document.getElementById('gPrev');
  if (!prevBtn) return;

  engSeq = function (tasks, opt = {}) {
    const my = G; let i = 0, token = 0;
    const res = []; // 문제마다 처음 결과 하나만 기억
    const showPrev = () => { if (G === my) prevBtn.style.display = i > 0 ? '' : (my.__basePrev || 'none'); };
    my.__basePrev = prevBtn.style.display === '' ? '' : 'none';
    const go = () => {
      if (!my.alive) return;
      if (i >= tasks.length) {
        my.__seqBack = null; prevBtn.style.display = my.__basePrev;
        const st = { first: 0, total: 0, hints: 0 };
        res.forEach(r => { if (!r || r.skip) return; st.total++; if (r.first) st.first++; st.hints += r.hints || 0; });
        const rate = st.first / Math.max(1, st.total), stars = rate >= .75 && st.hints <= Math.ceil(tasks.length / 2) ? 3 : rate >= .5 ? 2 : 1;
        finishGame(st.first, st.total, Object.assign({ stars, msg: stars === 3 ? '스스로 생각해서 척척! 멋져요!' : '끝까지 해냈어요! 힌트를 쓰면서 더 잘하게 돼요.' }, opt));
        return;
      }
      setProg(i, tasks.length);
      const mine = ++token, at = i;
      showPrev();
      tasks[i](r => {
        if (mine !== token || !my.alive) return; // 이전으로 간 뒤에 늦게 온 결과는 무시
        if (!res[at]) res[at] = r || { skip: true };
        i = at + 1; go();
      });
    };
    my.__seqBack = () => {
      if (i <= 0 || !my.alive) return false;
      token++; i--;
      try { speechSynthesis.cancel(); } catch (e) { }
      try { closeModal(); } catch (e) { }
      SFX.pop(); go(); return true;
    };
    go();
  };

  const orig = prevBtn.onclick;
  prevBtn.onclick = function (e) {
    if (typeof G !== 'undefined' && G && G.__seqBack && G.__seqBack()) return;
    return orig && orig.call(this, e);
  };
})();
