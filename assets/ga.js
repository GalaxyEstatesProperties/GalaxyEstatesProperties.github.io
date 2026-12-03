(function(){var K="gep-analytics",ID="G-QXRN29DKLR",v=null,on=!1;try{v=localStorage.getItem(K)}catch(e){}
function load(){if(on)return;on=!0;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date);gtag("config",ID);var s=document.createElement("script");s.async=!0;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(s);var c=document.createElement("script");c.async=!0;c.src="https://www.clarity.ms/tag/zk3wa21z5w";document.head.appendChild(c);dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});var g=document.createElement("script");g.async=!0;g.src="https://www.googletagmanager.com/gtm.js?id=GTM-KTH69N49";document.head.appendChild(g)}
function save(x){try{localStorage.setItem(K,x)}catch(e){}}
function clear(){document.cookie.split(";").forEach(function(c){var n=c.split("=")[0].trim();if(/^(_ga|_clck|_clsk)/.test(n))["",location.hostname,"."+location.hostname.replace(/^www\./,"")].forEach(function(d){document.cookie=n+"=; Max-Age=0; path=/"+(d?"; domain="+d:"")})})}
function bar(){var b=document.querySelector(".consent-bar");if(b){b.hidden=!1;return}b=document.createElement("div");b.className="consent-bar";b.setAttribute("role","dialog");b.setAttribute("aria-label","Analytics choice");
b.innerHTML='<p>May we use analytics cookies (Google Analytics, Tag Manager, Microsoft Clarity) to count visits and improve this site? Nothing is used to identify you, and you can change this any time. <a href="privacy.html">Privacy notice</a></p><div><button type="button" data-a="yes">Allow</button><button type="button" data-a="no">Don’t allow</button></div>';
b.addEventListener("click",function(e){var a=e.target.getAttribute("data-a");if(!a)return;save(a);b.hidden=!0;if(a==="yes")load();else{clear();if(on)location.reload()}});document.body.appendChild(b)}
if(v==="yes")load();
function init(){if(v!=="yes"&&v!=="no")bar();document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-analytics-choice]"))bar()})}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init()})();
(function(){function ev(m){window.gtag&&gtag("event","generate_lead",{method:m,page_path:location.pathname})}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-whatsapp],a[href^=\"tel:\"]");if(a)ev(a.hasAttribute("data-whatsapp")?"whatsapp":"call")},!0);
function w(n){if(n.__g)return;n.__g=1;new MutationObserver(function(){n.classList.contains("show")&&ev("form")}).observe(n,{attributes:!0,attributeFilter:["class"]})}
function s(){document.querySelectorAll(".form-success").forEach(w)}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s):s()})();
