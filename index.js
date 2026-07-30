import{a as c,S as f,i}from"./assets/vendor-DyqZxUl7.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))t(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&t(n)}).observe(document,{childList:!0,subtree:!0});function a(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function t(e){if(e.ep)return;e.ep=!0;const r=a(e);fetch(e.href,r)}})();const u="56890764-f575e7c6d929219e34fdd3b09",d="https://pixabay.com/api/";function m(o){return c.get(d,{params:{key:u,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(s=>s.data)}const y=new f(".gallery a");function p(o){const s=o.map(t=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${t.largeImageURL}">
          <img
            class="gallery-image"
            src="${t.webformatURL}"
            alt="${t.tags}"
          />

          <div class="info">
            <p class="info-item">
              <b>Likes</b>
              ${t.likes}
            </p>
            <p class="info-item">
              <b>Views</b>
              ${t.views}
            </p>
            <p class="info-item">
              <b>Comments</b>
              ${t.comments}
            </p>
            <p class="info-item">
              <b>Downloads</b>
              ${t.downloads}
            </p>
          </div>
        </a>
      </li>
    `).join("");document.querySelector(".gallery").insertAdjacentHTML("beforeend",s),y.refresh()}function g(){const o=document.querySelector(".gallery");o.innerHTML=""}function h(){document.querySelector(".loader").classList.add("is-active")}function b(){document.querySelector(".loader").classList.remove("is-active")}const l=document.querySelector(".form");l.addEventListener("submit",o=>{o.preventDefault();const a=new FormData(l).get("search-text");a&&(g(),h(),m(a).then(t=>{t.hits.length===0?i.show({message:"Sorry, there are no images matching your search query. Please try again!"}):p(t.hits)}).catch(()=>{i.error({message:"Something went wrong. Please try again."})}).finally(()=>{b()}))});
//# sourceMappingURL=index.js.map
