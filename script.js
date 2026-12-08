(function () {
  "use strict";

  // ===== Logo único: troca a imagem por um desenho embutido, sem depender de arquivo =====
  var LOGO = '<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true" focusable="false">' +
    '<rect width="48" height="48" rx="13" fill="#065F46"/>' +
    '<rect x="9" y="28" width="6" height="9" rx="1.5" fill="#D1FAE5"/>' +
    '<rect x="19" y="22" width="6" height="15" rx="1.5" fill="#A7F3D0"/>' +
    '<rect x="29" y="16" width="6" height="21" rx="1.5" fill="#ECFDF5"/>' +
    '<path d="M7 24.5L17 17l5 3.5L36 9" fill="none" stroke="#FBBF24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M29 9h7v7" fill="none" stroke="#FBBF24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M37 37c-3.5 0-5.5-2-5.5-5.5 3.5 0 5.5 2 5.5 5.5z" fill="#34D399"/>' +
    '</svg>';

  var imagens = document.querySelectorAll("a.logo img");
  for (var i = 0; i < imagens.length; i++) {
    imagens[i].insertAdjacentHTML("afterend", LOGO);
    imagens[i].parentNode.removeChild(imagens[i]);
  }

  // ===== Menu mobile =====
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector("nav.principal");
  function fechaMenu() {
    nav.classList.remove("aberto");
    btn.setAttribute("aria-expanded", "false");
  }
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var aberto = nav.classList.toggle("aberto");
      btn.setAttribute("aria-expanded", String(aberto));
    });
    nav.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") fechaMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") fechaMenu();
    });
  }

  // ===== Consentimento de cookies (guardado só no navegador) =====
  var CHAVE = "pf-consent";
  function lerEscolha() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }
  function gravarEscolha(valor) {
    try { localStorage.setItem(CHAVE, valor); } catch (e) { /* armazenamento bloqueado */ }
  }
  function limparEscolha() {
    try { localStorage.removeItem(CHAVE); } catch (e) { /* armazenamento bloqueado */ }
  }
  window.pfConsentimento = lerEscolha;

  // ===== Google AdSense: carrega somente depois que a pessoa clica em Aceitar =====
  var adsCarregado = false;
  function carregaAdSense() {
    if (adsCarregado || document.querySelector('script[src*="adsbygoogle.js"]')) return;
    adsCarregado = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7816309926809350";
    s.crossOrigin = "anonymous";
    document.head.appendChild(s);
  }
  if (lerEscolha() === "aceito") carregaAdSense();

  var banner = document.getElementById("cookie-banner");
  var texto = banner && banner.querySelector("p");
  if (texto) {
    texto.innerHTML = 'Usamos armazenamento local para lembrar a sua escolha. Se você aceitar, o Google e outros terceiros poderão usar cookies para exibir anúncios. Saiba mais na <a href="/privacidade/">Política de Privacidade</a>.';
  }
  function mostraBanner() { if (banner) banner.style.display = "block"; }
  function escondeBanner() { if (banner) banner.style.display = "none"; }

  if (!lerEscolha()) mostraBanner();

  var aceitar = document.getElementById("cookie-aceitar");
  var recusar = document.getElementById("cookie-recusar");
  if (aceitar) aceitar.addEventListener("click", function () { gravarEscolha("aceito"); escondeBanner(); carregaAdSense(); });
  if (recusar) recusar.addEventListener("click", function () { gravarEscolha("recusado"); escondeBanner(); if (adsCarregado) window.location.reload(); });

  var reabrir = document.getElementById("pf-cookies");
  if (reabrir) {
    reabrir.addEventListener("click", function (e) {
      e.preventDefault();
      limparEscolha();
      mostraBanner();
    });
  }
})();
