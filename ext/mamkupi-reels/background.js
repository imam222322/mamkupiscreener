// Разрешает Instagram и TikTok сохранять вход (cookie) ТОЛЬКО когда они открыты внутри скринера.
// Больше ничего не делает: не читает cookie, страницы и пароли.
const SITE='https://imam222322.github.io/*';
const DOMS=['https://[*.]instagram.com/*','https://[*.]tiktok.com/*','https://[*.]cdninstagram.com/*','https://[*.]facebook.com/*'];
function allow(){for(const p of DOMS)try{chrome.contentSettings.cookies.set({primaryPattern:p,secondaryPattern:SITE,setting:'allow'})}catch(e){}}
chrome.runtime.onInstalled.addListener(allow);chrome.runtime.onStartup.addListener(allow);allow();
