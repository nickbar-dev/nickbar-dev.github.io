(() => {
  "use strict";

  const root = document.querySelector("#apoio-nickbar");
  if (!root) return;

  // Valores em centavos de dólar. Registre o equivalente em USD dos apoios líquidos confirmados.
  const campaign = {
    goalCents: 3500,
    receivedCents: 0,
  };
  const livePixUrl = "https://livepix.gg/nickguessr";
  const qr = new URL("./livepix-nickguessr.png", document.currentScript.src);
  const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "USD" });
  const hasGoal = Number.isSafeInteger(campaign.goalCents) && campaign.goalCents > 0;
  const hasReceived = Number.isSafeInteger(campaign.receivedCents) && campaign.receivedCents >= 0;

  root.classList.add("nb-support");
  root.setAttribute("aria-labelledby", "nb-support-title");
  root.innerHTML = `
    <div class="nb-support__row">
      <div>
        <h2 id="nb-support-title">Apoie o NickBar</h2>
        <p>Ajude a cobrir o registro do app no Android, os custos de nuvem e as taxas de arrecadação. O download continua gratuito.</p>
      </div>
      <button type="button" class="nb-support__button" aria-haspopup="dialog">Apoiar via LivePix <span aria-hidden="true">↗</span></button>
    </div>
    <div class="nb-support__goal">
      <div class="nb-support__totals">
        <span id="nb-support-goal-label">Meta de apoio</span>
        <span class="nb-support__status"></span>
      </div>
      <progress aria-labelledby="nb-support-goal-label" hidden></progress>
    </div>
    <dialog class="nb-support__dialog" aria-labelledby="nb-support-dialog-title">
      <form method="dialog">
        <button type="submit" class="nb-support__close" aria-label="Fechar painel de apoio" autofocus>×</button>
      </form>
      <h3 id="nb-support-dialog-title">Apoie pelo LivePix</h3>
      <p>Escaneie o QR para abrir a página de apoio. No celular, toque no botão abaixo. Confira o valor e a moeda no LivePix.</p>
      <img class="nb-support__qr" width="222" height="222" alt="QR para a página de apoio do NickBar no LivePix">
      <a class="nb-support__button nb-support__pay" rel="noopener noreferrer">Abrir LivePix <span aria-hidden="true">↗</span></a>
    </dialog>`;

  const status = root.querySelector(".nb-support__status");
  const progress = root.querySelector("progress");
  if (hasGoal && hasReceived) {
    const received = money.format(campaign.receivedCents / 100);
    const goal = money.format(campaign.goalCents / 100);
    status.textContent = `${received} de ${goal}`;
    progress.max = campaign.goalCents;
    progress.value = Math.min(campaign.receivedCents, campaign.goalCents);
    progress.setAttribute("aria-valuetext", status.textContent);
    progress.hidden = false;
  } else if (hasGoal) {
    status.textContent = money.format(campaign.goalCents / 100);
  } else {
    status.textContent = "Valor da meta a definir";
  }

  root.querySelector("img").src = qr.href;
  root.querySelector(".nb-support__pay").href = livePixUrl;

  const trigger = root.querySelector("button");
  const dialog = root.querySelector("dialog");
  trigger.addEventListener("click", () => {
    if (typeof dialog.showModal !== "function") {
      window.location.assign(livePixUrl);
      return;
    }
    dialog.showModal();
  });
  dialog.addEventListener("close", () => trigger.focus());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });
})();
