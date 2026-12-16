(function () {
  "use strict";
  var KEY = "tutorcall-shadow-school-forbidden-office-v1";

  function addButton() {
    var header = document.querySelector("header");
    if (!header || document.getElementById("tcReset")) return;
    var right = header.lastElementChild;
    if (!right) return;
    var b = document.createElement("button");
    b.type = "button";
    b.id = "tcReset";
    b.className = "rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] text-slate-300 transition hover:bg-white/5";
    b.textContent = "\u21BA \u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E";
    b.addEventListener("click", openConfirm);
    right.appendChild(b);
  }

  function openConfirm() {
    if (document.getElementById("tcResetDialog")) return;
    var d = document.createElement("div");
    d.id = "tcResetDialog";
    d.className = "fixed inset-0 flex items-end justify-center sm:items-center";
    d.style.zIndex = '70';
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.innerHTML =
      '<button type="button" class="absolute inset-0 bg-black/60" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C" data-tc="no"></button>' +
      '<div class="relative z-10 m-3 w-full max-w-sm rounded-2xl border border-slate-700 bg-[#10151f] p-5 shadow-2xl">' +
      '<h3 class="font-serif text-lg text-slate-100">\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E?</h3>' +
      '<p class="mt-2 text-sm text-slate-400">\u0412\u0435\u0441\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0443\u0440\u043E\u043A\u0430 \u0438 \u0434\u043E\u043C\u0430\u0448\u043D\u0435\u0439 \u0440\u0430\u0431\u043E\u0442\u044B \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u0431\u0443\u0434\u0435\u0442 \u0443\u0434\u0430\u043B\u0451\u043D.</p>' +
      '<div class="mt-4 flex gap-2">' +
      '<button type="button" data-tc="yes" class="flex-1 rounded-xl border border-rose-900/50 bg-rose-950/30 px-3 py-2 text-sm text-rose-200 hover:bg-rose-950/50">\u0414\u0430, \u043D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E</button>' +
      '<button type="button" data-tc="no" class="flex-1 rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300 hover:bg-white/5">\u041E\u0442\u043C\u0435\u043D\u0430</button>' +
      "</div></div>";
    d.addEventListener("click", function (e) {
      var t = e.target.closest("[data-tc]");
      if (!t) return;
      if (t.getAttribute("data-tc") === "yes") {
        try { localStorage.removeItem(KEY); localStorage.removeItem("shadow-school-forbidden-office-v1"); } catch (err) {}
        location.reload();
      } else {
        d.remove();
      }
    });
    document.body.appendChild(d);
  }

  function start() {
    addButton();
    new MutationObserver(addButton).observe(document.getElementById("root") || document.body, { childList: true, subtree: true });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { var d = document.getElementById("tcResetDialog"); if (d) d.remove(); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
