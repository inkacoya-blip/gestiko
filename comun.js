(function(){
  var G = window.GESTIKO;
  var NOMBRES = {basico:"Gestiko Cotiza $50.000", instalado:"Gestiko Cotiza + instalación $80.000", instalacion:"instalación remota $30.000"};
  function wsp(txt){ return "https://wa.me/" + G.whatsapp + "?text=" + encodeURIComponent(txt); }
  document.querySelectorAll("[data-wsp]").forEach(function(a){ a.href = wsp(a.dataset.wsp); a.target = "_blank"; });
  document.querySelectorAll("[data-plan]").forEach(function(a){
    var p = a.dataset.plan, link = G.pago[p];
    // Sin link de Mercado Pago todavía: el botón abre WhatsApp con el plan elegido
    a.href = link || wsp("Hola, quiero comprar " + NOMBRES[p]);
    if (!link) a.target = "_blank";
  });
  window.gkWsp = wsp;
})();
