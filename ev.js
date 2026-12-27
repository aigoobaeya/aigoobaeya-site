/* 아이고배야 방문 분석: 이름 있는 이벤트, 기능별 화면 기록, 클라리티. 장소 이름·좌표·검색어는 보내지 않는다. */
(function(){
var CLARITY_ID='zscax3n8k6';
var W=window,D=document;
W.dataLayer=W.dataLayer||[];
function gt(){W.dataLayer.push(arguments)}
if(!W.gtag)W.gtag=gt;

/* 이벤트 보내기: GA + 메타(meta:false면 생략) + 클라리티 */
W.AE=function(n,p,o){p=p||{};try{W.gtag('event',n,p)}catch(e){}
 if(!(o&&o.meta===false)){try{W.fbq&&W.fbq('trackCustom',n,p)}catch(e){}}
 try{W.clarity&&W.clarity('event',n)}catch(e){}};

/* 클라리티 */
if(CLARITY_ID){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(W,D,"clarity","script",CLARITY_ID);}

/* 홈 화면 앱으로 열었는지 */
var sa=(W.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
try{W.gtag('set','user_properties',{launch:sa?'homescreen':'browser'})}catch(e){}
try{if(sa&&!sessionStorage.getItem('ab_ev_pwa')){sessionStorage.setItem('ab_ev_pwa','1');W.AE('app_open_homescreen')}}catch(e){}

/* 기능별 화면을 페이지처럼 기록 */
var FN={go:['nearby','가까운 화장실'],bg:['bus','버스 안에서 화장실 찾기'],sg2:['subway','지하철 안에서 화장실 찾기'],plb:['place','약속 장소 근처'],rtb:['route','이동 동선']};
var lastF='',lastT=0;
function feat(k,from){var f=FN[k];if(!f)return;var now=Date.now();if(lastF===f[0]&&now-lastT<1500)return;lastF=f[0];lastT=now;W.CUR_F=f[0];
 try{W.gtag('event','page_view',{page_location:location.origin+'/f/'+f[0],page_path:'/f/'+f[0],page_title:'아이고배야 · '+f[1]})}catch(e){}
 W.AE('feature_open',{feature:f[0],from:from||'main'},{meta:false});
 try{W.clarity&&W.clarity('set','feature',f[0])}catch(e){}}
W.AE_feat=feat;
var hf={'#go':'go','#bus':'bg','#subway':'sg2','#place':'plb','#route':'rtb'}[location.hash];
if(hf)setTimeout(function(){feat(hf,'link')},50);

/* 클릭 */
D.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
 var a=t.closest('a,button,summary');if(!a)return;
 var id=a.id,df=a.getAttribute('data-f')||a.getAttribute('data-m');
 if(FN[id])feat(id,'main');else if(FN[df])feat(df,a.hasAttribute('data-m')?'menu':'footer');
 var h=a.getAttribute('href')||'';
 if(/map\.naver\.com|map\.kakao\.com|kakaomap:|nmap:/.test(h)||a.hasAttribute('data-mp')){
  var app=(a.getAttribute('data-mp')==='k'||/kakao/.test(h))?'kakaomap':'navermap';
  if(/%EC%86%8C%ED%99%94%EA%B8%B0%EB%82%B4%EA%B3%BC/.test(h)){W.AE('hospital_click');return}
  var from=a.closest('.rcr')?(a.closest('#fvl')?'favorite':'recent'):'result';
  W.AE('route_click',{app:app,from:from,feature:W.CUR_F||'nearby'},{meta:false});
  try{W.fbq&&W.fbq('track','FindLocation',{content_category:app})}catch(e){}
  return}
 if(/instagram\.com|ig\.me/.test(h)){W.AE('instagram_click',{to:/ig\.me/.test(h)?'dm':'profile'});return}
 if(/^mailto:/.test(h)){W.AE('contact_email');return}
 if(a.tagName==='SUMMARY'){var s=(a.textContent||'').trim();if(s==='홈 화면에 추가')W.AE('a2hs_help_open',{},{meta:false});return}
 if(a.hasAttribute('data-add')||id==='a2go')W.AE('add_toilet_open',{},{meta:false});
 if(id==='rvs0'||a.classList.contains('rvb')||a.hasAttribute('data-rv'))W.AE('review_open',{from:id==='rvs0'?'menu':'recent'},{meta:false});
},true);

/* 검색 제출(내용은 안 보냄) */
D.addEventListener('submit',function(e){var f=e.target;if(!f)return;if(f.id==='bf')W.AE('bus_search',{},{meta:false});else if(f.classList&&f.classList.contains('rq'))W.AE('review_comment',{},{meta:false})},true);

/* 화면 문구로 결과 판단(장소 이름은 안 봄) */
function watch(id,rules){var el=D.getElementById(id);if(!el||!W.MutationObserver)return;var last='';
 new MutationObserver(function(){var s=el.textContent||'';if(s===last)return;last=s;
  for(var i=0;i<rules.length;i++)if(s.indexOf(rules[i][0])>-1){W.AE(rules[i][1],rules[i][2]||{},{meta:false});break}}).observe(el,{childList:true,characterData:true,subtree:true})}
function ready(f){D.readyState==='loading'?D.addEventListener('DOMContentLoaded',f):f()}
ready(function(){
 watch('msg',[['위치를 못 잡았습니다','location_fail',{feature:'nearby'}],['3km 안에 등록된 화장실이 없습니다','no_result',{feature:'nearby'}],['지금 열린 곳이 근처에 없습니다','only_closed',{feature:'nearby'}]]);
 watch('rtm',[['위치를 못 잡았습니다','location_fail',{feature:'route'}],['위치를 켜야','location_fail',{feature:'route'}],['도로 경로를 가져오지 못했습니다','route_car_fail']]);
 /* 결과가 화면에 뜨면 한 번 */
 var r=D.getElementById('r');if(r&&W.MutationObserver){var had=false;new MutationObserver(function(){var n=r.children.length>0;if(n&&!had)W.AE('search_result',{feature:W.CUR_F||'nearby'},{meta:false});had=n}).observe(r,{childList:true})}
 /* 개인정보 화면 가리기: 결과·입력·저장 목록 */
 ['r','rc','rcl','fvl','rv','bl','br','rtl','pl','ps','sr','sg','q','bn','ra','rb','pq','msg','rtm','bm'].forEach(function(i){var e=D.getElementById(i);if(e)e.setAttribute('data-clarity-mask','true')});
});

/* 저장 행동 */
try{var si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){var b;try{b=this.getItem(k)}catch(e){}
 var r=si.apply(this,arguments);
 try{if(this===W.localStorage&&b!==v){
  var n=function(x){try{return(JSON.parse(x)||[]).length}catch(e){return 0}};
  if(k==='ab_fav'&&n(v)>n(b))W.AE('favorite_save');
  else if(k==='ab_routes'&&n(v)>n(b))W.AE('route_save');
  else if(k==='ab_map')W.AE('map_app_set',{app:v==='k'?'kakaomap':'navermap'},{meta:false});
 }}catch(e){}
 return r}}catch(e){}

/* 후기·화장실 등록 전송 */
try{var of=W.fetch;if(of)W.fetch=function(u,o){try{var s=String(u&&u.url||u);
 if(/script\.google\.com/.test(s)){
  if(o&&o.method==='POST'){var k='review_submit';try{var j=JSON.parse(o.body);if(j&&j.kind==='add')k='toilet_add_submit'}catch(e){}W.AE(k)}
  else if(/kind=car/.test(s))W.AE('route_car_search',{},{meta:false});
 }}catch(e){}return of.apply(this,arguments)}}catch(e){}

/* 체류: 30초 이상 보면 한 번(광고 최적화용 참여 신호) */
setTimeout(function(){if(D.visibilityState==='visible')W.AE('engaged_30s')},30000);
})();
