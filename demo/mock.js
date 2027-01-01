// Demo only: answers the app's API calls in the browser with made-up data.
(function(){
  if(window.LIVE_DATA_URL){
    // Live: send the app's /api calls to the real server instead
    var open=XMLHttpRequest.prototype.open, base=window.LIVE_DATA_URL.replace(/\/$/,'');
    XMLHttpRequest.prototype.open=function(m,u){arguments[1]=String(u).replace(/^\/api\//,base+'/api/');return open.apply(this,arguments)};
    return;
  }
  var KEY='liaisons-demo';
  var seed={areas:[{area:'fas',name:'Faculty of Arts and Sciences'},{area:'hbs',name:'Business School'},{area:'gse',name:'Graduate School of Education'}],
    liaisons:[{name:'Alex Sample',role:'Web Developer',area:'fas'},{name:'Jordan Example',role:'Designer',area:'fas'},{name:'Sam Placeholder',role:'Program Manager',area:'hbs'},{name:'Casey Demo',role:'Librarian',area:'gse'}]};
  function load(){try{return JSON.parse(sessionStorage.getItem(KEY))||JSON.parse(JSON.stringify(seed))}catch(e){return JSON.parse(JSON.stringify(seed))}}
  var db=load();
  function body(b){if(b instanceof FormData){var o={};b.forEach(function(v,k){o[k]=v});return o}try{return JSON.parse(b)||{}}catch(e){return {}}}
  function slug(s){return decodeURIComponent(s).toLowerCase().replace(/[\s-]+/g,'-')}
  function handle(method,url,data){
    var m=url.match(/api\/(areas|liaisons)\/?([^\/?]*)/), list=db[m[1]], id=m[2], field=m[1]=='areas'?'area':'name';
    var hit=list.filter(function(x){return slug(x[field])==slug(id)});
    if(method=='GET')return id?hit:list;
    if(method=='POST'){var n=body(data);list.push(n);save();return n}
    if(method=='PUT'){if(hit[0])Object.assign(hit[0],body(data));save();return hit[0]||{}}
    if(method=='DELETE'){if(hit[0])list.splice(list.indexOf(hit[0]),1);save();return hit[0]||{}}
  }
  function save(){try{sessionStorage.setItem(KEY,JSON.stringify(db))}catch(e){}}
  class Fake extends EventTarget{
    open(m,u){this.m=m;this.u=u;this.readyState=1}
    setRequestHeader(){} getAllResponseHeaders(){return 'content-type: application/json'} getResponseHeader(){return 'application/json'} abort(){}
    send(data){var x=this;setTimeout(function(){
      x.responseText=x.response=JSON.stringify(handle(x.m,x.u,data));x.status=200;x.statusText='OK';x.responseURL=x.u;x.readyState=4;
      ['readystatechange','load','loadend'].forEach(function(t){var e=new Event(t);if(x['on'+t])x['on'+t](e);x.dispatchEvent(e)});
    },20)}
  }
  window.XMLHttpRequest=function(){return new Fake()};
  window.XMLHttpRequest.prototype=Fake.prototype;
  window.XMLHttpRequest.DONE=4;
})();
