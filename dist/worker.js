// src/dashboard.generated.js
var dashboard_generated_default = `(()=>{var ct=Object.create;var q=Object.defineProperty;var dt=Object.getOwnPropertyDescriptor;var xt=Object.getOwnPropertyNames;var wt=Object.getPrototypeOf,pt=Object.prototype.hasOwnProperty;var At=(M,y)=>()=>(y||M((y={exports:{}}).exports,y),y.exports);var yt=(M,y,E,k)=>{if(y&&typeof y=="object"||typeof y=="function")for(let b of xt(y))!pt.call(M,b)&&b!==E&&q(M,b,{get:()=>y[b],enumerable:!(k=dt(y,b))||k.enumerable});return M};var _t=(M,y,E)=>(E=M!=null?ct(wt(M)):{},yt(y||!M||!M.__esModule?q(E,"default",{value:M,enumerable:!0}):E,M));var rt=At((z,tt)=>{var V=(function(){var M=function(d,x){var g=236,l=17,n=d,s=E[x],r=null,t=0,h=null,o=[],v={},_=function(a,f){t=n*4+17,r=(function(e){for(var i=new Array(e),u=0;u<e;u+=1){i[u]=new Array(e);for(var c=0;c<e;c+=1)i[u][c]=null}return i})(t),B(0,0),B(t-7,0),B(0,t-7),P(),L(),U(a,f),n>=7&&N(a),h==null&&(h=gt(n,s,o)),H(h,f)},B=function(a,f){for(var e=-1;e<=7;e+=1)if(!(a+e<=-1||t<=a+e))for(var i=-1;i<=7;i+=1)f+i<=-1||t<=f+i||(0<=e&&e<=6&&(i==0||i==6)||0<=i&&i<=6&&(e==0||e==6)||2<=e&&e<=4&&2<=i&&i<=4?r[a+e][f+i]=!0:r[a+e][f+i]=!1)},C=function(){for(var a=0,f=0,e=0;e<8;e+=1){_(!0,e);var i=b.getLostPoint(v);(e==0||a>i)&&(a=i,f=e)}return f},L=function(){for(var a=8;a<t-8;a+=1)r[a][6]==null&&(r[a][6]=a%2==0);for(var f=8;f<t-8;f+=1)r[6][f]==null&&(r[6][f]=f%2==0)},P=function(){for(var a=b.getPatternPosition(n),f=0;f<a.length;f+=1)for(var e=0;e<a.length;e+=1){var i=a[f],u=a[e];if(r[i][u]==null)for(var c=-2;c<=2;c+=1)for(var p=-2;p<=2;p+=1)c==-2||c==2||p==-2||p==2||c==0&&p==0?r[i+c][u+p]=!0:r[i+c][u+p]=!1}},N=function(a){for(var f=b.getBCHTypeNumber(n),e=0;e<18;e+=1){var i=!a&&(f>>e&1)==1;r[Math.floor(e/3)][e%3+t-8-3]=i}for(var e=0;e<18;e+=1){var i=!a&&(f>>e&1)==1;r[e%3+t-8-3][Math.floor(e/3)]=i}},U=function(a,f){for(var e=s<<3|f,i=b.getBCHTypeInfo(e),u=0;u<15;u+=1){var c=!a&&(i>>u&1)==1;u<6?r[u][8]=c:u<8?r[u+1][8]=c:r[t-15+u][8]=c}for(var u=0;u<15;u+=1){var c=!a&&(i>>u&1)==1;u<8?r[8][t-u-1]=c:u<9?r[8][15-u-1+1]=c:r[8][15-u-1]=c}r[t-8][8]=!a},H=function(a,f){for(var e=-1,i=t-1,u=7,c=0,p=b.getMaskFunction(f),w=t-1;w>0;w-=2)for(w==6&&(w-=1);;){for(var D=0;D<2;D+=1)if(r[i][w-D]==null){var m=!1;c<a.length&&(m=(a[c]>>>u&1)==1);var A=p(i,w-D);A&&(m=!m),r[i][w-D]=m,u-=1,u==-1&&(c+=1,u=7)}if(i+=e,i<0||t<=i){i-=e,e=-e;break}}},S=function(a,f){for(var e=0,i=0,u=0,c=new Array(f.length),p=new Array(f.length),w=0;w<f.length;w+=1){var D=f[w].dataCount,m=f[w].totalCount-D;i=Math.max(i,D),u=Math.max(u,m),c[w]=new Array(D);for(var A=0;A<c[w].length;A+=1)c[w][A]=255&a.getBuffer()[A+e];e+=D;var R=b.getErrorCorrectPolynomial(m),I=O(c[w],R.getLength()-1),W=I.mod(R);p[w]=new Array(R.getLength()-1);for(var A=0;A<p[w].length;A+=1){var X=A+W.getLength()-p[w].length;p[w][A]=X>=0?W.getAt(X):0}}for(var Z=0,A=0;A<f.length;A+=1)Z+=f[A].totalCount;for(var Y=new Array(Z),J=0,A=0;A<i;A+=1)for(var w=0;w<f.length;w+=1)A<c[w].length&&(Y[J]=c[w][A],J+=1);for(var A=0;A<u;A+=1)for(var w=0;w<f.length;w+=1)A<p[w].length&&(Y[J]=p[w][A],J+=1);return Y},gt=function(a,f,e){for(var i=j.getRSBlocks(a,f),u=Q(),c=0;c<e.length;c+=1){var p=e[c];u.put(p.getMode(),4),u.put(p.getLength(),b.getLengthInBits(p.getMode(),a)),p.write(u)}for(var w=0,c=0;c<i.length;c+=1)w+=i[c].dataCount;if(u.getLengthInBits()>w*8)throw"code length overflow. ("+u.getLengthInBits()+">"+w*8+")";for(u.getLengthInBits()+4<=w*8&&u.put(0,4);u.getLengthInBits()%8!=0;)u.putBit(!1);for(;!(u.getLengthInBits()>=w*8||(u.put(g,8),u.getLengthInBits()>=w*8));)u.put(l,8);return S(u,i)};v.addData=function(a,f){f=f||"Byte";var e=null;switch(f){case"Numeric":e=at(a);break;case"Alphanumeric":e=ft(a);break;case"Byte":e=ot(a);break;case"Kanji":e=it(a);break;default:throw"mode:"+f}o.push(e),h=null},v.isDark=function(a,f){if(a<0||t<=a||f<0||t<=f)throw a+","+f;return r[a][f]},v.getModuleCount=function(){return t},v.make=function(){if(n<1){for(var a=1;a<40;a++){for(var f=j.getRSBlocks(a,s),e=Q(),i=0;i<o.length;i++){var u=o[i];e.put(u.getMode(),4),e.put(u.getLength(),b.getLengthInBits(u.getMode(),a)),u.write(e)}for(var c=0,i=0;i<f.length;i++)c+=f[i].dataCount;if(e.getLengthInBits()<=c*8)break}n=a}_(!1,C())},v.createTableTag=function(a,f){a=a||2,f=typeof f>"u"?a*4:f;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+f+"px;",e+='">',e+="<tbody>";for(var i=0;i<v.getModuleCount();i+=1){e+="<tr>";for(var u=0;u<v.getModuleCount();u+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+a+"px;",e+=" height: "+a+"px;",e+=" background-color: ",e+=v.isDark(i,u)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>",e},v.createSvgTag=function(a,f,e,i){var u={};typeof arguments[0]=="object"&&(u=arguments[0],a=u.cellSize,f=u.margin,e=u.alt,i=u.title),a=a||2,f=typeof f>"u"?a*4:f,e=typeof e=="string"?{text:e}:e||{},e.text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,i=typeof i=="string"?{text:i}:i||{},i.text=i.text||null,i.id=i.text?i.id||"qrcode-title":null;var c=v.getModuleCount()*a+f*2,p,w,D,m,A="",R;for(R="l"+a+",0 0,"+a+" -"+a+",0 0,-"+a+"z ",A+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',A+=u.scalable?"":' width="'+c+'px" height="'+c+'px"',A+=' viewBox="0 0 '+c+" "+c+'" ',A+=' preserveAspectRatio="xMinYMin meet"',A+=i.text||e.text?' role="img" aria-labelledby="'+K([i.id,e.id].join(" ").trim())+'"':"",A+=">",A+=i.text?'<title id="'+K(i.id)+'">'+K(i.text)+"</title>":"",A+=e.text?'<description id="'+K(e.id)+'">'+K(e.text)+"</description>":"",A+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',A+='<path d="',D=0;D<v.getModuleCount();D+=1)for(m=D*a+f,p=0;p<v.getModuleCount();p+=1)v.isDark(D,p)&&(w=p*a+f,A+="M"+w+","+m+R);return A+='" stroke="transparent" fill="black"/>',A+="</svg>",A},v.createDataURL=function(a,f){a=a||2,f=typeof f>"u"?a*4:f;var e=v.getModuleCount()*a+f*2,i=f,u=e-f;return ht(e,e,function(c,p){if(i<=c&&c<u&&i<=p&&p<u){var w=Math.floor((c-i)/a),D=Math.floor((p-i)/a);return v.isDark(D,w)?0:1}else return 1})},v.createImgTag=function(a,f,e){a=a||2,f=typeof f>"u"?a*4:f;var i=v.getModuleCount()*a+f*2,u="";return u+="<img",u+=' src="',u+=v.createDataURL(a,f),u+='"',u+=' width="',u+=i,u+='"',u+=' height="',u+=i,u+='"',e&&(u+=' alt="',u+=K(e),u+='"'),u+="/>",u};var K=function(a){for(var f="",e=0;e<a.length;e+=1){var i=a.charAt(e);switch(i){case"<":f+="&lt;";break;case">":f+="&gt;";break;case"&":f+="&amp;";break;case'"':f+="&quot;";break;default:f+=i;break}}return f},lt=function(a){var f=1;a=typeof a>"u"?f*2:a;var e=v.getModuleCount()*f+a*2,i=a,u=e-a,c,p,w,D,m,A={"\\u2588\\u2588":"\\u2588","\\u2588 ":"\\u2580"," \\u2588":"\\u2584","  ":" "},R={"\\u2588\\u2588":"\\u2580","\\u2588 ":"\\u2580"," \\u2588":" ","  ":" "},I="";for(c=0;c<e;c+=2){for(w=Math.floor((c-i)/f),D=Math.floor((c+1-i)/f),p=0;p<e;p+=1)m="\\u2588",i<=p&&p<u&&i<=c&&c<u&&v.isDark(w,Math.floor((p-i)/f))&&(m=" "),i<=p&&p<u&&i<=c+1&&c+1<u&&v.isDark(D,Math.floor((p-i)/f))?m+=" ":m+="\\u2588",I+=a<1&&c+1>=u?R[m]:A[m];I+=\`
\`}return e%2&&a>0?I.substring(0,I.length-e-1)+Array(e+1).join("\\u2580"):I.substring(0,I.length-1)};return v.createASCII=function(a,f){if(a=a||1,a<2)return lt(f);a-=1,f=typeof f>"u"?a*2:f;var e=v.getModuleCount()*a+f*2,i=f,u=e-f,c,p,w,D,m=Array(a+1).join("\\u2588\\u2588"),A=Array(a+1).join("  "),R="",I="";for(c=0;c<e;c+=1){for(w=Math.floor((c-i)/a),I="",p=0;p<e;p+=1)D=1,i<=p&&p<u&&i<=c&&c<u&&v.isDark(w,Math.floor((p-i)/a))&&(D=0),I+=D?m:A;for(w=0;w<a;w+=1)R+=I+\`
\`}return R.substring(0,R.length-1)},v.renderTo2dContext=function(a,f){f=f||2;for(var e=v.getModuleCount(),i=0;i<e;i++)for(var u=0;u<e;u++)a.fillStyle=v.isDark(i,u)?"black":"white",a.fillRect(i*f,u*f,f,f)},v};M.stringToBytesFuncs={default:function(d){for(var x=[],g=0;g<d.length;g+=1){var l=d.charCodeAt(g);x.push(l&255)}return x}},M.stringToBytes=M.stringToBytesFuncs.default,M.createStringToBytes=function(d,x){var g=(function(){for(var n=vt(d),s=function(){var L=n.read();if(L==-1)throw"eof";return L},r=0,t={};;){var h=n.read();if(h==-1)break;var o=s(),v=s(),_=s(),B=String.fromCharCode(h<<8|o),C=v<<8|_;t[B]=C,r+=1}if(r!=x)throw r+" != "+x;return t})(),l=63;return function(n){for(var s=[],r=0;r<n.length;r+=1){var t=n.charCodeAt(r);if(t<128)s.push(t);else{var h=g[n.charAt(r)];typeof h=="number"?(h&255)==h?s.push(h):(s.push(h>>>8),s.push(h&255)):s.push(l)}}return s}};var y={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},E={L:1,M:0,Q:3,H:2},k={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},b=(function(){var d=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],x=1335,g=7973,l=21522,n={},s=function(r){for(var t=0;r!=0;)t+=1,r>>>=1;return t};return n.getBCHTypeInfo=function(r){for(var t=r<<10;s(t)-s(x)>=0;)t^=x<<s(t)-s(x);return(r<<10|t)^l},n.getBCHTypeNumber=function(r){for(var t=r<<12;s(t)-s(g)>=0;)t^=g<<s(t)-s(g);return r<<12|t},n.getPatternPosition=function(r){return d[r-1]},n.getMaskFunction=function(r){switch(r){case k.PATTERN000:return function(t,h){return(t+h)%2==0};case k.PATTERN001:return function(t,h){return t%2==0};case k.PATTERN010:return function(t,h){return h%3==0};case k.PATTERN011:return function(t,h){return(t+h)%3==0};case k.PATTERN100:return function(t,h){return(Math.floor(t/2)+Math.floor(h/3))%2==0};case k.PATTERN101:return function(t,h){return t*h%2+t*h%3==0};case k.PATTERN110:return function(t,h){return(t*h%2+t*h%3)%2==0};case k.PATTERN111:return function(t,h){return(t*h%3+(t+h)%2)%2==0};default:throw"bad maskPattern:"+r}},n.getErrorCorrectPolynomial=function(r){for(var t=O([1],0),h=0;h<r;h+=1)t=t.multiply(O([1,T.gexp(h)],0));return t},n.getLengthInBits=function(r,t){if(1<=t&&t<10)switch(r){case y.MODE_NUMBER:return 10;case y.MODE_ALPHA_NUM:return 9;case y.MODE_8BIT_BYTE:return 8;case y.MODE_KANJI:return 8;default:throw"mode:"+r}else if(t<27)switch(r){case y.MODE_NUMBER:return 12;case y.MODE_ALPHA_NUM:return 11;case y.MODE_8BIT_BYTE:return 16;case y.MODE_KANJI:return 10;default:throw"mode:"+r}else if(t<41)switch(r){case y.MODE_NUMBER:return 14;case y.MODE_ALPHA_NUM:return 13;case y.MODE_8BIT_BYTE:return 16;case y.MODE_KANJI:return 12;default:throw"mode:"+r}else throw"type:"+t},n.getLostPoint=function(r){for(var t=r.getModuleCount(),h=0,o=0;o<t;o+=1)for(var v=0;v<t;v+=1){for(var _=0,B=r.isDark(o,v),C=-1;C<=1;C+=1)if(!(o+C<0||t<=o+C))for(var L=-1;L<=1;L+=1)v+L<0||t<=v+L||C==0&&L==0||B==r.isDark(o+C,v+L)&&(_+=1);_>5&&(h+=3+_-5)}for(var o=0;o<t-1;o+=1)for(var v=0;v<t-1;v+=1){var P=0;r.isDark(o,v)&&(P+=1),r.isDark(o+1,v)&&(P+=1),r.isDark(o,v+1)&&(P+=1),r.isDark(o+1,v+1)&&(P+=1),(P==0||P==4)&&(h+=3)}for(var o=0;o<t;o+=1)for(var v=0;v<t-6;v+=1)r.isDark(o,v)&&!r.isDark(o,v+1)&&r.isDark(o,v+2)&&r.isDark(o,v+3)&&r.isDark(o,v+4)&&!r.isDark(o,v+5)&&r.isDark(o,v+6)&&(h+=40);for(var v=0;v<t;v+=1)for(var o=0;o<t-6;o+=1)r.isDark(o,v)&&!r.isDark(o+1,v)&&r.isDark(o+2,v)&&r.isDark(o+3,v)&&r.isDark(o+4,v)&&!r.isDark(o+5,v)&&r.isDark(o+6,v)&&(h+=40);for(var N=0,v=0;v<t;v+=1)for(var o=0;o<t;o+=1)r.isDark(o,v)&&(N+=1);var U=Math.abs(100*N/t/t-50)/5;return h+=U*10,h},n})(),T=(function(){for(var d=new Array(256),x=new Array(256),g=0;g<8;g+=1)d[g]=1<<g;for(var g=8;g<256;g+=1)d[g]=d[g-4]^d[g-5]^d[g-6]^d[g-8];for(var g=0;g<255;g+=1)x[d[g]]=g;var l={};return l.glog=function(n){if(n<1)throw"glog("+n+")";return x[n]},l.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return d[n]},l})();function O(d,x){if(typeof d.length>"u")throw d.length+"/"+x;var g=(function(){for(var n=0;n<d.length&&d[n]==0;)n+=1;for(var s=new Array(d.length-n+x),r=0;r<d.length-n;r+=1)s[r]=d[r+n];return s})(),l={};return l.getAt=function(n){return g[n]},l.getLength=function(){return g.length},l.multiply=function(n){for(var s=new Array(l.getLength()+n.getLength()-1),r=0;r<l.getLength();r+=1)for(var t=0;t<n.getLength();t+=1)s[r+t]^=T.gexp(T.glog(l.getAt(r))+T.glog(n.getAt(t)));return O(s,0)},l.mod=function(n){if(l.getLength()-n.getLength()<0)return l;for(var s=T.glog(l.getAt(0))-T.glog(n.getAt(0)),r=new Array(l.getLength()),t=0;t<l.getLength();t+=1)r[t]=l.getAt(t);for(var t=0;t<n.getLength();t+=1)r[t]^=T.gexp(T.glog(n.getAt(t))+s);return O(r,0).mod(n)},l}var j=(function(){var d=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],x=function(n,s){var r={};return r.totalCount=n,r.dataCount=s,r},g={},l=function(n,s){switch(s){case E.L:return d[(n-1)*4+0];case E.M:return d[(n-1)*4+1];case E.Q:return d[(n-1)*4+2];case E.H:return d[(n-1)*4+3];default:return}};return g.getRSBlocks=function(n,s){var r=l(n,s);if(typeof r>"u")throw"bad rs block @ typeNumber:"+n+"/errorCorrectionLevel:"+s;for(var t=r.length/3,h=[],o=0;o<t;o+=1)for(var v=r[o*3+0],_=r[o*3+1],B=r[o*3+2],C=0;C<v;C+=1)h.push(x(_,B));return h},g})(),Q=function(){var d=[],x=0,g={};return g.getBuffer=function(){return d},g.getAt=function(l){var n=Math.floor(l/8);return(d[n]>>>7-l%8&1)==1},g.put=function(l,n){for(var s=0;s<n;s+=1)g.putBit((l>>>n-s-1&1)==1)},g.getLengthInBits=function(){return x},g.putBit=function(l){var n=Math.floor(x/8);d.length<=n&&d.push(0),l&&(d[n]|=128>>>x%8),x+=1},g},at=function(d){var x=y.MODE_NUMBER,g=d,l={};l.getMode=function(){return x},l.getLength=function(r){return g.length},l.write=function(r){for(var t=g,h=0;h+2<t.length;)r.put(n(t.substring(h,h+3)),10),h+=3;h<t.length&&(t.length-h==1?r.put(n(t.substring(h,h+1)),4):t.length-h==2&&r.put(n(t.substring(h,h+2)),7))};var n=function(r){for(var t=0,h=0;h<r.length;h+=1)t=t*10+s(r.charAt(h));return t},s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;throw"illegal char :"+r};return l},ft=function(d){var x=y.MODE_ALPHA_NUM,g=d,l={};l.getMode=function(){return x},l.getLength=function(s){return g.length},l.write=function(s){for(var r=g,t=0;t+1<r.length;)s.put(n(r.charAt(t))*45+n(r.charAt(t+1)),11),t+=2;t<r.length&&s.put(n(r.charAt(t)),6)};var n=function(s){if("0"<=s&&s<="9")return s.charCodeAt(0)-48;if("A"<=s&&s<="Z")return s.charCodeAt(0)-65+10;switch(s){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+s}};return l},ot=function(d){var x=y.MODE_8BIT_BYTE,g=d,l=M.stringToBytes(d),n={};return n.getMode=function(){return x},n.getLength=function(s){return l.length},n.write=function(s){for(var r=0;r<l.length;r+=1)s.put(l[r],8)},n},it=function(d){var x=y.MODE_KANJI,g=d,l=M.stringToBytesFuncs.SJIS;if(!l)throw"sjis not supported.";(function(r,t){var h=l(r);if(h.length!=2||(h[0]<<8|h[1])!=t)throw"sjis not supported."})("\\u53CB",38726);var n=l(d),s={};return s.getMode=function(){return x},s.getLength=function(r){return~~(n.length/2)},s.write=function(r){for(var t=n,h=0;h+1<t.length;){var o=(255&t[h])<<8|255&t[h+1];if(33088<=o&&o<=40956)o-=33088;else if(57408<=o&&o<=60351)o-=49472;else throw"illegal char at "+(h+1)+"/"+o;o=(o>>>8&255)*192+(o&255),r.put(o,13),h+=2}if(h<t.length)throw"illegal char at "+(h+1)},s},$=function(){var d=[],x={};return x.writeByte=function(g){d.push(g&255)},x.writeShort=function(g){x.writeByte(g),x.writeByte(g>>>8)},x.writeBytes=function(g,l,n){l=l||0,n=n||g.length;for(var s=0;s<n;s+=1)x.writeByte(g[s+l])},x.writeString=function(g){for(var l=0;l<g.length;l+=1)x.writeByte(g.charCodeAt(l))},x.toByteArray=function(){return d},x.toString=function(){var g="";g+="[";for(var l=0;l<d.length;l+=1)l>0&&(g+=","),g+=d[l];return g+="]",g},x},ut=function(){var d=0,x=0,g=0,l="",n={},s=function(t){l+=String.fromCharCode(r(t&63))},r=function(t){if(!(t<0)){if(t<26)return 65+t;if(t<52)return 97+(t-26);if(t<62)return 48+(t-52);if(t==62)return 43;if(t==63)return 47}throw"n:"+t};return n.writeByte=function(t){for(d=d<<8|t&255,x+=8,g+=1;x>=6;)s(d>>>x-6),x-=6},n.flush=function(){if(x>0&&(s(d<<6-x),d=0,x=0),g%3!=0)for(var t=3-g%3,h=0;h<t;h+=1)l+="="},n.toString=function(){return l},n},vt=function(d){var x=d,g=0,l=0,n=0,s={};s.read=function(){for(;n<8;){if(g>=x.length){if(n==0)return-1;throw"unexpected end of file./"+n}var t=x.charAt(g);if(g+=1,t=="=")return n=0,-1;if(t.match(/^\\s$/))continue;l=l<<6|r(t.charCodeAt(0)),n+=6}var h=l>>>n-8&255;return n-=8,h};var r=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(t==43)return 62;if(t==47)return 63;throw"c:"+t};return s},st=function(d,x){var g=d,l=x,n=new Array(d*x),s={};s.setPixel=function(o,v,_){n[v*g+o]=_},s.write=function(o){o.writeString("GIF87a"),o.writeShort(g),o.writeShort(l),o.writeByte(128),o.writeByte(0),o.writeByte(0),o.writeByte(0),o.writeByte(0),o.writeByte(0),o.writeByte(255),o.writeByte(255),o.writeByte(255),o.writeString(","),o.writeShort(0),o.writeShort(0),o.writeShort(g),o.writeShort(l),o.writeByte(0);var v=2,_=t(v);o.writeByte(v);for(var B=0;_.length-B>255;)o.writeByte(255),o.writeBytes(_,B,255),B+=255;o.writeByte(_.length-B),o.writeBytes(_,B,_.length-B),o.writeByte(0),o.writeString(";")};var r=function(o){var v=o,_=0,B=0,C={};return C.write=function(L,P){if(L>>>P)throw"length over";for(;_+P>=8;)v.writeByte(255&(L<<_|B)),P-=8-_,L>>>=8-_,B=0,_=0;B=L<<_|B,_=_+P},C.flush=function(){_>0&&v.writeByte(B)},C},t=function(o){for(var v=1<<o,_=(1<<o)+1,B=o+1,C=h(),L=0;L<v;L+=1)C.add(String.fromCharCode(L));C.add(String.fromCharCode(v)),C.add(String.fromCharCode(_));var P=$(),N=r(P);N.write(v,B);var U=0,H=String.fromCharCode(n[U]);for(U+=1;U<n.length;){var S=String.fromCharCode(n[U]);U+=1,C.contains(H+S)?H=H+S:(N.write(C.indexOf(H),B),C.size()<4095&&(C.size()==1<<B&&(B+=1),C.add(H+S)),H=S)}return N.write(C.indexOf(H),B),N.write(_,B),N.flush(),P.toByteArray()},h=function(){var o={},v=0,_={};return _.add=function(B){if(_.contains(B))throw"dup key:"+B;o[B]=v,v+=1},_.size=function(){return v},_.indexOf=function(B){return o[B]},_.contains=function(B){return typeof o[B]<"u"},_};return s},ht=function(d,x,g){for(var l=st(d,x),n=0;n<x;n+=1)for(var s=0;s<d;s+=1)l.setPixel(s,n,g(s,n));var r=$();l.write(r);for(var t=ut(),h=r.toByteArray(),o=0;o<h.length;o+=1)t.writeByte(h[o]);return t.flush(),"data:image/gif;base64,"+t};return M})();(function(){V.stringToBytesFuncs["UTF-8"]=function(M){function y(E){for(var k=[],b=0;b<E.length;b++){var T=E.charCodeAt(b);T<128?k.push(T):T<2048?k.push(192|T>>6,128|T&63):T<55296||T>=57344?k.push(224|T>>12,128|T>>6&63,128|T&63):(b++,T=65536+((T&1023)<<10|E.charCodeAt(b)&1023),k.push(240|T>>18,128|T>>12&63,128|T>>6&63,128|T&63))}return k}return y(M)}})();(function(M){typeof define=="function"&&define.amd?define([],M):typeof z=="object"&&(tt.exports=M())})(function(){return V})});var et=_t(rt(),1),F=M=>document.querySelector(M),Bt=F("form"),G=F("#msg"),nt=F("dialog");document.querySelectorAll("article button").forEach(M=>M.onclick=async()=>{let y=M.parentElement.querySelector("a");if(M.dataset.q){let E=(0,et.default)(0,"M");E.addData(y.href),E.make(),F("#img").innerHTML=E.createSvgTag(4,16),F("#label").textContent=y.textContent+" \\xB7 \\u4EC5\\u4F9B\\u672C\\u4EBA\\u626B\\u7801",nt.showModal()}else try{await navigator.clipboard.writeText(y.href),M.textContent="\\u5DF2\\u590D\\u5236",setTimeout(()=>M.textContent="\\u590D\\u5236",1600)}catch{prompt("\\u590D\\u5236\\u8BBF\\u5BA2\\u5730\\u5740",y.href)}});F("dialog button").onclick=()=>nt.close();F("#check").onclick=async M=>{let y=M.currentTarget;y.disabled=!0,G.textContent="\\u6B63\\u5728\\u68C0\\u6D4B\\u6765\\u6E90\\uFF0C\\u8BF7\\u7A0D\\u5019\\u2026";try{let E=new URLSearchParams(new FormData(Bt));E.set("action","preview");let k=await fetch(location.pathname,{method:"POST",body:E});if(!k.ok)throw Error();let b=await k.json();G.textContent=new Date(b.time).toLocaleString()+" \\xB7 \\u666E\\u901A\\u8282\\u70B9 "+b.total+" \\xB7 \\u53BB\\u91CD "+b.duplicates+" \\xB7 WARP "+b.warp+\`
\`+b.sources.join(\`
\`),F("#names").textContent=b.names.join(\`
\`);for(let T of document.querySelectorAll("article")){let O=b.stats[T.dataset.t];O&&(T.querySelector("small").textContent=O.count+" \\u6761  "+Object.entries(O.reasons).map(([j,Q])=>j+" \\xD7"+Q).join(" \\xB7 "))}}catch{G.textContent="\\u68C0\\u6D4B\\u5931\\u8D25\\uFF0C\\u8BF7\\u68C0\\u67E5\\u6765\\u6E90\\u3001\\u683C\\u5F0F\\u6216\\u91CD\\u65B0\\u6253\\u5F00\\u672C\\u9875\\u3002\\u672A\\u4FDD\\u5B58\\u66F4\\u6539\\u3002"}finally{y.disabled=!1}};})();
`;

// node_modules/yaml/browser/dist/nodes/identity.js
var ALIAS = Symbol.for("yaml.alias");
var DOC = Symbol.for("yaml.document");
var MAP = Symbol.for("yaml.map");
var PAIR = Symbol.for("yaml.pair");
var SCALAR = Symbol.for("yaml.scalar");
var SEQ = Symbol.for("yaml.seq");
var NODE_TYPE = Symbol.for("yaml.node.type");
var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
function isCollection(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case MAP:
      case SEQ:
        return true;
    }
  return false;
}
function isNode(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case ALIAS:
      case MAP:
      case SCALAR:
      case SEQ:
        return true;
    }
  return false;
}
var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;

// node_modules/yaml/browser/dist/visit.js
var BREAK = Symbol("break visit");
var SKIP = Symbol("skip children");
var REMOVE = Symbol("remove node");
function visit(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    visit_(null, node, visitor_, Object.freeze([]));
}
visit.BREAK = BREAK;
visit.SKIP = SKIP;
visit.REMOVE = REMOVE;
function visit_(key, node, visitor, path) {
  const ctrl = callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visit_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0; i < node.items.length; ++i) {
        const ci = visit_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = visit_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = visit_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
async function visitAsync(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    await visitAsync_(null, node, visitor_, Object.freeze([]));
}
visitAsync.BREAK = BREAK;
visitAsync.SKIP = SKIP;
visitAsync.REMOVE = REMOVE;
async function visitAsync_(key, node, visitor, path) {
  const ctrl = await callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visitAsync_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0; i < node.items.length; ++i) {
        const ci = await visitAsync_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = await visitAsync_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = await visitAsync_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
function initVisitor(visitor) {
  if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
    return Object.assign({
      Alias: visitor.Node,
      Map: visitor.Node,
      Scalar: visitor.Node,
      Seq: visitor.Node
    }, visitor.Value && {
      Map: visitor.Value,
      Scalar: visitor.Value,
      Seq: visitor.Value
    }, visitor.Collection && {
      Map: visitor.Collection,
      Seq: visitor.Collection
    }, visitor);
  }
  return visitor;
}
function callVisitor(key, node, visitor, path) {
  if (typeof visitor === "function")
    return visitor(key, node, path);
  if (isMap(node))
    return visitor.Map?.(key, node, path);
  if (isSeq(node))
    return visitor.Seq?.(key, node, path);
  if (isPair(node))
    return visitor.Pair?.(key, node, path);
  if (isScalar(node))
    return visitor.Scalar?.(key, node, path);
  if (isAlias(node))
    return visitor.Alias?.(key, node, path);
  return void 0;
}
function replaceNode(key, path, node) {
  const parent = path[path.length - 1];
  if (isCollection(parent)) {
    parent.items[key] = node;
  } else if (isPair(parent)) {
    if (key === "key")
      parent.key = node;
    else
      parent.value = node;
  } else if (isDocument(parent)) {
    parent.contents = node;
  } else {
    const pt = isAlias(parent) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${pt} parent`);
  }
}

// node_modules/yaml/browser/dist/doc/directives.js
var escapeChars = {
  "!": "%21",
  ",": "%2C",
  "[": "%5B",
  "]": "%5D",
  "{": "%7B",
  "}": "%7D"
};
var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
var Directives = class _Directives {
  constructor(yaml, tags) {
    this.docStart = null;
    this.docEnd = false;
    this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
    this.tags = Object.assign({}, _Directives.defaultTags, tags);
  }
  clone() {
    const copy = new _Directives(this.yaml, this.tags);
    copy.docStart = this.docStart;
    return copy;
  }
  /**
   * During parsing, get a Directives instance for the current document and
   * update the stream state according to the current version's spec.
   */
  atDocument() {
    const res = new _Directives(this.yaml, this.tags);
    switch (this.yaml.version) {
      case "1.1":
        this.atNextDocument = true;
        break;
      case "1.2":
        this.atNextDocument = false;
        this.yaml = {
          explicit: _Directives.defaultYaml.explicit,
          version: "1.2"
        };
        this.tags = Object.assign({}, _Directives.defaultTags);
        break;
    }
    return res;
  }
  /**
   * @param onError - May be called even if the action was successful
   * @returns `true` on success
   */
  add(line, onError) {
    if (this.atNextDocument) {
      this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
      this.tags = Object.assign({}, _Directives.defaultTags);
      this.atNextDocument = false;
    }
    const parts = line.trim().split(/[ \t]+/);
    const name = parts.shift();
    switch (name) {
      case "%TAG": {
        if (parts.length !== 2) {
          onError(0, "%TAG directive should contain exactly two parts");
          if (parts.length < 2)
            return false;
        }
        const [handle, prefix] = parts;
        this.tags[handle] = prefix;
        return true;
      }
      case "%YAML": {
        this.yaml.explicit = true;
        if (parts.length !== 1) {
          onError(0, "%YAML directive should contain exactly one part");
          return false;
        }
        const [version] = parts;
        if (version === "1.1" || version === "1.2") {
          this.yaml.version = version;
          return true;
        } else {
          const isValid = /^\d+\.\d+$/.test(version);
          onError(6, `Unsupported YAML version ${version}`, isValid);
          return false;
        }
      }
      default:
        onError(0, `Unknown directive ${name}`, true);
        return false;
    }
  }
  /**
   * Resolves a tag, matching handles to those defined in %TAG directives.
   *
   * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
   *   `'!local'` tag, or `null` if unresolvable.
   */
  tagName(source, onError) {
    if (source === "!")
      return "!";
    if (source[0] !== "!") {
      onError(`Not a valid tag: ${source}`);
      return null;
    }
    if (source[1] === "<") {
      const verbatim = source.slice(2, -1);
      if (verbatim === "!" || verbatim === "!!") {
        onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
        return null;
      }
      if (source[source.length - 1] !== ">")
        onError("Verbatim tags must end with a >");
      return verbatim;
    }
    const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
    if (!suffix)
      onError(`The ${source} tag has no suffix`);
    const prefix = this.tags[handle];
    if (prefix) {
      try {
        return prefix + decodeURIComponent(suffix);
      } catch (error) {
        onError(String(error));
        return null;
      }
    }
    if (handle === "!")
      return source;
    onError(`Could not resolve tag: ${source}`);
    return null;
  }
  /**
   * Given a fully resolved tag, returns its printable string form,
   * taking into account current tag prefixes and defaults.
   */
  tagString(tag) {
    for (const [handle, prefix] of Object.entries(this.tags)) {
      if (tag.startsWith(prefix))
        return handle + escapeTagName(tag.substring(prefix.length));
    }
    return tag[0] === "!" ? tag : `!<${tag}>`;
  }
  toString(doc) {
    const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
    const tagEntries = Object.entries(this.tags);
    let tagNames;
    if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
      const tags = {};
      visit(doc.contents, (_key, node) => {
        if (isNode(node) && node.tag)
          tags[node.tag] = true;
      });
      tagNames = Object.keys(tags);
    } else
      tagNames = [];
    for (const [handle, prefix] of tagEntries) {
      if (handle === "!!" && prefix === "tag:yaml.org,2002:")
        continue;
      if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
        lines.push(`%TAG ${handle} ${prefix}`);
    }
    return lines.join("\n");
  }
};
Directives.defaultYaml = { explicit: false, version: "1.2" };
Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };

// node_modules/yaml/browser/dist/doc/anchors.js
function anchorIsValid(anchor) {
  if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
    const sa = JSON.stringify(anchor);
    const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
    throw new Error(msg);
  }
  return true;
}
function anchorNames(root) {
  const anchors = /* @__PURE__ */ new Set();
  visit(root, {
    Value(_key, node) {
      if (node.anchor)
        anchors.add(node.anchor);
    }
  });
  return anchors;
}
function findNewAnchor(prefix, exclude) {
  for (let i = 1; true; ++i) {
    const name = `${prefix}${i}`;
    if (!exclude.has(name))
      return name;
  }
}
function createNodeAnchors(doc, prefix) {
  const aliasObjects = [];
  const sourceObjects = /* @__PURE__ */ new Map();
  let prevAnchors = null;
  return {
    onAnchor: (source) => {
      aliasObjects.push(source);
      prevAnchors ?? (prevAnchors = anchorNames(doc));
      const anchor = findNewAnchor(prefix, prevAnchors);
      prevAnchors.add(anchor);
      return anchor;
    },
    /**
     * With circular references, the source node is only resolved after all
     * of its child nodes are. This is why anchors are set only after all of
     * the nodes have been created.
     */
    setAnchors: () => {
      for (const source of aliasObjects) {
        const ref = sourceObjects.get(source);
        if (typeof ref === "object" && ref.anchor && (isScalar(ref.node) || isCollection(ref.node))) {
          ref.node.anchor = ref.anchor;
        } else {
          const error = new Error("Failed to resolve repeated object (this should not happen)");
          error.source = source;
          throw error;
        }
      }
    },
    sourceObjects
  };
}

// node_modules/yaml/browser/dist/doc/applyReviver.js
function applyReviver(reviver, obj, key, val) {
  if (val && typeof val === "object") {
    if (Array.isArray(val)) {
      for (let i = 0, len = val.length; i < len; ++i) {
        const v0 = val[i];
        const v1 = applyReviver(reviver, val, String(i), v0);
        if (v1 === void 0)
          delete val[i];
        else if (v1 !== v0)
          val[i] = v1;
      }
    } else if (val instanceof Map) {
      for (const k of Array.from(val.keys())) {
        const v0 = val.get(k);
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === void 0)
          val.delete(k);
        else if (v1 !== v0)
          val.set(k, v1);
      }
    } else if (val instanceof Set) {
      for (const v0 of Array.from(val)) {
        const v1 = applyReviver(reviver, val, v0, v0);
        if (v1 === void 0)
          val.delete(v0);
        else if (v1 !== v0) {
          val.delete(v0);
          val.add(v1);
        }
      }
    } else {
      for (const [k, v0] of Object.entries(val)) {
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === void 0)
          delete val[k];
        else if (v1 !== v0)
          val[k] = v1;
      }
    }
  }
  return reviver.call(obj, key, val);
}

// node_modules/yaml/browser/dist/nodes/toJS.js
function toJS(value2, arg, ctx) {
  if (Array.isArray(value2))
    return value2.map((v, i) => toJS(v, String(i), ctx));
  if (value2 && typeof value2.toJSON === "function") {
    if (!ctx || !hasAnchor(value2))
      return value2.toJSON(arg, ctx);
    const data = { aliasCount: 0, count: 1, res: void 0 };
    ctx.anchors.set(value2, data);
    ctx.onCreate = (res2) => {
      data.res = res2;
      delete ctx.onCreate;
    };
    const res = value2.toJSON(arg, ctx);
    if (ctx.onCreate)
      ctx.onCreate(res);
    return res;
  }
  if (typeof value2 === "bigint" && !ctx?.keep)
    return Number(value2);
  return value2;
}

// node_modules/yaml/browser/dist/nodes/Node.js
var NodeBase = class {
  constructor(type) {
    Object.defineProperty(this, NODE_TYPE, { value: type });
  }
  /** Create a copy of this node.  */
  clone() {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /** A plain JavaScript representation of this node. */
  toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    if (!isDocument(doc))
      throw new TypeError("A document argument is required");
    const ctx = {
      anchors: /* @__PURE__ */ new Map(),
      doc,
      keep: true,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this, "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res: res2 } of ctx.anchors.values())
        onAnchor(res2, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
};

// node_modules/yaml/browser/dist/nodes/Alias.js
var Alias = class extends NodeBase {
  constructor(source) {
    super(ALIAS);
    this.source = source;
    Object.defineProperty(this, "tag", {
      set() {
        throw new Error("Alias nodes cannot have tags");
      }
    });
  }
  /**
   * Resolve the value of this alias within `doc`, finding the last
   * instance of the `source` anchor before this node.
   */
  resolve(doc, ctx) {
    if (ctx?.maxAliasCount === 0)
      throw new ReferenceError("Alias resolution is disabled");
    let nodes;
    if (ctx?.aliasResolveCache) {
      nodes = ctx.aliasResolveCache;
    } else {
      nodes = [];
      visit(doc, {
        Node: (_key, node) => {
          if (isAlias(node) || hasAnchor(node))
            nodes.push(node);
        }
      });
      if (ctx)
        ctx.aliasResolveCache = nodes;
    }
    let found = void 0;
    for (const node of nodes) {
      if (node === this)
        break;
      if (node.anchor === this.source)
        found = node;
    }
    if (found && ctx) {
      const { anchors, doc: doc2, maxAliasCount } = ctx;
      let data = anchors.get(found);
      if (!data) {
        toJS(found, null, ctx);
        data = anchors.get(found);
      }
      if (data?.res === void 0) {
        const msg = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(msg);
      }
      if (maxAliasCount >= 0) {
        data.count += 1;
        if (data.aliasCount === 0)
          data.aliasCount = getAliasCount(doc2, found, anchors);
        if (data.count * data.aliasCount > maxAliasCount) {
          const msg = "Excessive alias count indicates a resource exhaustion attack";
          throw new ReferenceError(msg);
        }
      }
    }
    return found;
  }
  toJSON(_arg, ctx) {
    if (!ctx)
      return { source: this.source };
    const source = this.resolve(ctx.doc, ctx);
    if (!source) {
      const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
      throw new ReferenceError(msg);
    }
    return ctx.anchors.get(source).res;
  }
  toString(ctx, _onComment, _onChompKeep) {
    const src = `*${this.source}`;
    if (ctx) {
      anchorIsValid(this.source);
      if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
        const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new Error(msg);
      }
      if (ctx.implicitKey)
        return `${src} `;
    }
    return src;
  }
};
function getAliasCount(doc, node, anchors) {
  if (isAlias(node)) {
    const source = node.resolve(doc);
    const anchor = anchors && source && anchors.get(source);
    return anchor ? anchor.count * anchor.aliasCount : 0;
  } else if (isCollection(node)) {
    let count = 0;
    for (const item of node.items) {
      const c = getAliasCount(doc, item, anchors);
      if (c > count)
        count = c;
    }
    return count;
  } else if (isPair(node)) {
    const kc = getAliasCount(doc, node.key, anchors);
    const vc = getAliasCount(doc, node.value, anchors);
    return Math.max(kc, vc);
  }
  return 1;
}

// node_modules/yaml/browser/dist/nodes/Scalar.js
var isScalarValue = (value2) => !value2 || typeof value2 !== "function" && typeof value2 !== "object";
var Scalar = class extends NodeBase {
  constructor(value2) {
    super(SCALAR);
    this.value = value2;
  }
  toJSON(arg, ctx) {
    return ctx?.keep ? this.value : toJS(this.value, arg, ctx);
  }
  toString() {
    return String(this.value);
  }
};
Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
Scalar.PLAIN = "PLAIN";
Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";

// node_modules/yaml/browser/dist/doc/createNode.js
var defaultTagPrefix = "tag:yaml.org,2002:";
function findTagObject(value2, tagName, tags) {
  if (tagName) {
    const match = tags.filter((t) => t.tag === tagName);
    const tagObj = match.find((t) => !t.format) ?? match[0];
    if (!tagObj)
      throw new Error(`Tag ${tagName} not found`);
    return tagObj;
  }
  return tags.find((t) => t.identify?.(value2) && !t.format);
}
function createNode(value2, tagName, ctx) {
  if (isDocument(value2))
    value2 = value2.contents;
  if (isNode(value2))
    return value2;
  if (isPair(value2)) {
    const map2 = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
    map2.items.push(value2);
    return map2;
  }
  if (value2 instanceof String || value2 instanceof Number || value2 instanceof Boolean || typeof BigInt !== "undefined" && value2 instanceof BigInt) {
    value2 = value2.valueOf();
  }
  const { aliasDuplicateObjects, onAnchor, onTagObj, schema: schema4, sourceObjects } = ctx;
  let ref = void 0;
  if (aliasDuplicateObjects && value2 && typeof value2 === "object") {
    ref = sourceObjects.get(value2);
    if (ref) {
      ref.anchor ?? (ref.anchor = onAnchor(value2));
      return new Alias(ref.anchor);
    } else {
      ref = { anchor: null, node: null };
      sourceObjects.set(value2, ref);
    }
  }
  if (tagName?.startsWith("!!"))
    tagName = defaultTagPrefix + tagName.slice(2);
  let tagObj = findTagObject(value2, tagName, schema4.tags);
  if (!tagObj) {
    if (value2 && typeof value2.toJSON === "function") {
      value2 = value2.toJSON();
    }
    if (!value2 || typeof value2 !== "object") {
      const node2 = new Scalar(value2);
      if (ref)
        ref.node = node2;
      return node2;
    }
    tagObj = value2 instanceof Map ? schema4[MAP] : Symbol.iterator in Object(value2) ? schema4[SEQ] : schema4[MAP];
  }
  if (onTagObj) {
    onTagObj(tagObj);
    delete ctx.onTagObj;
  }
  const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value2, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value2, ctx) : new Scalar(value2);
  if (tagName)
    node.tag = tagName;
  else if (!tagObj.default)
    node.tag = tagObj.tag;
  if (ref)
    ref.node = node;
  return node;
}

// node_modules/yaml/browser/dist/nodes/Collection.js
function collectionFromPath(schema4, path, value2) {
  let v = value2;
  for (let i = path.length - 1; i >= 0; --i) {
    const k = path[i];
    if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
      const a = [];
      a[k] = v;
      v = a;
    } else {
      v = /* @__PURE__ */ new Map([[k, v]]);
    }
  }
  return createNode(v, void 0, {
    aliasDuplicateObjects: false,
    keepUndefined: false,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema: schema4,
    sourceObjects: /* @__PURE__ */ new Map()
  });
}
var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
var Collection = class extends NodeBase {
  constructor(type, schema4) {
    super(type);
    Object.defineProperty(this, "schema", {
      value: schema4,
      configurable: true,
      enumerable: false,
      writable: true
    });
  }
  /**
   * Create a copy of this collection.
   *
   * @param schema - If defined, overwrites the original's schema
   */
  clone(schema4) {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (schema4)
      copy.schema = schema4;
    copy.items = copy.items.map((it) => isNode(it) || isPair(it) ? it.clone(schema4) : it);
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /**
   * Adds a value to the collection. For `!!map` and `!!omap` the value must
   * be a Pair instance or a `{ key, value }` object, which may not have a key
   * that already exists in the map.
   */
  addIn(path, value2) {
    if (isEmptyPath(path))
      this.add(value2);
    else {
      const [key, ...rest] = path;
      const node = this.get(key, true);
      if (isCollection(node))
        node.addIn(rest, value2);
      else if (node === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value2));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
  /**
   * Removes a value from the collection.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.delete(key);
    const node = this.get(key, true);
    if (isCollection(node))
      return node.deleteIn(rest);
    else
      throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(path, keepScalar) {
    const [key, ...rest] = path;
    const node = this.get(key, true);
    if (rest.length === 0)
      return !keepScalar && isScalar(node) ? node.value : node;
    else
      return isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
  }
  hasAllNullValues(allowScalar) {
    return this.items.every((node) => {
      if (!isPair(node))
        return false;
      const n = node.value;
      return n == null || allowScalar && isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
    });
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   */
  hasIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.has(key);
    const node = this.get(key, true);
    return isCollection(node) ? node.hasIn(rest) : false;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(path, value2) {
    const [key, ...rest] = path;
    if (rest.length === 0) {
      this.set(key, value2);
    } else {
      const node = this.get(key, true);
      if (isCollection(node))
        node.setIn(rest, value2);
      else if (node === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value2));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyComment.js
var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
function indentComment(comment, indent) {
  if (/^\n+$/.test(comment))
    return comment.substring(1);
  return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
}
var lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;

// node_modules/yaml/browser/dist/stringify/foldFlowLines.js
var FOLD_FLOW = "flow";
var FOLD_BLOCK = "block";
var FOLD_QUOTED = "quoted";
function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
  if (!lineWidth || lineWidth < 0)
    return text;
  if (lineWidth < minContentWidth)
    minContentWidth = 0;
  const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
  if (text.length <= endStep)
    return text;
  const folds = [];
  const escapedFolds = {};
  let end = lineWidth - indent.length;
  if (typeof indentAtStart === "number") {
    if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
      folds.push(0);
    else
      end = lineWidth - indentAtStart;
  }
  let split = void 0;
  let prev = void 0;
  let overflow = false;
  let i = -1;
  let escStart = -1;
  let escEnd = -1;
  if (mode === FOLD_BLOCK) {
    i = consumeMoreIndentedLines(text, i, indent.length);
    if (i !== -1)
      end = i + endStep;
  }
  for (let ch; ch = text[i += 1]; ) {
    if (mode === FOLD_QUOTED && ch === "\\") {
      escStart = i;
      switch (text[i + 1]) {
        case "x":
          i += 3;
          break;
        case "u":
          i += 5;
          break;
        case "U":
          i += 9;
          break;
        default:
          i += 1;
      }
      escEnd = i;
    }
    if (ch === "\n") {
      if (mode === FOLD_BLOCK)
        i = consumeMoreIndentedLines(text, i, indent.length);
      end = i + indent.length + endStep;
      split = void 0;
    } else {
      if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
        const next = text[i + 1];
        if (next && next !== " " && next !== "\n" && next !== "	")
          split = i;
      }
      if (i >= end) {
        if (split) {
          folds.push(split);
          end = split + endStep;
          split = void 0;
        } else if (mode === FOLD_QUOTED) {
          while (prev === " " || prev === "	") {
            prev = ch;
            ch = text[i += 1];
            overflow = true;
          }
          const j = i > escEnd + 1 ? i - 2 : escStart - 1;
          if (escapedFolds[j])
            return text;
          folds.push(j);
          escapedFolds[j] = true;
          end = j + endStep;
          split = void 0;
        } else {
          overflow = true;
        }
      }
    }
    prev = ch;
  }
  if (overflow && onOverflow)
    onOverflow();
  if (folds.length === 0)
    return text;
  if (onFold)
    onFold();
  let res = text.slice(0, folds[0]);
  for (let i2 = 0; i2 < folds.length; ++i2) {
    const fold = folds[i2];
    const end2 = folds[i2 + 1] || text.length;
    if (fold === 0)
      res = `
${indent}${text.slice(0, end2)}`;
    else {
      if (mode === FOLD_QUOTED && escapedFolds[fold])
        res += `${text[fold]}\\`;
      res += `
${indent}${text.slice(fold + 1, end2)}`;
    }
  }
  return res;
}
function consumeMoreIndentedLines(text, i, indent) {
  let end = i;
  let start = i + 1;
  let ch = text[start];
  while (ch === " " || ch === "	") {
    if (i < start + indent) {
      ch = text[++i];
    } else {
      do {
        ch = text[++i];
      } while (ch && ch !== "\n");
      end = i;
      start = i + 1;
      ch = text[start];
    }
  }
  return end;
}

// node_modules/yaml/browser/dist/stringify/stringifyString.js
var getFoldOptions = (ctx, isBlock2) => ({
  indentAtStart: isBlock2 ? ctx.indent.length : ctx.indentAtStart,
  lineWidth: ctx.options.lineWidth,
  minContentWidth: ctx.options.minContentWidth
});
var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
function lineLengthOverLimit(str, lineWidth, indentLength) {
  if (!lineWidth || lineWidth < 0)
    return false;
  const limit = lineWidth - indentLength;
  const strLen = str.length;
  if (strLen <= limit)
    return false;
  for (let i = 0, start = 0; i < strLen; ++i) {
    if (str[i] === "\n") {
      if (i - start > limit)
        return true;
      start = i + 1;
      if (strLen - start <= limit)
        return false;
    }
  }
  return true;
}
function doubleQuotedString(value2, ctx) {
  const json = JSON.stringify(value2);
  if (ctx.options.doubleQuotedAsJSON)
    return json;
  const { implicitKey } = ctx;
  const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
  const indent = ctx.indent || (containsDocumentMarker(value2) ? "  " : "");
  let str = "";
  let start = 0;
  for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
    if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
      str += json.slice(start, i) + "\\ ";
      i += 1;
      start = i;
      ch = "\\";
    }
    if (ch === "\\")
      switch (json[i + 1]) {
        case "u":
          {
            str += json.slice(start, i);
            const code = json.substr(i + 2, 4);
            switch (code) {
              case "0000":
                str += "\\0";
                break;
              case "0007":
                str += "\\a";
                break;
              case "000b":
                str += "\\v";
                break;
              case "001b":
                str += "\\e";
                break;
              case "0085":
                str += "\\N";
                break;
              case "00a0":
                str += "\\_";
                break;
              case "2028":
                str += "\\L";
                break;
              case "2029":
                str += "\\P";
                break;
              default:
                if (code.substr(0, 2) === "00")
                  str += "\\x" + code.substr(2);
                else
                  str += json.substr(i, 6);
            }
            i += 5;
            start = i + 1;
          }
          break;
        case "n":
          if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
            i += 1;
          } else {
            str += json.slice(start, i) + "\n\n";
            while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
              str += "\n";
              i += 2;
            }
            str += indent;
            if (json[i + 2] === " ")
              str += "\\";
            i += 1;
            start = i + 1;
          }
          break;
        default:
          i += 1;
      }
  }
  str = start ? str + json.slice(start) : json;
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_QUOTED, getFoldOptions(ctx, false));
}
function singleQuotedString(value2, ctx) {
  if (ctx.options.singleQuote === false || ctx.implicitKey && value2.includes("\n") || /[ \t]\n|\n[ \t]/.test(value2))
    return doubleQuotedString(value2, ctx);
  const indent = ctx.indent || (containsDocumentMarker(value2) ? "  " : "");
  const res = "'" + value2.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
  return ctx.implicitKey ? res : foldFlowLines(res, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function quotedString(value2, ctx) {
  const { singleQuote } = ctx.options;
  let qs;
  if (singleQuote === false)
    qs = doubleQuotedString;
  else {
    const hasDouble = value2.includes('"');
    const hasSingle = value2.includes("'");
    if (hasDouble && !hasSingle)
      qs = singleQuotedString;
    else if (hasSingle && !hasDouble)
      qs = doubleQuotedString;
    else
      qs = singleQuote ? singleQuotedString : doubleQuotedString;
  }
  return qs(value2, ctx);
}
var blockEndNewlines;
try {
  blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
} catch {
  blockEndNewlines = /\n+(?!\n|$)/g;
}
function blockString({ comment, type, value: value2 }, ctx, onComment, onChompKeep) {
  const { blockQuote, commentString, lineWidth } = ctx.options;
  if (!blockQuote || /\n[\t ]+$/.test(value2)) {
    return quotedString(value2, ctx);
  }
  const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value2) ? "  " : "");
  const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.BLOCK_FOLDED ? false : type === Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value2, lineWidth, indent.length);
  if (!value2)
    return literal ? "|\n" : ">\n";
  let chomp;
  let endStart;
  for (endStart = value2.length; endStart > 0; --endStart) {
    const ch = value2[endStart - 1];
    if (ch !== "\n" && ch !== "	" && ch !== " ")
      break;
  }
  let end = value2.substring(endStart);
  const endNlPos = end.indexOf("\n");
  if (endNlPos === -1) {
    chomp = "-";
  } else if (value2 === end || endNlPos !== end.length - 1) {
    chomp = "+";
    if (onChompKeep)
      onChompKeep();
  } else {
    chomp = "";
  }
  if (end) {
    value2 = value2.slice(0, -end.length);
    if (end[end.length - 1] === "\n")
      end = end.slice(0, -1);
    end = end.replace(blockEndNewlines, `$&${indent}`);
  }
  let startWithSpace = false;
  let startEnd;
  let startNlPos = -1;
  for (startEnd = 0; startEnd < value2.length; ++startEnd) {
    const ch = value2[startEnd];
    if (ch === " ")
      startWithSpace = true;
    else if (ch === "\n")
      startNlPos = startEnd;
    else
      break;
  }
  let start = value2.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
  if (start) {
    value2 = value2.substring(start.length);
    start = start.replace(/\n+/g, `$&${indent}`);
  }
  const indentSize = indent ? "2" : "1";
  let header = (startWithSpace ? indentSize : "") + chomp;
  if (comment) {
    header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
    if (onComment)
      onComment();
  }
  if (!literal) {
    const foldedValue = value2.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
    let literalFallback = false;
    const foldOptions = getFoldOptions(ctx, true);
    if (blockQuote !== "folded" && type !== Scalar.BLOCK_FOLDED) {
      foldOptions.onOverflow = () => {
        literalFallback = true;
      };
    }
    const body = foldFlowLines(`${start}${foldedValue}${end}`, indent, FOLD_BLOCK, foldOptions);
    if (!literalFallback)
      return `>${header}
${indent}${body}`;
  }
  value2 = value2.replace(/\n+/g, `$&${indent}`);
  return `|${header}
${indent}${start}${value2}${end}`;
}
function plainString(item, ctx, onComment, onChompKeep) {
  const { type, value: value2 } = item;
  const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
  if (implicitKey && value2.includes("\n") || inFlow && /[[\]{},]/.test(value2)) {
    return quotedString(value2, ctx);
  }
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value2)) {
    return implicitKey || inFlow || !value2.includes("\n") ? quotedString(value2, ctx) : blockString(item, ctx, onComment, onChompKeep);
  }
  if (!implicitKey && !inFlow && type !== Scalar.PLAIN && value2.includes("\n")) {
    return blockString(item, ctx, onComment, onChompKeep);
  }
  if (containsDocumentMarker(value2)) {
    if (indent === "") {
      ctx.forceBlockIndent = true;
      return blockString(item, ctx, onComment, onChompKeep);
    } else if (implicitKey && indent === indentStep) {
      return quotedString(value2, ctx);
    }
  }
  const str = value2.replace(/\n+/g, `$&
${indent}`);
  if (actualString) {
    const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
    const { compat, tags } = ctx.doc.schema;
    if (tags.some(test) || compat?.some(test))
      return quotedString(value2, ctx);
  }
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function stringifyString(item, ctx, onComment, onChompKeep) {
  const { implicitKey, inFlow } = ctx;
  const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
  let { type } = item;
  if (type !== Scalar.QUOTE_DOUBLE) {
    if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
      type = Scalar.QUOTE_DOUBLE;
  }
  const _stringify = (_type) => {
    switch (_type) {
      case Scalar.BLOCK_FOLDED:
      case Scalar.BLOCK_LITERAL:
        return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
      case Scalar.QUOTE_DOUBLE:
        return doubleQuotedString(ss.value, ctx);
      case Scalar.QUOTE_SINGLE:
        return singleQuotedString(ss.value, ctx);
      case Scalar.PLAIN:
        return plainString(ss, ctx, onComment, onChompKeep);
      default:
        return null;
    }
  };
  let res = _stringify(type);
  if (res === null) {
    const { defaultKeyType, defaultStringType } = ctx.options;
    const t = implicitKey && defaultKeyType || defaultStringType;
    res = _stringify(t);
    if (res === null)
      throw new Error(`Unsupported default string type ${t}`);
  }
  return res;
}

// node_modules/yaml/browser/dist/stringify/stringify.js
function createStringifyContext(doc, options) {
  const opt = Object.assign({
    blockQuote: true,
    commentString: stringifyComment,
    defaultKeyType: null,
    defaultStringType: "PLAIN",
    directives: null,
    doubleQuotedAsJSON: false,
    doubleQuotedMinMultiLineLength: 40,
    falseStr: "false",
    flowCollectionPadding: true,
    indentSeq: true,
    lineWidth: 80,
    minContentWidth: 20,
    nullStr: "null",
    simpleKeys: false,
    singleQuote: null,
    trailingComma: false,
    trueStr: "true",
    verifyAliasOrder: true
  }, doc.schema.toStringOptions, options);
  let inFlow;
  switch (opt.collectionStyle) {
    case "block":
      inFlow = false;
      break;
    case "flow":
      inFlow = true;
      break;
    default:
      inFlow = null;
  }
  return {
    anchors: /* @__PURE__ */ new Set(),
    doc,
    flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
    inFlow,
    options: opt
  };
}
function getTagObject(tags, item) {
  if (item.tag) {
    const match = tags.filter((t) => t.tag === item.tag);
    if (match.length > 0)
      return match.find((t) => t.format === item.format) ?? match[0];
  }
  let tagObj = void 0;
  let obj;
  if (isScalar(item)) {
    obj = item.value;
    let match = tags.filter((t) => t.identify?.(obj));
    if (match.length > 1) {
      const testMatch = match.filter((t) => t.test);
      if (testMatch.length > 0)
        match = testMatch;
    }
    tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
  } else {
    obj = item;
    tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
  }
  if (!tagObj) {
    const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
    throw new Error(`Tag not resolved for ${name} value`);
  }
  return tagObj;
}
function stringifyProps(node, tagObj, { anchors, doc }) {
  if (!doc.directives)
    return "";
  const props = [];
  const anchor = (isScalar(node) || isCollection(node)) && node.anchor;
  if (anchor && anchorIsValid(anchor)) {
    anchors.add(anchor);
    props.push(`&${anchor}`);
  }
  const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
  if (tag)
    props.push(doc.directives.tagString(tag));
  return props.join(" ");
}
function stringify(item, ctx, onComment, onChompKeep) {
  if (isPair(item))
    return item.toString(ctx, onComment, onChompKeep);
  if (isAlias(item)) {
    if (ctx.doc.directives)
      return item.toString(ctx);
    if (ctx.resolvedAliases?.has(item)) {
      throw new TypeError(`Cannot stringify circular structure without alias nodes`);
    } else {
      if (ctx.resolvedAliases)
        ctx.resolvedAliases.add(item);
      else
        ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
      item = item.resolve(ctx.doc);
    }
  }
  let tagObj = void 0;
  const node = isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
  tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
  const props = stringifyProps(node, tagObj, ctx);
  if (props.length > 0)
    ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
  const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : isScalar(node) ? stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
  if (!props)
    return str;
  return isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
}

// node_modules/yaml/browser/dist/stringify/stringifyPair.js
function stringifyPair({ key, value: value2 }, ctx, onComment, onChompKeep) {
  const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
  let keyComment = isNode(key) && key.comment || null;
  if (simpleKeys) {
    if (keyComment) {
      throw new Error("With simple keys, key nodes cannot have comments");
    }
    if (isCollection(key) || !isNode(key) && typeof key === "object") {
      const msg = "With simple keys, collection cannot be used as a key value";
      throw new Error(msg);
    }
  }
  let explicitKey = !simpleKeys && (!key || keyComment && value2 == null && !ctx.inFlow || isCollection(key) || (isScalar(key) ? key.type === Scalar.BLOCK_FOLDED || key.type === Scalar.BLOCK_LITERAL : typeof key === "object"));
  ctx = Object.assign({}, ctx, {
    allNullValues: false,
    implicitKey: !explicitKey && (simpleKeys || !allNullValues),
    indent: indent + indentStep
  });
  let keyCommentDone = false;
  let chompKeep = false;
  let str = stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
  if (!explicitKey && !ctx.inFlow && str.length > 1024) {
    if (simpleKeys)
      throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    explicitKey = true;
  }
  if (ctx.inFlow) {
    if (allNullValues || value2 == null) {
      if (keyCommentDone && onComment)
        onComment();
      return str === "" ? "?" : explicitKey ? `? ${str}` : str;
    }
  } else if (allNullValues && !simpleKeys || value2 == null && explicitKey) {
    str = `? ${str}`;
    if (keyComment && !keyCommentDone) {
      str += lineComment(str, ctx.indent, commentString(keyComment));
    } else if (chompKeep && onChompKeep)
      onChompKeep();
    return str;
  }
  if (keyCommentDone)
    keyComment = null;
  if (explicitKey) {
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
    str = `? ${str}
${indent}:`;
  } else {
    str = `${str}:`;
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
  }
  let vsb, vcb, valueComment;
  if (isNode(value2)) {
    vsb = !!value2.spaceBefore;
    vcb = value2.commentBefore;
    valueComment = value2.comment;
  } else {
    vsb = false;
    vcb = null;
    valueComment = null;
    if (value2 && typeof value2 === "object")
      value2 = doc.createNode(value2);
  }
  ctx.implicitKey = false;
  if (!explicitKey && !keyComment && isScalar(value2))
    ctx.indentAtStart = str.length + 1;
  chompKeep = false;
  if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && isSeq(value2) && !value2.flow && !value2.tag && !value2.anchor) {
    ctx.indent = ctx.indent.substring(2);
  }
  let valueCommentDone = false;
  const valueStr = stringify(value2, ctx, () => valueCommentDone = true, () => chompKeep = true);
  let ws = " ";
  if (keyComment || vsb || vcb) {
    ws = vsb ? "\n" : "";
    if (vcb) {
      const cs = commentString(vcb);
      ws += `
${indentComment(cs, ctx.indent)}`;
    }
    if (valueStr === "" && !ctx.inFlow) {
      if (ws === "\n" && valueComment)
        ws = "\n\n";
    } else {
      ws += `
${ctx.indent}`;
    }
  } else if (!explicitKey && isCollection(value2)) {
    const vs0 = valueStr[0];
    const nl0 = valueStr.indexOf("\n");
    const hasNewline = nl0 !== -1;
    const flow = ctx.inFlow ?? value2.flow ?? value2.items.length === 0;
    if (hasNewline || !flow) {
      let hasPropsLine = false;
      if (hasNewline && (vs0 === "&" || vs0 === "!")) {
        let sp0 = valueStr.indexOf(" ");
        if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
          sp0 = valueStr.indexOf(" ", sp0 + 1);
        }
        if (sp0 === -1 || nl0 < sp0)
          hasPropsLine = true;
      }
      if (!hasPropsLine)
        ws = `
${ctx.indent}`;
    }
  } else if (valueStr === "" || valueStr[0] === "\n") {
    ws = "";
  }
  str += ws + valueStr;
  if (ctx.inFlow) {
    if (valueCommentDone && onComment)
      onComment();
  } else if (valueComment && !valueCommentDone) {
    str += lineComment(str, ctx.indent, commentString(valueComment));
  } else if (chompKeep && onChompKeep) {
    onChompKeep();
  }
  return str;
}

// node_modules/yaml/browser/dist/log.js
function warn(logLevel, warning) {
  if (logLevel === "debug" || logLevel === "warn") {
    console.warn(warning);
  }
}

// node_modules/yaml/browser/dist/schema/yaml-1.1/merge.js
var MERGE_KEY = "<<";
var merge = {
  identify: (value2) => value2 === MERGE_KEY || typeof value2 === "symbol" && value2.description === MERGE_KEY,
  default: "key",
  tag: "tag:yaml.org,2002:merge",
  test: /^<<$/,
  resolve: () => Object.assign(new Scalar(Symbol(MERGE_KEY)), {
    addToJSMap: addMergeToJSMap
  }),
  stringify: () => MERGE_KEY
};
var isMergeKey = (ctx, key) => (merge.identify(key) || isScalar(key) && (!key.type || key.type === Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
function addMergeToJSMap(ctx, map2, value2) {
  const source = resolveAliasValue(ctx, value2);
  if (isSeq(source))
    for (const it of source.items)
      mergeValue(ctx, map2, it);
  else if (Array.isArray(source))
    for (const it of source)
      mergeValue(ctx, map2, it);
  else
    mergeValue(ctx, map2, source);
}
function mergeValue(ctx, map2, value2) {
  const source = resolveAliasValue(ctx, value2);
  if (!isMap(source))
    throw new Error("Merge sources must be maps or map aliases");
  const srcMap = source.toJSON(null, ctx, Map);
  for (const [key, value3] of srcMap) {
    if (map2 instanceof Map) {
      if (!map2.has(key))
        map2.set(key, value3);
    } else if (map2 instanceof Set) {
      map2.add(key);
    } else if (!Object.prototype.hasOwnProperty.call(map2, key)) {
      Object.defineProperty(map2, key, {
        value: value3,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }
  return map2;
}
function resolveAliasValue(ctx, value2) {
  return ctx && isAlias(value2) ? value2.resolve(ctx.doc, ctx) : value2;
}

// node_modules/yaml/browser/dist/nodes/addPairToJSMap.js
function addPairToJSMap(ctx, map2, { key, value: value2 }) {
  if (isNode(key) && key.addToJSMap)
    key.addToJSMap(ctx, map2, value2);
  else if (isMergeKey(ctx, key))
    addMergeToJSMap(ctx, map2, value2);
  else {
    const jsKey = toJS(key, "", ctx);
    if (map2 instanceof Map) {
      map2.set(jsKey, toJS(value2, jsKey, ctx));
    } else if (map2 instanceof Set) {
      map2.add(jsKey);
    } else {
      const stringKey = stringifyKey(key, jsKey, ctx);
      const jsValue = toJS(value2, stringKey, ctx);
      if (stringKey in map2)
        Object.defineProperty(map2, stringKey, {
          value: jsValue,
          writable: true,
          enumerable: true,
          configurable: true
        });
      else
        map2[stringKey] = jsValue;
    }
  }
  return map2;
}
function stringifyKey(key, jsKey, ctx) {
  if (jsKey === null)
    return "";
  if (typeof jsKey !== "object")
    return String(jsKey);
  if (isNode(key) && ctx?.doc) {
    const strCtx = createStringifyContext(ctx.doc, {});
    strCtx.anchors = /* @__PURE__ */ new Set();
    for (const node of ctx.anchors.keys())
      strCtx.anchors.add(node.anchor);
    strCtx.inFlow = true;
    strCtx.inStringifyKey = true;
    const strKey = key.toString(strCtx);
    if (!ctx.mapKeyWarned) {
      let jsonStr = JSON.stringify(strKey);
      if (jsonStr.length > 40)
        jsonStr = jsonStr.substring(0, 36) + '..."';
      warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
      ctx.mapKeyWarned = true;
    }
    return strKey;
  }
  return JSON.stringify(jsKey);
}

// node_modules/yaml/browser/dist/nodes/Pair.js
function createPair(key, value2, ctx) {
  const k = createNode(key, void 0, ctx);
  const v = createNode(value2, void 0, ctx);
  return new Pair(k, v);
}
var Pair = class _Pair {
  constructor(key, value2 = null) {
    Object.defineProperty(this, NODE_TYPE, { value: PAIR });
    this.key = key;
    this.value = value2;
  }
  clone(schema4) {
    let { key, value: value2 } = this;
    if (isNode(key))
      key = key.clone(schema4);
    if (isNode(value2))
      value2 = value2.clone(schema4);
    return new _Pair(key, value2);
  }
  toJSON(_, ctx) {
    const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    return addPairToJSMap(ctx, pair, this);
  }
  toString(ctx, onComment, onChompKeep) {
    return ctx?.doc ? stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyCollection.js
function stringifyCollection(collection, ctx, options) {
  const flow = ctx.inFlow ?? collection.flow;
  const stringify4 = flow ? stringifyFlowCollection : stringifyBlockCollection;
  return stringify4(collection, ctx, options);
}
function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
  const { indent, options: { commentString } } = ctx;
  const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
  let chompKeep = false;
  const lines = [];
  for (let i = 0; i < items.length; ++i) {
    const item = items[i];
    let comment2 = null;
    if (isNode(item)) {
      if (!chompKeep && item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
      if (item.comment)
        comment2 = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (!chompKeep && ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
      }
    }
    chompKeep = false;
    let str2 = stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
    if (comment2)
      str2 += lineComment(str2, itemIndent, commentString(comment2));
    if (chompKeep && comment2)
      chompKeep = false;
    lines.push(blockItemPrefix + str2);
  }
  let str;
  if (lines.length === 0) {
    str = flowChars.start + flowChars.end;
  } else {
    str = lines[0];
    for (let i = 1; i < lines.length; ++i) {
      const line = lines[i];
      str += line ? `
${indent}${line}` : "\n";
    }
  }
  if (comment) {
    str += "\n" + indentComment(commentString(comment), indent);
    if (onComment)
      onComment();
  } else if (chompKeep && onChompKeep)
    onChompKeep();
  return str;
}
function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
  const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
  itemIndent += indentStep;
  const itemCtx = Object.assign({}, ctx, {
    indent: itemIndent,
    inFlow: true,
    type: null
  });
  let reqNewline = false;
  let linesAtValue = 0;
  const lines = [];
  for (let i = 0; i < items.length; ++i) {
    const item = items[i];
    let comment = null;
    if (isNode(item)) {
      if (item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, false);
      if (item.comment)
        comment = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, false);
        if (ik.comment)
          reqNewline = true;
      }
      const iv = isNode(item.value) ? item.value : null;
      if (iv) {
        if (iv.comment)
          comment = iv.comment;
        if (iv.commentBefore)
          reqNewline = true;
      } else if (item.value == null && ik?.comment) {
        comment = ik.comment;
      }
    }
    if (comment)
      reqNewline = true;
    let str = stringify(item, itemCtx, () => comment = null);
    reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
    if (i < items.length - 1) {
      str += ",";
    } else if (ctx.options.trailingComma) {
      if (ctx.options.lineWidth > 0) {
        reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
      }
      if (reqNewline) {
        str += ",";
      }
    }
    if (comment)
      str += lineComment(str, itemIndent, commentString(comment));
    lines.push(str);
    linesAtValue = lines.length;
  }
  const { start, end } = flowChars;
  if (lines.length === 0) {
    return start + end;
  } else {
    if (!reqNewline) {
      const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
      reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
    }
    if (reqNewline) {
      let str = start;
      for (const line of lines)
        str += line ? `
${indentStep}${indent}${line}` : "\n";
      return `${str}
${indent}${end}`;
    } else {
      return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
    }
  }
}
function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
  if (comment && chompKeep)
    comment = comment.replace(/^\n+/, "");
  if (comment) {
    const ic = indentComment(commentString(comment), indent);
    lines.push(ic.trimStart());
  }
}

// node_modules/yaml/browser/dist/nodes/YAMLMap.js
function findPair(items, key) {
  const k = isScalar(key) ? key.value : key;
  for (const it of items) {
    if (isPair(it)) {
      if (it.key === key || it.key === k)
        return it;
      if (isScalar(it.key) && it.key.value === k)
        return it;
    }
  }
  return void 0;
}
var YAMLMap = class extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:map";
  }
  constructor(schema4) {
    super(MAP, schema4);
    this.items = [];
  }
  /**
   * A generic collection parsing method that can be extended
   * to other node classes that inherit from YAMLMap
   */
  static from(schema4, obj, ctx) {
    const { keepUndefined, replacer } = ctx;
    const map2 = new this(schema4);
    const add = (key, value2) => {
      if (typeof replacer === "function")
        value2 = replacer.call(obj, key, value2);
      else if (Array.isArray(replacer) && !replacer.includes(key))
        return;
      if (value2 !== void 0 || keepUndefined)
        map2.items.push(createPair(key, value2, ctx));
    };
    if (obj instanceof Map) {
      for (const [key, value2] of obj)
        add(key, value2);
    } else if (obj && typeof obj === "object") {
      for (const key of Object.keys(obj))
        add(key, obj[key]);
    }
    if (typeof schema4.sortMapEntries === "function") {
      map2.items.sort(schema4.sortMapEntries);
    }
    return map2;
  }
  /**
   * Adds a value to the collection.
   *
   * @param overwrite - If not set `true`, using a key that is already in the
   *   collection will throw. Otherwise, overwrites the previous value.
   */
  add(pair, overwrite) {
    let _pair;
    if (isPair(pair))
      _pair = pair;
    else if (!pair || typeof pair !== "object" || !("key" in pair)) {
      _pair = new Pair(pair, pair?.value);
    } else
      _pair = new Pair(pair.key, pair.value);
    const prev = findPair(this.items, _pair.key);
    const sortEntries = this.schema?.sortMapEntries;
    if (prev) {
      if (!overwrite)
        throw new Error(`Key ${_pair.key} already set`);
      if (isScalar(prev.value) && isScalarValue(_pair.value))
        prev.value.value = _pair.value;
      else
        prev.value = _pair.value;
    } else if (sortEntries) {
      const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
      if (i === -1)
        this.items.push(_pair);
      else
        this.items.splice(i, 0, _pair);
    } else {
      this.items.push(_pair);
    }
  }
  delete(key) {
    const it = findPair(this.items, key);
    if (!it)
      return false;
    const del = this.items.splice(this.items.indexOf(it), 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const it = findPair(this.items, key);
    const node = it?.value;
    return (!keepScalar && isScalar(node) ? node.value : node) ?? void 0;
  }
  has(key) {
    return !!findPair(this.items, key);
  }
  set(key, value2) {
    this.add(new Pair(key, value2), true);
  }
  /**
   * @param ctx - Conversion context, originally set in Document#toJS()
   * @param {Class} Type - If set, forces the returned collection type
   * @returns Instance of Type, Map, or Object
   */
  toJSON(_, ctx, Type) {
    const map2 = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    if (ctx?.onCreate)
      ctx.onCreate(map2);
    for (const item of this.items)
      addPairToJSMap(ctx, map2, item);
    return map2;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    for (const item of this.items) {
      if (!isPair(item))
        throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
    }
    if (!ctx.allNullValues && this.hasAllNullValues(false))
      ctx = Object.assign({}, ctx, { allNullValues: true });
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "",
      flowChars: { start: "{", end: "}" },
      itemIndent: ctx.indent || "",
      onChompKeep,
      onComment
    });
  }
};

// node_modules/yaml/browser/dist/schema/common/map.js
var map = {
  collection: "map",
  default: true,
  nodeClass: YAMLMap,
  tag: "tag:yaml.org,2002:map",
  resolve(map2, onError) {
    if (!isMap(map2))
      onError("Expected a mapping for this tag");
    return map2;
  },
  createNode: (schema4, obj, ctx) => YAMLMap.from(schema4, obj, ctx)
};

// node_modules/yaml/browser/dist/nodes/YAMLSeq.js
var YAMLSeq = class extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:seq";
  }
  constructor(schema4) {
    super(SEQ, schema4);
    this.items = [];
  }
  add(value2) {
    this.items.push(value2);
  }
  /**
   * Removes a value from the collection.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   *
   * @returns `true` if the item was found and removed.
   */
  delete(key) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return false;
    const del = this.items.splice(idx, 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return void 0;
    const it = this.items[idx];
    return !keepScalar && isScalar(it) ? it.value : it;
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   */
  has(key) {
    const idx = asItemIndex(key);
    return typeof idx === "number" && idx < this.items.length;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   *
   * If `key` does not contain a representation of an integer, this will throw.
   * It may be wrapped in a `Scalar`.
   */
  set(key, value2) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      throw new Error(`Expected a valid index, not ${key}.`);
    const prev = this.items[idx];
    if (isScalar(prev) && isScalarValue(value2))
      prev.value = value2;
    else
      this.items[idx] = value2;
  }
  toJSON(_, ctx) {
    const seq2 = [];
    if (ctx?.onCreate)
      ctx.onCreate(seq2);
    let i = 0;
    for (const item of this.items)
      seq2.push(toJS(item, String(i++), ctx));
    return seq2;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "- ",
      flowChars: { start: "[", end: "]" },
      itemIndent: (ctx.indent || "") + "  ",
      onChompKeep,
      onComment
    });
  }
  static from(schema4, obj, ctx) {
    const { replacer } = ctx;
    const seq2 = new this(schema4);
    if (obj && Symbol.iterator in Object(obj)) {
      let i = 0;
      for (let it of obj) {
        if (typeof replacer === "function") {
          const key = obj instanceof Set ? it : String(i++);
          it = replacer.call(obj, key, it);
        }
        seq2.items.push(createNode(it, void 0, ctx));
      }
    }
    return seq2;
  }
};
function asItemIndex(key) {
  let idx = isScalar(key) ? key.value : key;
  if (idx && typeof idx === "string")
    idx = Number(idx);
  return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
}

// node_modules/yaml/browser/dist/schema/common/seq.js
var seq = {
  collection: "seq",
  default: true,
  nodeClass: YAMLSeq,
  tag: "tag:yaml.org,2002:seq",
  resolve(seq2, onError) {
    if (!isSeq(seq2))
      onError("Expected a sequence for this tag");
    return seq2;
  },
  createNode: (schema4, obj, ctx) => YAMLSeq.from(schema4, obj, ctx)
};

// node_modules/yaml/browser/dist/schema/common/string.js
var string = {
  identify: (value2) => typeof value2 === "string",
  default: true,
  tag: "tag:yaml.org,2002:str",
  resolve: (str) => str,
  stringify(item, ctx, onComment, onChompKeep) {
    ctx = Object.assign({ actualString: true }, ctx);
    return stringifyString(item, ctx, onComment, onChompKeep);
  }
};

// node_modules/yaml/browser/dist/schema/common/null.js
var nullTag = {
  identify: (value2) => value2 == null,
  createNode: () => new Scalar(null),
  default: true,
  tag: "tag:yaml.org,2002:null",
  test: /^(?:~|[Nn]ull|NULL)?$/,
  resolve: () => new Scalar(null),
  stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
};

// node_modules/yaml/browser/dist/schema/core/bool.js
var boolTag = {
  identify: (value2) => typeof value2 === "boolean",
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
  resolve: (str) => new Scalar(str[0] === "t" || str[0] === "T"),
  stringify({ source, value: value2 }, ctx) {
    if (source && boolTag.test.test(source)) {
      const sv = source[0] === "t" || source[0] === "T";
      if (value2 === sv)
        return source;
    }
    return value2 ? ctx.options.trueStr : ctx.options.falseStr;
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyNumber.js
function stringifyNumber({ format, minFractionDigits, tag, value: value2 }) {
  if (typeof value2 === "bigint")
    return String(value2);
  const num = typeof value2 === "number" ? value2 : Number(value2);
  if (!isFinite(num))
    return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
  let n = Object.is(value2, -0) ? "-0" : JSON.stringify(value2);
  if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
    let i = n.indexOf(".");
    if (i < 0) {
      i = n.length;
      n += ".";
    }
    let d = minFractionDigits - (n.length - i - 1);
    while (d-- > 0)
      n += "0";
  }
  return n;
}

// node_modules/yaml/browser/dist/schema/core/float.js
var floatNaN = {
  identify: (value2) => typeof value2 === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp = {
  identify: (value2) => typeof value2 === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str),
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float = {
  identify: (value2) => typeof value2 === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str));
    const dot = str.indexOf(".");
    if (dot !== -1 && str[str.length - 1] === "0")
      node.minFractionDigits = str.length - dot - 1;
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/core/int.js
var intIdentify = (value2) => typeof value2 === "bigint" || Number.isInteger(value2);
var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
function intStringify(node, radix, prefix) {
  const { value: value2 } = node;
  if (intIdentify(value2) && value2 >= 0)
    return prefix + value2.toString(radix);
  return stringifyNumber(node);
}
var intOct = {
  identify: (value2) => intIdentify(value2) && value2 >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^0o[0-7]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
  stringify: (node) => intStringify(node, 8, "0o")
};
var int = {
  identify: intIdentify,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex = {
  identify: (value2) => intIdentify(value2) && value2 >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^0x[0-9a-fA-F]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
  stringify: (node) => intStringify(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/core/schema.js
var schema = [
  map,
  seq,
  string,
  nullTag,
  boolTag,
  intOct,
  int,
  intHex,
  floatNaN,
  floatExp,
  float
];

// node_modules/yaml/browser/dist/schema/json/schema.js
function intIdentify2(value2) {
  return typeof value2 === "bigint" || Number.isInteger(value2);
}
var stringifyJSON = ({ value: value2 }) => JSON.stringify(value2);
var jsonScalars = [
  {
    identify: (value2) => typeof value2 === "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (str) => str,
    stringify: stringifyJSON
  },
  {
    identify: (value2) => value2 == null,
    createNode: () => new Scalar(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^null$/,
    resolve: () => null,
    stringify: stringifyJSON
  },
  {
    identify: (value2) => typeof value2 === "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^true$|^false$/,
    resolve: (str) => str === "true",
    stringify: stringifyJSON
  },
  {
    identify: intIdentify2,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^-?(?:0|[1-9][0-9]*)$/,
    resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
    stringify: ({ value: value2 }) => intIdentify2(value2) ? value2.toString() : JSON.stringify(value2)
  },
  {
    identify: (value2) => typeof value2 === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
    resolve: (str) => parseFloat(str),
    stringify: stringifyJSON
  }
];
var jsonError = {
  default: true,
  tag: "",
  test: /^/,
  resolve(str, onError) {
    onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
    return str;
  }
};
var schema2 = [map, seq].concat(jsonScalars, jsonError);

// node_modules/yaml/browser/dist/schema/yaml-1.1/binary.js
var binary = {
  identify: (value2) => value2 instanceof Uint8Array,
  // Buffer inherits from Uint8Array
  default: false,
  tag: "tag:yaml.org,2002:binary",
  /**
   * Returns a Buffer in node and an Uint8Array in browsers
   *
   * To use the resulting buffer as an image, you'll want to do something like:
   *
   *   const blob = new Blob([buffer], { type: 'image/jpeg' })
   *   document.querySelector('#photo').src = URL.createObjectURL(blob)
   */
  resolve(src, onError) {
    if (typeof atob === "function") {
      const str = atob(src.replace(/[\n\r]/g, ""));
      const buffer = new Uint8Array(str.length);
      for (let i = 0; i < str.length; ++i)
        buffer[i] = str.charCodeAt(i);
      return buffer;
    } else {
      onError("This environment does not support reading binary tags; either Buffer or atob is required");
      return src;
    }
  },
  stringify({ comment, type, value: value2 }, ctx, onComment, onChompKeep) {
    if (!value2)
      return "";
    const buf = value2;
    let str;
    if (typeof btoa === "function") {
      let s = "";
      for (let i = 0; i < buf.length; ++i)
        s += String.fromCharCode(buf[i]);
      str = btoa(s);
    } else {
      throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
    }
    type ?? (type = Scalar.BLOCK_LITERAL);
    if (type !== Scalar.QUOTE_DOUBLE) {
      const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
      const n = Math.ceil(str.length / lineWidth);
      const lines = new Array(n);
      for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
        lines[i] = str.substr(o, lineWidth);
      }
      str = lines.join(type === Scalar.BLOCK_LITERAL ? "\n" : " ");
    }
    return stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/pairs.js
function resolvePairs(seq2, onError) {
  if (isSeq(seq2)) {
    for (let i = 0; i < seq2.items.length; ++i) {
      let item = seq2.items[i];
      if (isPair(item))
        continue;
      else if (isMap(item)) {
        if (item.items.length > 1)
          onError("Each pair must have its own sequence indicator");
        const pair = item.items[0] || new Pair(new Scalar(null));
        if (item.commentBefore)
          pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
        if (item.comment) {
          const cn = pair.value ?? pair.key;
          cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
        }
        item = pair;
      }
      seq2.items[i] = isPair(item) ? item : new Pair(item);
    }
  } else
    onError("Expected a sequence for this tag");
  return seq2;
}
function createPairs(schema4, iterable, ctx) {
  const { replacer } = ctx;
  const pairs2 = new YAMLSeq(schema4);
  pairs2.tag = "tag:yaml.org,2002:pairs";
  let i = 0;
  if (iterable && Symbol.iterator in Object(iterable))
    for (let it of iterable) {
      if (typeof replacer === "function")
        it = replacer.call(iterable, String(i++), it);
      let key, value2;
      if (Array.isArray(it)) {
        if (it.length === 2) {
          key = it[0];
          value2 = it[1];
        } else
          throw new TypeError(`Expected [key, value] tuple: ${it}`);
      } else if (it && it instanceof Object) {
        const keys2 = Object.keys(it);
        if (keys2.length === 1) {
          key = keys2[0];
          value2 = it[key];
        } else {
          throw new TypeError(`Expected tuple with one key, not ${keys2.length} keys`);
        }
      } else {
        key = it;
      }
      pairs2.items.push(createPair(key, value2, ctx));
    }
  return pairs2;
}
var pairs = {
  collection: "seq",
  default: false,
  tag: "tag:yaml.org,2002:pairs",
  resolve: resolvePairs,
  createNode: createPairs
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/omap.js
var YAMLOMap = class _YAMLOMap extends YAMLSeq {
  constructor() {
    super();
    this.add = YAMLMap.prototype.add.bind(this);
    this.delete = YAMLMap.prototype.delete.bind(this);
    this.get = YAMLMap.prototype.get.bind(this);
    this.has = YAMLMap.prototype.has.bind(this);
    this.set = YAMLMap.prototype.set.bind(this);
    this.tag = _YAMLOMap.tag;
  }
  /**
   * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
   * but TypeScript won't allow widening the signature of a child method.
   */
  toJSON(_, ctx) {
    if (!ctx)
      return super.toJSON(_);
    const map2 = /* @__PURE__ */ new Map();
    if (ctx?.onCreate)
      ctx.onCreate(map2);
    for (const pair of this.items) {
      let key, value2;
      if (isPair(pair)) {
        key = toJS(pair.key, "", ctx);
        value2 = toJS(pair.value, key, ctx);
      } else {
        key = toJS(pair, "", ctx);
      }
      if (map2.has(key))
        throw new Error("Ordered maps must not include duplicate keys");
      map2.set(key, value2);
    }
    return map2;
  }
  static from(schema4, iterable, ctx) {
    const pairs2 = createPairs(schema4, iterable, ctx);
    const omap2 = new this();
    omap2.items = pairs2.items;
    return omap2;
  }
};
YAMLOMap.tag = "tag:yaml.org,2002:omap";
var omap = {
  collection: "seq",
  identify: (value2) => value2 instanceof Map,
  nodeClass: YAMLOMap,
  default: false,
  tag: "tag:yaml.org,2002:omap",
  resolve(seq2, onError) {
    const pairs2 = resolvePairs(seq2, onError);
    const seenKeys = [];
    for (const { key } of pairs2.items) {
      if (isScalar(key)) {
        if (seenKeys.includes(key.value)) {
          onError(`Ordered maps must not include duplicate keys: ${key.value}`);
        } else {
          seenKeys.push(key.value);
        }
      }
    }
    return Object.assign(new YAMLOMap(), pairs2);
  },
  createNode: (schema4, iterable, ctx) => YAMLOMap.from(schema4, iterable, ctx)
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/bool.js
function boolStringify({ value: value2, source }, ctx) {
  const boolObj = value2 ? trueTag : falseTag;
  if (source && boolObj.test.test(source))
    return source;
  return value2 ? ctx.options.trueStr : ctx.options.falseStr;
}
var trueTag = {
  identify: (value2) => value2 === true,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
  resolve: () => new Scalar(true),
  stringify: boolStringify
};
var falseTag = {
  identify: (value2) => value2 === false,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
  resolve: () => new Scalar(false),
  stringify: boolStringify
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/float.js
var floatNaN2 = {
  identify: (value2) => typeof value2 === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp2 = {
  identify: (value2) => typeof value2 === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str.replace(/_/g, "")),
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float2 = {
  identify: (value2) => typeof value2 === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str.replace(/_/g, "")));
    const dot = str.indexOf(".");
    if (dot !== -1) {
      const f = str.substring(dot + 1).replace(/_/g, "");
      if (f[f.length - 1] === "0")
        node.minFractionDigits = f.length;
    }
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/int.js
var intIdentify3 = (value2) => typeof value2 === "bigint" || Number.isInteger(value2);
function intResolve2(str, offset, radix, { intAsBigInt }) {
  const sign = str[0];
  if (sign === "-" || sign === "+")
    offset += 1;
  str = str.substring(offset).replace(/_/g, "");
  if (intAsBigInt) {
    switch (radix) {
      case 2:
        str = `0b${str}`;
        break;
      case 8:
        str = `0o${str}`;
        break;
      case 16:
        str = `0x${str}`;
        break;
    }
    const n2 = BigInt(str);
    return sign === "-" ? BigInt(-1) * n2 : n2;
  }
  const n = parseInt(str, radix);
  return sign === "-" ? -1 * n : n;
}
function intStringify2(node, radix, prefix) {
  const { value: value2 } = node;
  if (intIdentify3(value2)) {
    const str = value2.toString(radix);
    return value2 < 0 ? "-" + prefix + str.substr(1) : prefix + str;
  }
  return stringifyNumber(node);
}
var intBin = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "BIN",
  test: /^[-+]?0b[0-1_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 2, opt),
  stringify: (node) => intStringify2(node, 2, "0b")
};
var intOct2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^[-+]?0[0-7_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 1, 8, opt),
  stringify: (node) => intStringify2(node, 8, "0")
};
var int2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9][0-9_]*$/,
  resolve: (str, _onError, opt) => intResolve2(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^[-+]?0x[0-9a-fA-F_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 16, opt),
  stringify: (node) => intStringify2(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/set.js
var YAMLSet = class _YAMLSet extends YAMLMap {
  constructor(schema4) {
    super(schema4);
    this.tag = _YAMLSet.tag;
  }
  add(key) {
    let pair;
    if (isPair(key))
      pair = key;
    else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
      pair = new Pair(key.key, null);
    else
      pair = new Pair(key, null);
    const prev = findPair(this.items, pair.key);
    if (!prev)
      this.items.push(pair);
  }
  /**
   * If `keepPair` is `true`, returns the Pair matching `key`.
   * Otherwise, returns the value of that Pair's key.
   */
  get(key, keepPair) {
    const pair = findPair(this.items, key);
    return !keepPair && isPair(pair) ? isScalar(pair.key) ? pair.key.value : pair.key : pair;
  }
  set(key, value2) {
    if (typeof value2 !== "boolean")
      throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value2}`);
    const prev = findPair(this.items, key);
    if (prev && !value2) {
      this.items.splice(this.items.indexOf(prev), 1);
    } else if (!prev && value2) {
      this.items.push(new Pair(key));
    }
  }
  toJSON(_, ctx) {
    return super.toJSON(_, ctx, Set);
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    if (this.hasAllNullValues(true))
      return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
    else
      throw new Error("Set items must all have null values");
  }
  static from(schema4, iterable, ctx) {
    const { replacer } = ctx;
    const set2 = new this(schema4);
    if (iterable && Symbol.iterator in Object(iterable))
      for (let value2 of iterable) {
        if (typeof replacer === "function")
          value2 = replacer.call(iterable, value2, value2);
        set2.items.push(createPair(value2, null, ctx));
      }
    return set2;
  }
};
YAMLSet.tag = "tag:yaml.org,2002:set";
var set = {
  collection: "map",
  identify: (value2) => value2 instanceof Set,
  nodeClass: YAMLSet,
  default: false,
  tag: "tag:yaml.org,2002:set",
  createNode: (schema4, iterable, ctx) => YAMLSet.from(schema4, iterable, ctx),
  resolve(map2, onError) {
    if (isMap(map2)) {
      if (map2.hasAllNullValues(true))
        return Object.assign(new YAMLSet(), map2);
      else
        onError("Set items must all have null values");
    } else
      onError("Expected a mapping for this tag");
    return map2;
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/timestamp.js
function parseSexagesimal(str, asBigInt) {
  const sign = str[0];
  const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
  const num = (n) => asBigInt ? BigInt(n) : Number(n);
  const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
  return sign === "-" ? num(-1) * res : res;
}
function stringifySexagesimal(node) {
  let { value: value2 } = node;
  let num = (n) => n;
  if (typeof value2 === "bigint")
    num = (n) => BigInt(n);
  else if (isNaN(value2) || !isFinite(value2))
    return stringifyNumber(node);
  let sign = "";
  if (value2 < 0) {
    sign = "-";
    value2 *= num(-1);
  }
  const _60 = num(60);
  const parts = [value2 % _60];
  if (value2 < 60) {
    parts.unshift(0);
  } else {
    value2 = (value2 - parts[0]) / _60;
    parts.unshift(value2 % _60);
    if (value2 >= 60) {
      value2 = (value2 - parts[0]) / _60;
      parts.unshift(value2);
    }
  }
  return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var intTime = {
  identify: (value2) => typeof value2 === "bigint" || Number.isInteger(value2),
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
  resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
  stringify: stringifySexagesimal
};
var floatTime = {
  identify: (value2) => typeof value2 === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
  resolve: (str) => parseSexagesimal(str, false),
  stringify: stringifySexagesimal
};
var timestamp = {
  identify: (value2) => value2 instanceof Date,
  default: true,
  tag: "tag:yaml.org,2002:timestamp",
  // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
  // may be omitted altogether, resulting in a date format. In such a case, the time part is
  // assumed to be 00:00:00Z (start of day, UTC).
  test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
  resolve(str) {
    const match = str.match(timestamp.test);
    if (!match)
      throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
    const [, year, month, day, hour, minute, second] = match.map(Number);
    const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
    let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
    const tz = match[8];
    if (tz && tz !== "Z") {
      let d = parseSexagesimal(tz, false);
      if (Math.abs(d) < 30)
        d *= 60;
      date -= 6e4 * d;
    }
    return new Date(date);
  },
  stringify: ({ value: value2 }) => value2?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/schema.js
var schema3 = [
  map,
  seq,
  string,
  nullTag,
  trueTag,
  falseTag,
  intBin,
  intOct2,
  int2,
  intHex2,
  floatNaN2,
  floatExp2,
  float2,
  binary,
  merge,
  omap,
  pairs,
  set,
  intTime,
  floatTime,
  timestamp
];

// node_modules/yaml/browser/dist/schema/tags.js
var schemas = /* @__PURE__ */ new Map([
  ["core", schema],
  ["failsafe", [map, seq, string]],
  ["json", schema2],
  ["yaml11", schema3],
  ["yaml-1.1", schema3]
]);
var tagsByName = {
  binary,
  bool: boolTag,
  float,
  floatExp,
  floatNaN,
  floatTime,
  int,
  intHex,
  intOct,
  intTime,
  map,
  merge,
  null: nullTag,
  omap,
  pairs,
  seq,
  set,
  timestamp
};
var coreKnownTags = {
  "tag:yaml.org,2002:binary": binary,
  "tag:yaml.org,2002:merge": merge,
  "tag:yaml.org,2002:omap": omap,
  "tag:yaml.org,2002:pairs": pairs,
  "tag:yaml.org,2002:set": set,
  "tag:yaml.org,2002:timestamp": timestamp
};
function getTags(customTags, schemaName, addMergeTag) {
  const schemaTags = schemas.get(schemaName);
  if (schemaTags && !customTags) {
    return addMergeTag && !schemaTags.includes(merge) ? schemaTags.concat(merge) : schemaTags.slice();
  }
  let tags = schemaTags;
  if (!tags) {
    if (Array.isArray(customTags))
      tags = [];
    else {
      const keys2 = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown schema "${schemaName}"; use one of ${keys2} or define customTags array`);
    }
  }
  if (Array.isArray(customTags)) {
    for (const tag of customTags)
      tags = tags.concat(tag);
  } else if (typeof customTags === "function") {
    tags = customTags(tags.slice());
  }
  if (addMergeTag)
    tags = tags.concat(merge);
  return tags.reduce((tags2, tag) => {
    const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
    if (!tagObj) {
      const tagName = JSON.stringify(tag);
      const keys2 = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown custom tag ${tagName}; use one of ${keys2}`);
    }
    if (!tags2.includes(tagObj))
      tags2.push(tagObj);
    return tags2;
  }, []);
}

// node_modules/yaml/browser/dist/schema/Schema.js
var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
var Schema = class _Schema {
  constructor({ compat, customTags, merge: merge2, resolveKnownTags, schema: schema4, sortMapEntries, toStringDefaults }) {
    this.compat = Array.isArray(compat) ? getTags(compat, "compat") : compat ? getTags(null, compat) : null;
    this.name = typeof schema4 === "string" && schema4 || "core";
    this.knownTags = resolveKnownTags ? coreKnownTags : {};
    this.tags = getTags(customTags, this.name, merge2);
    this.toStringOptions = toStringDefaults ?? null;
    Object.defineProperty(this, MAP, { value: map });
    Object.defineProperty(this, SCALAR, { value: string });
    Object.defineProperty(this, SEQ, { value: seq });
    this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
  }
  clone() {
    const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
    copy.tags = this.tags.slice();
    return copy;
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyDocument.js
function stringifyDocument(doc, options) {
  const lines = [];
  let hasDirectives = options.directives === true;
  if (options.directives !== false && doc.directives) {
    const dir = doc.directives.toString(doc);
    if (dir) {
      lines.push(dir);
      hasDirectives = true;
    } else if (doc.directives.docStart)
      hasDirectives = true;
  }
  if (hasDirectives)
    lines.push("---");
  const ctx = createStringifyContext(doc, options);
  const { commentString } = ctx.options;
  if (doc.commentBefore) {
    if (lines.length !== 1)
      lines.unshift("");
    const cs = commentString(doc.commentBefore);
    lines.unshift(indentComment(cs, ""));
  }
  let chompKeep = false;
  let contentComment = null;
  if (doc.contents) {
    if (isNode(doc.contents)) {
      if (doc.contents.spaceBefore && hasDirectives)
        lines.push("");
      if (doc.contents.commentBefore) {
        const cs = commentString(doc.contents.commentBefore);
        lines.push(indentComment(cs, ""));
      }
      ctx.forceBlockIndent = !!doc.comment;
      contentComment = doc.contents.comment;
    }
    const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
    let body = stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
    if (contentComment)
      body += lineComment(body, "", commentString(contentComment));
    if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
      lines[lines.length - 1] = `--- ${body}`;
    } else
      lines.push(body);
  } else {
    lines.push(stringify(doc.contents, ctx));
  }
  if (doc.directives?.docEnd) {
    if (doc.comment) {
      const cs = commentString(doc.comment);
      if (cs.includes("\n")) {
        lines.push("...");
        lines.push(indentComment(cs, ""));
      } else {
        lines.push(`... ${cs}`);
      }
    } else {
      lines.push("...");
    }
  } else {
    let dc = doc.comment;
    if (dc && chompKeep)
      dc = dc.replace(/^\n+/, "");
    if (dc) {
      if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
        lines.push("");
      lines.push(indentComment(commentString(dc), ""));
    }
  }
  return lines.join("\n") + "\n";
}

// node_modules/yaml/browser/dist/doc/Document.js
var Document = class _Document {
  constructor(value2, replacer, options) {
    this.commentBefore = null;
    this.comment = null;
    this.errors = [];
    this.warnings = [];
    Object.defineProperty(this, NODE_TYPE, { value: DOC });
    let _replacer = null;
    if (typeof replacer === "function" || Array.isArray(replacer)) {
      _replacer = replacer;
    } else if (options === void 0 && replacer) {
      options = replacer;
      replacer = void 0;
    }
    const opt = Object.assign({
      intAsBigInt: false,
      keepSourceTokens: false,
      logLevel: "warn",
      prettyErrors: true,
      strict: true,
      stringKeys: false,
      uniqueKeys: true,
      version: "1.2"
    }, options);
    this.options = opt;
    let { version } = opt;
    if (options?._directives) {
      this.directives = options._directives.atDocument();
      if (this.directives.yaml.explicit)
        version = this.directives.yaml.version;
    } else
      this.directives = new Directives({ version });
    this.setSchema(version, options);
    this.contents = value2 === void 0 ? null : this.createNode(value2, _replacer, options);
  }
  /**
   * Create a deep copy of this Document and its contents.
   *
   * Custom Node values that inherit from `Object` still refer to their original instances.
   */
  clone() {
    const copy = Object.create(_Document.prototype, {
      [NODE_TYPE]: { value: DOC }
    });
    copy.commentBefore = this.commentBefore;
    copy.comment = this.comment;
    copy.errors = this.errors.slice();
    copy.warnings = this.warnings.slice();
    copy.options = Object.assign({}, this.options);
    if (this.directives)
      copy.directives = this.directives.clone();
    copy.schema = this.schema.clone();
    copy.contents = isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /** Adds a value to the document. */
  add(value2) {
    if (assertCollection(this.contents))
      this.contents.add(value2);
  }
  /** Adds a value to the document. */
  addIn(path, value2) {
    if (assertCollection(this.contents))
      this.contents.addIn(path, value2);
  }
  /**
   * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
   *
   * If `node` already has an anchor, `name` is ignored.
   * Otherwise, the `node.anchor` value will be set to `name`,
   * or if an anchor with that name is already present in the document,
   * `name` will be used as a prefix for a new unique anchor.
   * If `name` is undefined, the generated anchor will use 'a' as a prefix.
   */
  createAlias(node, name) {
    if (!node.anchor) {
      const prev = anchorNames(this);
      node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      !name || prev.has(name) ? findNewAnchor(name || "a", prev) : name;
    }
    return new Alias(node.anchor);
  }
  createNode(value2, replacer, options) {
    let _replacer = void 0;
    if (typeof replacer === "function") {
      value2 = replacer.call({ "": value2 }, "", value2);
      _replacer = replacer;
    } else if (Array.isArray(replacer)) {
      const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
      const asStr = replacer.filter(keyToStr).map(String);
      if (asStr.length > 0)
        replacer = replacer.concat(asStr);
      _replacer = replacer;
    } else if (options === void 0 && replacer) {
      options = replacer;
      replacer = void 0;
    }
    const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
    const { onAnchor, setAnchors, sourceObjects } = createNodeAnchors(
      this,
      // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      anchorPrefix || "a"
    );
    const ctx = {
      aliasDuplicateObjects: aliasDuplicateObjects ?? true,
      keepUndefined: keepUndefined ?? false,
      onAnchor,
      onTagObj,
      replacer: _replacer,
      schema: this.schema,
      sourceObjects
    };
    const node = createNode(value2, tag, ctx);
    if (flow && isCollection(node))
      node.flow = true;
    setAnchors();
    return node;
  }
  /**
   * Convert a key and a value into a `Pair` using the current schema,
   * recursively wrapping all values as `Scalar` or `Collection` nodes.
   */
  createPair(key, value2, options = {}) {
    const k = this.createNode(key, null, options);
    const v = this.createNode(value2, null, options);
    return new Pair(k, v);
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  delete(key) {
    return assertCollection(this.contents) ? this.contents.delete(key) : false;
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(path) {
    if (isEmptyPath(path)) {
      if (this.contents == null)
        return false;
      this.contents = null;
      return true;
    }
    return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  get(key, keepScalar) {
    return isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
  }
  /**
   * Returns item at `path`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(path, keepScalar) {
    if (isEmptyPath(path))
      return !keepScalar && isScalar(this.contents) ? this.contents.value : this.contents;
    return isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
  }
  /**
   * Checks if the document includes a value with the key `key`.
   */
  has(key) {
    return isCollection(this.contents) ? this.contents.has(key) : false;
  }
  /**
   * Checks if the document includes a value at `path`.
   */
  hasIn(path) {
    if (isEmptyPath(path))
      return this.contents !== void 0;
    return isCollection(this.contents) ? this.contents.hasIn(path) : false;
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  set(key, value2) {
    if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, [key], value2);
    } else if (assertCollection(this.contents)) {
      this.contents.set(key, value2);
    }
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(path, value2) {
    if (isEmptyPath(path)) {
      this.contents = value2;
    } else if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, Array.from(path), value2);
    } else if (assertCollection(this.contents)) {
      this.contents.setIn(path, value2);
    }
  }
  /**
   * Change the YAML version and schema used by the document.
   * A `null` version disables support for directives, explicit tags, anchors, and aliases.
   * It also requires the `schema` option to be given as a `Schema` instance value.
   *
   * Overrides all previously set schema options.
   */
  setSchema(version, options = {}) {
    if (typeof version === "number")
      version = String(version);
    let opt;
    switch (version) {
      case "1.1":
        if (this.directives)
          this.directives.yaml.version = "1.1";
        else
          this.directives = new Directives({ version: "1.1" });
        opt = { resolveKnownTags: false, schema: "yaml-1.1" };
        break;
      case "1.2":
      case "next":
        if (this.directives)
          this.directives.yaml.version = version;
        else
          this.directives = new Directives({ version });
        opt = { resolveKnownTags: true, schema: "core" };
        break;
      case null:
        if (this.directives)
          delete this.directives;
        opt = null;
        break;
      default: {
        const sv = JSON.stringify(version);
        throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
      }
    }
    if (options.schema instanceof Object)
      this.schema = options.schema;
    else if (opt)
      this.schema = new Schema(Object.assign(opt, options));
    else
      throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
  }
  // json & jsonArg are only used from toJSON()
  toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    const ctx = {
      anchors: /* @__PURE__ */ new Map(),
      doc: this,
      keep: !json,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this.contents, jsonArg ?? "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res: res2 } of ctx.anchors.values())
        onAnchor(res2, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
  /**
   * A JSON representation of the document `contents`.
   *
   * @param jsonArg Used by `JSON.stringify` to indicate the array index or
   *   property name.
   */
  toJSON(jsonArg, onAnchor) {
    return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
  }
  /** A YAML representation of the document. */
  toString(options = {}) {
    if (this.errors.length > 0)
      throw new Error("Document with errors cannot be stringified");
    if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
      const s = JSON.stringify(options.indent);
      throw new Error(`"indent" option must be a positive integer, not ${s}`);
    }
    return stringifyDocument(this, options);
  }
};
function assertCollection(contents) {
  if (isCollection(contents))
    return true;
  throw new Error("Expected a YAML collection as document contents");
}

// node_modules/yaml/browser/dist/errors.js
var YAMLError = class extends Error {
  constructor(name, pos, code, message) {
    super();
    this.name = name;
    this.code = code;
    this.message = message;
    this.pos = pos;
  }
};
var YAMLParseError = class extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLParseError", pos, code, message);
  }
};
var YAMLWarning = class extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLWarning", pos, code, message);
  }
};
var prettifyError = (src, lc) => (error) => {
  if (error.pos[0] === -1)
    return;
  error.linePos = error.pos.map((pos) => lc.linePos(pos));
  const { line, col } = error.linePos[0];
  error.message += ` at line ${line}, column ${col}`;
  let ci = col - 1;
  let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
  if (ci >= 60 && lineStr.length > 80) {
    const trimStart = Math.min(ci - 39, lineStr.length - 79);
    lineStr = "\u2026" + lineStr.substring(trimStart);
    ci -= trimStart - 1;
  }
  if (lineStr.length > 80)
    lineStr = lineStr.substring(0, 79) + "\u2026";
  if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
    let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
    if (prev.length > 80)
      prev = prev.substring(0, 79) + "\u2026\n";
    lineStr = prev + lineStr;
  }
  if (/[^ ]/.test(lineStr)) {
    let count = 1;
    const end = error.linePos[1];
    if (end?.line === line && end.col > col) {
      count = Math.max(1, Math.min(end.col - col, 80 - ci));
    }
    const pointer = " ".repeat(ci) + "^".repeat(count);
    error.message += `:

${lineStr}
${pointer}
`;
  }
};

// node_modules/yaml/browser/dist/compose/resolve-props.js
function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
  let spaceBefore = false;
  let atNewline = startOnNewline;
  let hasSpace = startOnNewline;
  let comment = "";
  let commentSep = "";
  let hasNewline = false;
  let reqSpace = false;
  let tab = null;
  let anchor = null;
  let tag = null;
  let newlineAfterProp = null;
  let comma = null;
  let found = null;
  let start = null;
  for (const token of tokens) {
    if (reqSpace) {
      if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
        onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      reqSpace = false;
    }
    if (tab) {
      if (atNewline && token.type !== "comment" && token.type !== "newline") {
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      }
      tab = null;
    }
    switch (token.type) {
      case "space":
        if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
          tab = token;
        }
        hasSpace = true;
        break;
      case "comment": {
        if (!hasSpace)
          onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const cb = token.source.substring(1) || " ";
        if (!comment)
          comment = cb;
        else
          comment += commentSep + cb;
        commentSep = "";
        atNewline = false;
        break;
      }
      case "newline":
        if (atNewline) {
          if (comment)
            comment += token.source;
          else if (!found || indicator !== "seq-item-ind")
            spaceBefore = true;
        } else
          commentSep += token.source;
        atNewline = true;
        hasNewline = true;
        if (anchor || tag)
          newlineAfterProp = token;
        hasSpace = true;
        break;
      case "anchor":
        if (anchor)
          onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
        if (token.source.endsWith(":"))
          onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
        anchor = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      case "tag": {
        if (tag)
          onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
        tag = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      }
      case indicator:
        if (anchor || tag)
          onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
        if (found)
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
        found = token;
        atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
        hasSpace = false;
        break;
      case "comma":
        if (flow) {
          if (comma)
            onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
          comma = token;
          atNewline = false;
          hasSpace = false;
          break;
        }
      // else fallthrough
      default:
        onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
        atNewline = false;
        hasSpace = false;
    }
  }
  const last = tokens[tokens.length - 1];
  const end = last ? last.offset + last.source.length : offset;
  if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
    onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
  }
  if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
    onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
  return {
    comma,
    found,
    spaceBefore,
    comment,
    hasNewline,
    anchor,
    tag,
    newlineAfterProp,
    end,
    start: start ?? end
  };
}

// node_modules/yaml/browser/dist/compose/util-contains-newline.js
function containsNewline(key) {
  if (!key)
    return null;
  switch (key.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (key.source.includes("\n"))
        return true;
      if (key.end) {
        for (const st of key.end)
          if (st.type === "newline")
            return true;
      }
      return false;
    case "flow-collection":
      for (const it of key.items) {
        for (const st of it.start)
          if (st.type === "newline")
            return true;
        if (it.sep) {
          for (const st of it.sep)
            if (st.type === "newline")
              return true;
        }
        if (containsNewline(it.key) || containsNewline(it.value))
          return true;
      }
      return false;
    default:
      return true;
  }
}

// node_modules/yaml/browser/dist/compose/util-flow-indent-check.js
function flowIndentCheck(indent, fc, onError) {
  if (fc?.type === "flow-collection") {
    const end = fc.end[0];
    if (end.indent === indent && (end.source === "]" || end.source === "}") && containsNewline(fc)) {
      const msg = "Flow end indicator should be more indented than parent";
      onError(end, "BAD_INDENT", msg, true);
    }
  }
}

// node_modules/yaml/browser/dist/compose/util-map-includes.js
function mapIncludes(ctx, items, search) {
  const { uniqueKeys } = ctx.options;
  if (uniqueKeys === false)
    return false;
  const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || isScalar(a) && isScalar(b) && a.value === b.value;
  return items.some((pair) => isEqual(pair.key, search));
}

// node_modules/yaml/browser/dist/compose/resolve-block-map.js
var startColMsg = "All mapping items must start at the same column";
function resolveBlockMap({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, bm, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLMap;
  const map2 = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  let offset = bm.offset;
  let commentEnd = null;
  for (const collItem of bm.items) {
    const { start, key, sep, value: value2 } = collItem;
    const keyProps = resolveProps(start, {
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: bm.indent,
      startOnNewline: true
    });
    const implicitKey = !keyProps.found;
    if (implicitKey) {
      if (key) {
        if (key.type === "block-seq")
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
        else if ("indent" in key && key.indent !== bm.indent)
          onError(offset, "BAD_INDENT", startColMsg);
      }
      if (!keyProps.anchor && !keyProps.tag && !sep) {
        commentEnd = keyProps.end;
        if (keyProps.comment) {
          if (map2.comment)
            map2.comment += "\n" + keyProps.comment;
          else
            map2.comment = keyProps.comment;
        }
        continue;
      }
      if (keyProps.newlineAfterProp || containsNewline(key)) {
        onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      }
    } else if (keyProps.found?.indent !== bm.indent) {
      onError(offset, "BAD_INDENT", startColMsg);
    }
    ctx.atKey = true;
    const keyStart = keyProps.end;
    const keyNode = key ? composeNode2(ctx, key, keyProps, onError) : composeEmptyNode2(ctx, keyStart, start, null, keyProps, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bm.indent, key, onError);
    ctx.atKey = false;
    if (mapIncludes(ctx, map2.items, keyNode))
      onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
    const valueProps = resolveProps(sep ?? [], {
      indicator: "map-value-ind",
      next: value2,
      offset: keyNode.range[2],
      onError,
      parentIndent: bm.indent,
      startOnNewline: !key || key.type === "block-scalar"
    });
    offset = valueProps.end;
    if (valueProps.found) {
      if (implicitKey) {
        if (value2?.type === "block-map" && !valueProps.hasNewline)
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
        if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
          onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
      }
      const valueNode = value2 ? composeNode2(ctx, value2, valueProps, onError) : composeEmptyNode2(ctx, offset, sep, null, valueProps, onError);
      if (ctx.schema.compat)
        flowIndentCheck(bm.indent, value2, onError);
      offset = valueNode.range[2];
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map2.items.push(pair);
    } else {
      if (implicitKey)
        onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
      if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += "\n" + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map2.items.push(pair);
    }
  }
  if (commentEnd && commentEnd < offset)
    onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
  map2.range = [bm.offset, offset, commentEnd ?? offset];
  return map2;
}

// node_modules/yaml/browser/dist/compose/resolve-block-seq.js
function resolveBlockSeq({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, bs, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLSeq;
  const seq2 = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = bs.offset;
  let commentEnd = null;
  for (const { start, value: value2 } of bs.items) {
    const props = resolveProps(start, {
      indicator: "seq-item-ind",
      next: value2,
      offset,
      onError,
      parentIndent: bs.indent,
      startOnNewline: true
    });
    if (!props.found) {
      if (props.anchor || props.tag || value2) {
        if (value2?.type === "block-seq")
          onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
        else
          onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
      } else {
        commentEnd = props.end;
        if (props.comment)
          seq2.comment = props.comment;
        continue;
      }
    }
    const node = value2 ? composeNode2(ctx, value2, props, onError) : composeEmptyNode2(ctx, props.end, start, null, props, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bs.indent, value2, onError);
    offset = node.range[2];
    seq2.items.push(node);
  }
  seq2.range = [bs.offset, offset, commentEnd ?? offset];
  return seq2;
}

// node_modules/yaml/browser/dist/compose/resolve-end.js
function resolveEnd(end, offset, reqSpace, onError) {
  let comment = "";
  if (end) {
    let hasSpace = false;
    let sep = "";
    for (const token of end) {
      const { source, type } = token;
      switch (type) {
        case "space":
          hasSpace = true;
          break;
        case "comment": {
          if (reqSpace && !hasSpace)
            onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
          const cb = source.substring(1) || " ";
          if (!comment)
            comment = cb;
          else
            comment += sep + cb;
          sep = "";
          break;
        }
        case "newline":
          if (comment)
            sep += source;
          hasSpace = true;
          break;
        default:
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
      }
      offset += source.length;
    }
  }
  return { comment, offset };
}

// node_modules/yaml/browser/dist/compose/resolve-flow-collection.js
var blockMsg = "Block collections are not allowed within flow collections";
var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
function resolveFlowCollection({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, fc, onError, tag) {
  const isMap2 = fc.start.source === "{";
  const fcName = isMap2 ? "flow map" : "flow sequence";
  const NodeClass = tag?.nodeClass ?? (isMap2 ? YAMLMap : YAMLSeq);
  const coll = new NodeClass(ctx.schema);
  coll.flow = true;
  const atRoot = ctx.atRoot;
  if (atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = fc.offset + fc.start.source.length;
  for (let i = 0; i < fc.items.length; ++i) {
    const collItem = fc.items[i];
    const { start, key, sep, value: value2 } = collItem;
    const props = resolveProps(start, {
      flow: fcName,
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: fc.indent,
      startOnNewline: false
    });
    if (!props.found) {
      if (!props.anchor && !props.tag && !sep && !value2) {
        if (i === 0 && props.comma)
          onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        else if (i < fc.items.length - 1)
          onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
        if (props.comment) {
          if (coll.comment)
            coll.comment += "\n" + props.comment;
          else
            coll.comment = props.comment;
        }
        offset = props.end;
        continue;
      }
      if (!isMap2 && ctx.options.strict && containsNewline(key))
        onError(
          key,
          // checked by containsNewline()
          "MULTILINE_IMPLICIT_KEY",
          "Implicit keys of flow sequence pairs need to be on a single line"
        );
    }
    if (i === 0) {
      if (props.comma)
        onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
    } else {
      if (!props.comma)
        onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
      if (props.comment) {
        let prevItemComment = "";
        loop: for (const st of start) {
          switch (st.type) {
            case "comma":
            case "space":
              break;
            case "comment":
              prevItemComment = st.source.substring(1);
              break loop;
            default:
              break loop;
          }
        }
        if (prevItemComment) {
          let prev = coll.items[coll.items.length - 1];
          if (isPair(prev))
            prev = prev.value ?? prev.key;
          if (prev.comment)
            prev.comment += "\n" + prevItemComment;
          else
            prev.comment = prevItemComment;
          props.comment = props.comment.substring(prevItemComment.length + 1);
        }
      }
    }
    if (!isMap2 && !sep && !props.found) {
      const valueNode = value2 ? composeNode2(ctx, value2, props, onError) : composeEmptyNode2(ctx, props.end, sep, null, props, onError);
      coll.items.push(valueNode);
      offset = valueNode.range[2];
      if (isBlock(value2))
        onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
    } else {
      ctx.atKey = true;
      const keyStart = props.end;
      const keyNode = key ? composeNode2(ctx, key, props, onError) : composeEmptyNode2(ctx, keyStart, start, null, props, onError);
      if (isBlock(key))
        onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
      ctx.atKey = false;
      const valueProps = resolveProps(sep ?? [], {
        flow: fcName,
        indicator: "map-value-ind",
        next: value2,
        offset: keyNode.range[2],
        onError,
        parentIndent: fc.indent,
        startOnNewline: false
      });
      if (valueProps.found) {
        if (!isMap2 && !props.found && ctx.options.strict) {
          if (sep)
            for (const st of sep) {
              if (st === valueProps.found)
                break;
              if (st.type === "newline") {
                onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
          if (props.start < valueProps.found.offset - 1024)
            onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else if (value2) {
        if ("source" in value2 && value2.source?.[0] === ":")
          onError(value2, "MISSING_CHAR", `Missing space after : in ${fcName}`);
        else
          onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
      }
      const valueNode = value2 ? composeNode2(ctx, value2, valueProps, onError) : valueProps.found ? composeEmptyNode2(ctx, valueProps.end, sep, null, valueProps, onError) : null;
      if (valueNode) {
        if (isBlock(value2))
          onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
      } else if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += "\n" + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      if (isMap2) {
        const map2 = coll;
        if (mapIncludes(ctx, map2.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        map2.items.push(pair);
      } else {
        const map2 = new YAMLMap(ctx.schema);
        map2.flow = true;
        map2.items.push(pair);
        const endRange = (valueNode ?? keyNode).range;
        map2.range = [keyNode.range[0], endRange[1], endRange[2]];
        coll.items.push(map2);
      }
      offset = valueNode ? valueNode.range[2] : valueProps.end;
    }
  }
  const expectedEnd = isMap2 ? "}" : "]";
  const [ce, ...ee] = fc.end;
  let cePos = offset;
  if (ce?.source === expectedEnd)
    cePos = ce.offset + ce.source.length;
  else {
    const name = fcName[0].toUpperCase() + fcName.substring(1);
    const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
    onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
    if (ce && ce.source.length !== 1)
      ee.unshift(ce);
  }
  if (ee.length > 0) {
    const end = resolveEnd(ee, cePos, ctx.options.strict, onError);
    if (end.comment) {
      if (coll.comment)
        coll.comment += "\n" + end.comment;
      else
        coll.comment = end.comment;
    }
    coll.range = [fc.offset, cePos, end.offset];
  } else {
    coll.range = [fc.offset, cePos, cePos];
  }
  return coll;
}

// node_modules/yaml/browser/dist/compose/compose-collection.js
function resolveCollection(CN2, ctx, token, onError, tagName, tag) {
  const coll = token.type === "block-map" ? resolveBlockMap(CN2, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq(CN2, ctx, token, onError, tag) : resolveFlowCollection(CN2, ctx, token, onError, tag);
  const Coll = coll.constructor;
  if (tagName === "!" || tagName === Coll.tagName) {
    coll.tag = Coll.tagName;
    return coll;
  }
  if (tagName)
    coll.tag = tagName;
  return coll;
}
function composeCollection(CN2, ctx, token, props, onError) {
  const tagToken = props.tag;
  const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
  if (token.type === "block-seq") {
    const { anchor, newlineAfterProp: nl } = props;
    const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
    if (lastProp && (!nl || nl.offset < lastProp.offset)) {
      const message = "Missing newline after block sequence props";
      onError(lastProp, "MISSING_CHAR", message);
    }
  }
  const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
  if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.tagName && expType === "seq") {
    return resolveCollection(CN2, ctx, token, onError, tagName);
  }
  let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
  if (!tag) {
    const kt = ctx.schema.knownTags[tagName];
    if (kt?.collection === expType) {
      ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
      tag = kt;
    } else {
      if (kt) {
        onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
      } else {
        onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
      }
      return resolveCollection(CN2, ctx, token, onError, tagName);
    }
  }
  const coll = resolveCollection(CN2, ctx, token, onError, tagName, tag);
  const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
  const node = isNode(res) ? res : new Scalar(res);
  node.range = coll.range;
  node.tag = tagName;
  if (tag?.format)
    node.format = tag.format;
  return node;
}

// node_modules/yaml/browser/dist/compose/resolve-block-scalar.js
function resolveBlockScalar(ctx, scalar, onError) {
  const start = scalar.offset;
  const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
  if (!header)
    return { value: "", type: null, comment: "", range: [start, start, start] };
  const type = header.mode === ">" ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
  const lines = scalar.source ? splitLines(scalar.source) : [];
  let chompStart = lines.length;
  for (let i = lines.length - 1; i >= 0; --i) {
    const content = lines[i][1];
    if (content === "" || content === "\r")
      chompStart = i;
    else
      break;
  }
  if (chompStart === 0) {
    const value3 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
    let end2 = start + header.length;
    if (scalar.source)
      end2 += scalar.source.length;
    return { value: value3, type, comment: header.comment, range: [start, end2, end2] };
  }
  let trimIndent = scalar.indent + header.indent;
  let offset = scalar.offset + header.length;
  let contentStart = 0;
  for (let i = 0; i < chompStart; ++i) {
    const [indent, content] = lines[i];
    if (content === "" || content === "\r") {
      if (header.indent === 0 && indent.length > trimIndent)
        trimIndent = indent.length;
    } else {
      if (indent.length < trimIndent) {
        const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
        onError(offset + indent.length, "MISSING_CHAR", message);
      }
      if (header.indent === 0)
        trimIndent = indent.length;
      contentStart = i;
      if (trimIndent === 0 && !ctx.atRoot) {
        const message = "Block scalar values in collections must be indented";
        onError(offset, "BAD_INDENT", message);
      }
      break;
    }
    offset += indent.length + content.length + 1;
  }
  for (let i = lines.length - 1; i >= chompStart; --i) {
    if (lines[i][0].length > trimIndent)
      chompStart = i + 1;
  }
  let value2 = "";
  let sep = "";
  let prevMoreIndented = false;
  for (let i = 0; i < contentStart; ++i)
    value2 += lines[i][0].slice(trimIndent) + "\n";
  for (let i = contentStart; i < chompStart; ++i) {
    let [indent, content] = lines[i];
    offset += indent.length + content.length + 1;
    const crlf = content[content.length - 1] === "\r";
    if (crlf)
      content = content.slice(0, -1);
    if (content && indent.length < trimIndent) {
      const src = header.indent ? "explicit indentation indicator" : "first line";
      const message = `Block scalar lines must not be less indented than their ${src}`;
      onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
      indent = "";
    }
    if (type === Scalar.BLOCK_LITERAL) {
      value2 += sep + indent.slice(trimIndent) + content;
      sep = "\n";
    } else if (indent.length > trimIndent || content[0] === "	") {
      if (sep === " ")
        sep = "\n";
      else if (!prevMoreIndented && sep === "\n")
        sep = "\n\n";
      value2 += sep + indent.slice(trimIndent) + content;
      sep = "\n";
      prevMoreIndented = true;
    } else if (content === "") {
      if (sep === "\n")
        value2 += "\n";
      else
        sep = "\n";
    } else {
      value2 += sep + content;
      sep = " ";
      prevMoreIndented = false;
    }
  }
  switch (header.chomp) {
    case "-":
      break;
    case "+":
      for (let i = chompStart; i < lines.length; ++i)
        value2 += "\n" + lines[i][0].slice(trimIndent);
      if (value2[value2.length - 1] !== "\n")
        value2 += "\n";
      break;
    default:
      value2 += "\n";
  }
  const end = start + header.length + scalar.source.length;
  return { value: value2, type, comment: header.comment, range: [start, end, end] };
}
function parseBlockScalarHeader({ offset, props }, strict, onError) {
  if (props[0].type !== "block-scalar-header") {
    onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
    return null;
  }
  const { source } = props[0];
  const mode = source[0];
  let indent = 0;
  let chomp = "";
  let error = -1;
  for (let i = 1; i < source.length; ++i) {
    const ch = source[i];
    if (!chomp && (ch === "-" || ch === "+"))
      chomp = ch;
    else {
      const n = Number(ch);
      if (!indent && n)
        indent = n;
      else if (error === -1)
        error = offset + i;
    }
  }
  if (error !== -1)
    onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
  let hasSpace = false;
  let comment = "";
  let length = source.length;
  for (let i = 1; i < props.length; ++i) {
    const token = props[i];
    switch (token.type) {
      case "space":
        hasSpace = true;
      // fallthrough
      case "newline":
        length += token.source.length;
        break;
      case "comment":
        if (strict && !hasSpace) {
          const message = "Comments must be separated from other tokens by white space characters";
          onError(token, "MISSING_CHAR", message);
        }
        length += token.source.length;
        comment = token.source.substring(1);
        break;
      case "error":
        onError(token, "UNEXPECTED_TOKEN", token.message);
        length += token.source.length;
        break;
      /* istanbul ignore next should not happen */
      default: {
        const message = `Unexpected token in block scalar header: ${token.type}`;
        onError(token, "UNEXPECTED_TOKEN", message);
        const ts = token.source;
        if (ts && typeof ts === "string")
          length += ts.length;
      }
    }
  }
  return { mode, indent, chomp, comment, length };
}
function splitLines(source) {
  const split = source.split(/\n( *)/);
  const first = split[0];
  const m = first.match(/^( *)/);
  const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
  const lines = [line0];
  for (let i = 1; i < split.length; i += 2)
    lines.push([split[i], split[i + 1]]);
  return lines;
}

// node_modules/yaml/browser/dist/compose/resolve-flow-scalar.js
function resolveFlowScalar(scalar, strict, onError) {
  const { offset, type, source, end } = scalar;
  let _type;
  let value2;
  const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
  switch (type) {
    case "scalar":
      _type = Scalar.PLAIN;
      value2 = plainValue(source, _onError);
      break;
    case "single-quoted-scalar":
      _type = Scalar.QUOTE_SINGLE;
      value2 = singleQuotedValue(source, _onError);
      break;
    case "double-quoted-scalar":
      _type = Scalar.QUOTE_DOUBLE;
      value2 = doubleQuotedValue(source, _onError);
      break;
    /* istanbul ignore next should not happen */
    default:
      onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
      return {
        value: "",
        type: null,
        comment: "",
        range: [offset, offset + source.length, offset + source.length]
      };
  }
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, strict, onError);
  return {
    value: value2,
    type: _type,
    comment: re.comment,
    range: [offset, valueEnd, re.offset]
  };
}
function plainValue(source, onError) {
  let badChar = "";
  switch (source[0]) {
    /* istanbul ignore next should not happen */
    case "	":
      badChar = "a tab character";
      break;
    case ",":
      badChar = "flow indicator character ,";
      break;
    case "%":
      badChar = "directive indicator character %";
      break;
    case "|":
    case ">": {
      badChar = `block scalar indicator ${source[0]}`;
      break;
    }
    case "@":
    case "`": {
      badChar = `reserved character ${source[0]}`;
      break;
    }
  }
  if (badChar)
    onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
  return unfoldLines(source);
}
function singleQuotedValue(source, onError) {
  if (source[source.length - 1] !== "'" || source.length === 1)
    onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
  return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
}
function unfoldLines(source) {
  const line = /(.*?)\r?\n/sy;
  let match = line.exec(source);
  if (!match)
    return source;
  let trimEnd, trimBoth;
  try {
    trimEnd = new RegExp("(?<![ 	])[ 	]+$");
    trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
  } catch {
    trimEnd = /[ \t]+$/;
    trimBoth = /^[ \t]+|[ \t]+$/g;
  }
  let res = match[1].replace(trimEnd, "");
  let sep = " ";
  let pos = line.lastIndex;
  while (match = line.exec(source)) {
    const lm = match[1].replace(trimBoth, "");
    if (lm === "") {
      if (sep === "\n")
        res += sep;
      else
        sep = "\n";
    } else {
      res += sep + lm;
      sep = " ";
    }
    pos = line.lastIndex;
  }
  const last = /[ \t]*(.*)/sy;
  last.lastIndex = pos;
  match = last.exec(source);
  return res + sep + (match?.[1] ?? "");
}
function doubleQuotedValue(source, onError) {
  let res = "";
  for (let i = 1; i < source.length - 1; ++i) {
    const ch = source[i];
    if (ch === "\r" && source[i + 1] === "\n")
      continue;
    if (ch === "\n") {
      const { fold, offset } = foldNewline(source, i);
      res += fold;
      i = offset;
    } else if (ch === "\\") {
      let next = source[++i];
      const cc = escapeCodes[next];
      if (cc)
        res += cc;
      else if (next === "\n") {
        next = source[i + 1];
        while (next === " " || next === "	")
          next = source[++i + 1];
      } else if (next === "\r" && source[i + 1] === "\n") {
        next = source[++i + 1];
        while (next === " " || next === "	")
          next = source[++i + 1];
      } else if (next === "x" || next === "u" || next === "U") {
        const length = next === "x" ? 2 : next === "u" ? 4 : 8;
        res += parseCharCode(source, i + 1, length, onError);
        i += length;
      } else {
        const raw = source.substr(i - 1, 2);
        onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        res += raw;
      }
    } else if (ch === " " || ch === "	") {
      const wsStart = i;
      let next = source[i + 1];
      while (next === " " || next === "	")
        next = source[++i + 1];
      if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
        res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
    } else {
      res += ch;
    }
  }
  if (source[source.length - 1] !== '"' || source.length === 1)
    onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
  return res;
}
function foldNewline(source, offset) {
  let fold = "";
  let ch = source[offset + 1];
  while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
    if (ch === "\r" && source[offset + 2] !== "\n")
      break;
    if (ch === "\n")
      fold += "\n";
    offset += 1;
    ch = source[offset + 1];
  }
  if (!fold)
    fold = " ";
  return { fold, offset };
}
var escapeCodes = {
  "0": "\0",
  // null character
  a: "\x07",
  // bell character
  b: "\b",
  // backspace
  e: "\x1B",
  // escape character
  f: "\f",
  // form feed
  n: "\n",
  // line feed
  r: "\r",
  // carriage return
  t: "	",
  // horizontal tab
  v: "\v",
  // vertical tab
  N: "\x85",
  // Unicode next line
  _: "\xA0",
  // Unicode non-breaking space
  L: "\u2028",
  // Unicode line separator
  P: "\u2029",
  // Unicode paragraph separator
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  "	": "	"
};
function parseCharCode(source, offset, length, onError) {
  const cc = source.substr(offset, length);
  const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
  const code = ok ? parseInt(cc, 16) : NaN;
  try {
    return String.fromCodePoint(code);
  } catch {
    const raw = source.substr(offset - 2, length + 2);
    onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
    return raw;
  }
}

// node_modules/yaml/browser/dist/compose/compose-scalar.js
function composeScalar(ctx, token, tagToken, onError) {
  const { value: value2, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar(ctx, token, onError) : resolveFlowScalar(token, ctx.options.strict, onError);
  const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
  let tag;
  if (ctx.options.stringKeys && ctx.atKey) {
    tag = ctx.schema[SCALAR];
  } else if (tagName)
    tag = findScalarTagByName(ctx.schema, value2, tagName, tagToken, onError);
  else if (token.type === "scalar")
    tag = findScalarTagByTest(ctx, value2, token, onError);
  else
    tag = ctx.schema[SCALAR];
  let scalar;
  try {
    const res = tag.resolve(value2, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
    scalar = isScalar(res) ? res : new Scalar(res);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
    scalar = new Scalar(value2);
  }
  scalar.range = range;
  scalar.source = value2;
  if (type)
    scalar.type = type;
  if (tagName)
    scalar.tag = tagName;
  if (tag.format)
    scalar.format = tag.format;
  if (comment)
    scalar.comment = comment;
  return scalar;
}
function findScalarTagByName(schema4, value2, tagName, tagToken, onError) {
  if (tagName === "!")
    return schema4[SCALAR];
  const matchWithTest = [];
  for (const tag of schema4.tags) {
    if (!tag.collection && tag.tag === tagName) {
      if (tag.default && tag.test)
        matchWithTest.push(tag);
      else
        return tag;
    }
  }
  for (const tag of matchWithTest)
    if (tag.test?.test(value2))
      return tag;
  const kt = schema4.knownTags[tagName];
  if (kt && !kt.collection) {
    schema4.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
    return kt;
  }
  onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
  return schema4[SCALAR];
}
function findScalarTagByTest({ atKey, directives, schema: schema4 }, value2, token, onError) {
  const tag = schema4.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value2)) || schema4[SCALAR];
  if (schema4.compat) {
    const compat = schema4.compat.find((tag2) => tag2.default && tag2.test?.test(value2)) ?? schema4[SCALAR];
    if (tag.tag !== compat.tag) {
      const ts = directives.tagString(tag.tag);
      const cs = directives.tagString(compat.tag);
      const msg = `Value may be parsed as either ${ts} or ${cs}`;
      onError(token, "TAG_RESOLVE_FAILED", msg, true);
    }
  }
  return tag;
}

// node_modules/yaml/browser/dist/compose/util-empty-scalar-position.js
function emptyScalarPosition(offset, before, pos) {
  if (before) {
    pos ?? (pos = before.length);
    for (let i = pos - 1; i >= 0; --i) {
      let st = before[i];
      switch (st.type) {
        case "space":
        case "comment":
        case "newline":
          offset -= st.source.length;
          continue;
      }
      st = before[++i];
      while (st?.type === "space") {
        offset += st.source.length;
        st = before[++i];
      }
      break;
    }
  }
  return offset;
}

// node_modules/yaml/browser/dist/compose/compose-node.js
var CN = { composeNode, composeEmptyNode };
function composeNode(ctx, token, props, onError) {
  const atKey = ctx.atKey;
  const { spaceBefore, comment, anchor, tag } = props;
  let node;
  let isSrcToken = true;
  switch (token.type) {
    case "alias":
      node = composeAlias(ctx, token, onError);
      if (anchor || tag)
        onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      node = composeScalar(ctx, token, tag, onError);
      if (anchor)
        node.anchor = anchor.source.substring(1);
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        node = composeCollection(CN, ctx, token, props, onError);
        if (anchor)
          node.anchor = anchor.source.substring(1);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        onError(token, "RESOURCE_EXHAUSTION", message);
      }
      break;
    default: {
      const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
      onError(token, "UNEXPECTED_TOKEN", message);
      isSrcToken = false;
    }
  }
  node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
  if (anchor && node.anchor === "")
    onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  if (atKey && ctx.options.stringKeys && (!isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
    const msg = "With stringKeys, all keys must be strings";
    onError(tag ?? token, "NON_STRING_KEY", msg);
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    if (token.type === "scalar" && token.source === "")
      node.comment = comment;
    else
      node.commentBefore = comment;
  }
  if (ctx.options.keepSourceTokens && isSrcToken)
    node.srcToken = token;
  return node;
}
function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
  const token = {
    type: "scalar",
    offset: emptyScalarPosition(offset, before, pos),
    indent: -1,
    source: ""
  };
  const node = composeScalar(ctx, token, tag, onError);
  if (anchor) {
    node.anchor = anchor.source.substring(1);
    if (node.anchor === "")
      onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    node.comment = comment;
    node.range[2] = end;
  }
  return node;
}
function composeAlias({ options }, { offset, source, end }, onError) {
  const alias = new Alias(source.substring(1));
  if (alias.source === "")
    onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
  if (alias.source.endsWith(":"))
    onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, options.strict, onError);
  alias.range = [offset, valueEnd, re.offset];
  if (re.comment)
    alias.comment = re.comment;
  return alias;
}

// node_modules/yaml/browser/dist/compose/compose-doc.js
function composeDoc(options, directives, { offset, start, value: value2, end }, onError) {
  const opts = Object.assign({ _directives: directives }, options);
  const doc = new Document(void 0, opts);
  const ctx = {
    atKey: false,
    atRoot: true,
    directives: doc.directives,
    options: doc.options,
    schema: doc.schema
  };
  const props = resolveProps(start, {
    indicator: "doc-start",
    next: value2 ?? end?.[0],
    offset,
    onError,
    parentIndent: 0,
    startOnNewline: true
  });
  if (props.found) {
    doc.directives.docStart = true;
    if (value2 && (value2.type === "block-map" || value2.type === "block-seq") && !props.hasNewline)
      onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
  }
  doc.contents = value2 ? composeNode(ctx, value2, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
  const contentEnd = doc.contents.range[2];
  const re = resolveEnd(end, contentEnd, false, onError);
  if (re.comment)
    doc.comment = re.comment;
  doc.range = [offset, contentEnd, re.offset];
  return doc;
}

// node_modules/yaml/browser/dist/compose/composer.js
function getErrorPos(src) {
  if (typeof src === "number")
    return [src, src + 1];
  if (Array.isArray(src))
    return src.length === 2 ? src : [src[0], src[1]];
  const { offset, source } = src;
  return [offset, offset + (typeof source === "string" ? source.length : 1)];
}
function parsePrelude(prelude) {
  let comment = "";
  let atComment = false;
  let afterEmptyLine = false;
  for (let i = 0; i < prelude.length; ++i) {
    const source = prelude[i];
    switch (source[0]) {
      case "#":
        comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
        atComment = true;
        afterEmptyLine = false;
        break;
      case "%":
        if (prelude[i + 1]?.[0] !== "#")
          i += 1;
        atComment = false;
        break;
      default:
        if (!atComment)
          afterEmptyLine = true;
        atComment = false;
    }
  }
  return { comment, afterEmptyLine };
}
var Composer = class {
  constructor(options = {}) {
    this.doc = null;
    this.atDirectives = false;
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
    this.onError = (source, code, message, warning) => {
      const pos = getErrorPos(source);
      if (warning)
        this.warnings.push(new YAMLWarning(pos, code, message));
      else
        this.errors.push(new YAMLParseError(pos, code, message));
    };
    this.directives = new Directives({ version: options.version || "1.2" });
    this.options = options;
  }
  decorate(doc, afterDoc) {
    const { comment, afterEmptyLine } = parsePrelude(this.prelude);
    if (comment) {
      const dc = doc.contents;
      if (afterDoc) {
        doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
      } else if (afterEmptyLine || doc.directives.docStart || !dc) {
        doc.commentBefore = comment;
      } else if (isCollection(dc) && !dc.flow && dc.items.length > 0) {
        let it = dc.items[0];
        if (isPair(it))
          it = it.key;
        const cb = it.commentBefore;
        it.commentBefore = cb ? `${comment}
${cb}` : comment;
      } else {
        const cb = dc.commentBefore;
        dc.commentBefore = cb ? `${comment}
${cb}` : comment;
      }
    }
    if (afterDoc) {
      for (let i = 0; i < this.errors.length; ++i)
        doc.errors.push(this.errors[i]);
      for (let i = 0; i < this.warnings.length; ++i)
        doc.warnings.push(this.warnings[i]);
    } else {
      doc.errors = this.errors;
      doc.warnings = this.warnings;
    }
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
  }
  /**
   * Current stream status information.
   *
   * Mostly useful at the end of input for an empty stream.
   */
  streamInfo() {
    return {
      comment: parsePrelude(this.prelude).comment,
      directives: this.directives,
      errors: this.errors,
      warnings: this.warnings
    };
  }
  /**
   * Compose tokens into documents.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *compose(tokens, forceDoc = false, endOffset = -1) {
    for (const token of tokens)
      yield* this.next(token);
    yield* this.end(forceDoc, endOffset);
  }
  /** Advance the composer by one CST token. */
  *next(token) {
    switch (token.type) {
      case "directive":
        this.directives.add(token.source, (offset, message, warning) => {
          const pos = getErrorPos(token);
          pos[0] += offset;
          this.onError(pos, "BAD_DIRECTIVE", message, warning);
        });
        this.prelude.push(token.source);
        this.atDirectives = true;
        break;
      case "document": {
        const doc = composeDoc(this.options, this.directives, token, this.onError);
        if (this.atDirectives && !doc.directives.docStart)
          this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
        this.decorate(doc, false);
        if (this.doc)
          yield this.doc;
        this.doc = doc;
        this.atDirectives = false;
        break;
      }
      case "byte-order-mark":
      case "space":
        break;
      case "comment":
      case "newline":
        this.prelude.push(token.source);
        break;
      case "error": {
        const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
        const error = new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
        if (this.atDirectives || !this.doc)
          this.errors.push(error);
        else
          this.doc.errors.push(error);
        break;
      }
      case "doc-end": {
        if (!this.doc) {
          const msg = "Unexpected doc-end without preceding document";
          this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
          break;
        }
        this.doc.directives.docEnd = true;
        const end = resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
        this.decorate(this.doc, true);
        if (end.comment) {
          const dc = this.doc.comment;
          this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
        }
        this.doc.range[2] = end.offset;
        break;
      }
      default:
        this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
    }
  }
  /**
   * Call at end of input to yield any remaining document.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *end(forceDoc = false, endOffset = -1) {
    if (this.doc) {
      this.decorate(this.doc, true);
      yield this.doc;
      this.doc = null;
    } else if (forceDoc) {
      const opts = Object.assign({ _directives: this.directives }, this.options);
      const doc = new Document(void 0, opts);
      if (this.atDirectives)
        this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
      doc.range = [0, endOffset, endOffset];
      this.decorate(doc, false);
      yield doc;
    }
  }
};

// node_modules/yaml/browser/dist/parse/cst-visit.js
var BREAK2 = Symbol("break visit");
var SKIP2 = Symbol("skip children");
var REMOVE2 = Symbol("remove item");
function visit2(cst, visitor) {
  if ("type" in cst && cst.type === "document")
    cst = { start: cst.start, value: cst.value };
  _visit(Object.freeze([]), cst, visitor);
}
visit2.BREAK = BREAK2;
visit2.SKIP = SKIP2;
visit2.REMOVE = REMOVE2;
visit2.itemAtPath = (cst, path) => {
  let item = cst;
  for (const [field, index] of path) {
    const tok = item?.[field];
    if (tok && "items" in tok) {
      item = tok.items[index];
    } else
      return void 0;
  }
  return item;
};
visit2.parentCollection = (cst, path) => {
  const parent = visit2.itemAtPath(cst, path.slice(0, -1));
  const field = path[path.length - 1][0];
  const coll = parent?.[field];
  if (coll && "items" in coll)
    return coll;
  throw new Error("Parent collection not found");
};
function _visit(path, item, visitor) {
  let ctrl = visitor(item, path);
  if (typeof ctrl === "symbol")
    return ctrl;
  for (const field of ["key", "value"]) {
    const token = item[field];
    if (token && "items" in token) {
      for (let i = 0; i < token.items.length; ++i) {
        const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK2)
          return BREAK2;
        else if (ci === REMOVE2) {
          token.items.splice(i, 1);
          i -= 1;
        }
      }
      if (typeof ctrl === "function" && field === "key")
        ctrl = ctrl(item, path);
    }
  }
  return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
}

// node_modules/yaml/browser/dist/parse/cst.js
var BOM = "\uFEFF";
var DOCUMENT = "";
var FLOW_END = "";
var SCALAR2 = "";
function tokenType(source) {
  switch (source) {
    case BOM:
      return "byte-order-mark";
    case DOCUMENT:
      return "doc-mode";
    case FLOW_END:
      return "flow-error-end";
    case SCALAR2:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case "\n":
    case "\r\n":
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (source[0]) {
    case " ":
    case "	":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}

// node_modules/yaml/browser/dist/parse/lexer.js
function isEmpty(ch) {
  switch (ch) {
    case void 0:
    case " ":
    case "\n":
    case "\r":
    case "	":
      return true;
    default:
      return false;
  }
}
var hexDigits = new Set("0123456789ABCDEFabcdef");
var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
var flowIndicatorChars = new Set(",[]{}");
var invalidAnchorChars = new Set(" ,[]{}\n\r	");
var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
var Lexer = class {
  constructor() {
    this.atEnd = false;
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    this.buffer = "";
    this.flowKey = false;
    this.flowLevel = 0;
    this.indentNext = 0;
    this.indentValue = 0;
    this.lineEndPos = null;
    this.next = null;
    this.pos = 0;
  }
  /**
   * Generate YAML tokens from the `source` string. If `incomplete`,
   * a part of the last line may be left as a buffer for the next call.
   *
   * @returns A generator of lexical tokens
   */
  *lex(source, incomplete = false) {
    if (source) {
      if (typeof source !== "string")
        throw TypeError("source is not a string");
      this.buffer = this.buffer ? this.buffer + source : source;
      this.lineEndPos = null;
    }
    this.atEnd = !incomplete;
    let next = this.next ?? "stream";
    while (next && (incomplete || this.hasChars(1)))
      next = yield* this.parseNext(next);
  }
  atLineEnd() {
    let i = this.pos;
    let ch = this.buffer[i];
    while (ch === " " || ch === "	")
      ch = this.buffer[++i];
    if (!ch || ch === "#" || ch === "\n")
      return true;
    if (ch === "\r")
      return this.buffer[i + 1] === "\n";
    return false;
  }
  charAt(n) {
    return this.buffer[this.pos + n];
  }
  continueScalar(offset) {
    let ch = this.buffer[offset];
    if (this.indentNext > 0) {
      let indent = 0;
      while (ch === " ")
        ch = this.buffer[++indent + offset];
      if (ch === "\r") {
        const next = this.buffer[indent + offset + 1];
        if (next === "\n" || !next && !this.atEnd)
          return offset + indent + 1;
      }
      return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
    }
    if (ch === "-" || ch === ".") {
      const dt = this.buffer.substr(offset, 3);
      if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
        return -1;
    }
    return offset;
  }
  getLine() {
    let end = this.lineEndPos;
    if (typeof end !== "number" || end !== -1 && end < this.pos) {
      end = this.buffer.indexOf("\n", this.pos);
      this.lineEndPos = end;
    }
    if (end === -1)
      return this.atEnd ? this.buffer.substring(this.pos) : null;
    if (this.buffer[end - 1] === "\r")
      end -= 1;
    return this.buffer.substring(this.pos, end);
  }
  hasChars(n) {
    return this.pos + n <= this.buffer.length;
  }
  setNext(state) {
    this.buffer = this.buffer.substring(this.pos);
    this.pos = 0;
    this.lineEndPos = null;
    this.next = state;
    return null;
  }
  peek(n) {
    return this.buffer.substr(this.pos, n);
  }
  *parseNext(next) {
    switch (next) {
      case "stream":
        return yield* this.parseStream();
      case "line-start":
        return yield* this.parseLineStart();
      case "block-start":
        return yield* this.parseBlockStart();
      case "doc":
        return yield* this.parseDocument();
      case "flow":
        return yield* this.parseFlowCollection();
      case "quoted-scalar":
        return yield* this.parseQuotedScalar();
      case "block-scalar":
        return yield* this.parseBlockScalar();
      case "plain-scalar":
        return yield* this.parsePlainScalar();
    }
  }
  *parseStream() {
    let line = this.getLine();
    if (line === null)
      return this.setNext("stream");
    if (line[0] === BOM) {
      yield* this.pushCount(1);
      line = line.substring(1);
    }
    if (line[0] === "%") {
      let dirEnd = line.length;
      let cs = line.indexOf("#");
      while (cs !== -1) {
        const ch = line[cs - 1];
        if (ch === " " || ch === "	") {
          dirEnd = cs - 1;
          break;
        } else {
          cs = line.indexOf("#", cs + 1);
        }
      }
      while (true) {
        const ch = line[dirEnd - 1];
        if (ch === " " || ch === "	")
          dirEnd -= 1;
        else
          break;
      }
      const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
      yield* this.pushCount(line.length - n);
      this.pushNewline();
      return "stream";
    }
    if (this.atLineEnd()) {
      const sp = yield* this.pushSpaces(true);
      yield* this.pushCount(line.length - sp);
      yield* this.pushNewline();
      return "stream";
    }
    yield DOCUMENT;
    return yield* this.parseLineStart();
  }
  *parseLineStart() {
    const ch = this.charAt(0);
    if (!ch && !this.atEnd)
      return this.setNext("line-start");
    if (ch === "-" || ch === ".") {
      if (!this.atEnd && !this.hasChars(4))
        return this.setNext("line-start");
      const s = this.peek(3);
      if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
        yield* this.pushCount(3);
        this.indentValue = 0;
        this.indentNext = 0;
        return s === "---" ? "doc" : "stream";
      }
    }
    this.indentValue = yield* this.pushSpaces(false);
    if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
      this.indentNext = this.indentValue;
    return yield* this.parseBlockStart();
  }
  *parseBlockStart() {
    const [ch0, ch1] = this.peek(2);
    if (!ch1 && !this.atEnd)
      return this.setNext("block-start");
    if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
      const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
      this.indentNext = this.indentValue + 1;
      this.indentValue += n;
      return "block-start";
    }
    return "doc";
  }
  *parseDocument() {
    yield* this.pushSpaces(true);
    const line = this.getLine();
    if (line === null)
      return this.setNext("doc");
    let n = yield* this.pushIndicators();
    switch (line[n]) {
      case "#":
        yield* this.pushCount(line.length - n);
      // fallthrough
      case void 0:
        yield* this.pushNewline();
        return yield* this.parseLineStart();
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel = 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        return "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "doc";
      case '"':
      case "'":
        return yield* this.parseQuotedScalar();
      case "|":
      case ">":
        n += yield* this.parseBlockScalarHeader();
        n += yield* this.pushSpaces(true);
        yield* this.pushCount(line.length - n);
        yield* this.pushNewline();
        return yield* this.parseBlockScalar();
      default:
        return yield* this.parsePlainScalar();
    }
  }
  *parseFlowCollection() {
    let nl, sp;
    let indent = -1;
    do {
      nl = yield* this.pushNewline();
      if (nl > 0) {
        sp = yield* this.pushSpaces(false);
        this.indentValue = indent = sp;
      } else {
        sp = 0;
      }
      sp += yield* this.pushSpaces(true);
    } while (nl + sp > 0);
    const line = this.getLine();
    if (line === null)
      return this.setNext("flow");
    if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
      const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
      if (!atFlowEndMarker) {
        this.flowLevel = 0;
        yield FLOW_END;
        return yield* this.parseLineStart();
      }
    }
    let n = 0;
    while (line[n] === ",") {
      n += yield* this.pushCount(1);
      n += yield* this.pushSpaces(true);
      this.flowKey = false;
    }
    n += yield* this.pushIndicators();
    switch (line[n]) {
      case void 0:
        return "flow";
      case "#":
        yield* this.pushCount(line.length - n);
        return "flow";
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel += 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        this.flowKey = true;
        this.flowLevel -= 1;
        return this.flowLevel ? "flow" : "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "flow";
      case '"':
      case "'":
        this.flowKey = true;
        return yield* this.parseQuotedScalar();
      case ":": {
        const next = this.charAt(1);
        if (this.flowKey || isEmpty(next) || next === ",") {
          this.flowKey = false;
          yield* this.pushCount(1);
          yield* this.pushSpaces(true);
          return "flow";
        }
      }
      // fallthrough
      default:
        this.flowKey = false;
        return yield* this.parsePlainScalar();
    }
  }
  *parseQuotedScalar() {
    const quote = this.charAt(0);
    let end = this.buffer.indexOf(quote, this.pos + 1);
    if (quote === "'") {
      while (end !== -1 && this.buffer[end + 1] === "'")
        end = this.buffer.indexOf("'", end + 2);
    } else {
      while (end !== -1) {
        let n = 0;
        while (this.buffer[end - 1 - n] === "\\")
          n += 1;
        if (n % 2 === 0)
          break;
        end = this.buffer.indexOf('"', end + 1);
      }
    }
    const qb = this.buffer.substring(0, end);
    let nl = qb.indexOf("\n", this.pos);
    if (nl !== -1) {
      while (nl !== -1) {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = qb.indexOf("\n", cs);
      }
      if (nl !== -1) {
        end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
      }
    }
    if (end === -1) {
      if (!this.atEnd)
        return this.setNext("quoted-scalar");
      end = this.buffer.length;
    }
    yield* this.pushToIndex(end + 1, false);
    return this.flowLevel ? "flow" : "doc";
  }
  *parseBlockScalarHeader() {
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    let i = this.pos;
    while (true) {
      const ch = this.buffer[++i];
      if (ch === "+")
        this.blockScalarKeep = true;
      else if (ch > "0" && ch <= "9")
        this.blockScalarIndent = Number(ch) - 1;
      else if (ch !== "-")
        break;
    }
    return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
  }
  *parseBlockScalar() {
    let nl = this.pos - 1;
    let indent = 0;
    let ch;
    loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
      switch (ch) {
        case " ":
          indent += 1;
          break;
        case "\n":
          nl = i2;
          indent = 0;
          break;
        case "\r": {
          const next = this.buffer[i2 + 1];
          if (!next && !this.atEnd)
            return this.setNext("block-scalar");
          if (next === "\n")
            break;
        }
        // fallthrough
        default:
          break loop;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("block-scalar");
    if (indent >= this.indentNext) {
      if (this.blockScalarIndent === -1)
        this.indentNext = indent;
      else {
        this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
      }
      do {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = this.buffer.indexOf("\n", cs);
      } while (nl !== -1);
      if (nl === -1) {
        if (!this.atEnd)
          return this.setNext("block-scalar");
        nl = this.buffer.length;
      }
    }
    let i = nl + 1;
    ch = this.buffer[i];
    while (ch === " ")
      ch = this.buffer[++i];
    if (ch === "	") {
      while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
        ch = this.buffer[++i];
      nl = i - 1;
    } else if (!this.blockScalarKeep) {
      do {
        let i2 = nl - 1;
        let ch2 = this.buffer[i2];
        if (ch2 === "\r")
          ch2 = this.buffer[--i2];
        const lastChar = i2;
        while (ch2 === " ")
          ch2 = this.buffer[--i2];
        if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
          nl = i2;
        else
          break;
      } while (true);
    }
    yield SCALAR2;
    yield* this.pushToIndex(nl + 1, true);
    return yield* this.parseLineStart();
  }
  *parsePlainScalar() {
    const inFlow = this.flowLevel > 0;
    let end = this.pos - 1;
    let i = this.pos - 1;
    let ch;
    while (ch = this.buffer[++i]) {
      if (ch === ":") {
        const next = this.buffer[i + 1];
        if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
          break;
        end = i;
      } else if (isEmpty(ch)) {
        let next = this.buffer[i + 1];
        if (ch === "\r") {
          if (next === "\n") {
            i += 1;
            ch = "\n";
            next = this.buffer[i + 1];
          } else
            end = i;
        }
        if (next === "#" || inFlow && flowIndicatorChars.has(next))
          break;
        if (ch === "\n") {
          const cs = this.continueScalar(i + 1);
          if (cs === -1)
            break;
          i = Math.max(i, cs - 2);
        }
      } else {
        if (inFlow && flowIndicatorChars.has(ch))
          break;
        end = i;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("plain-scalar");
    yield SCALAR2;
    yield* this.pushToIndex(end + 1, true);
    return inFlow ? "flow" : "doc";
  }
  *pushCount(n) {
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos += n;
      return n;
    }
    return 0;
  }
  *pushToIndex(i, allowEmpty) {
    const s = this.buffer.slice(this.pos, i);
    if (s) {
      yield s;
      this.pos += s.length;
      return s.length;
    } else if (allowEmpty)
      yield "";
    return 0;
  }
  *pushIndicators() {
    let n = 0;
    loop: while (true) {
      switch (this.charAt(0)) {
        case "!":
          n += yield* this.pushTag();
          n += yield* this.pushSpaces(true);
          continue loop;
        case "&":
          n += yield* this.pushUntil(isNotAnchorChar);
          n += yield* this.pushSpaces(true);
          continue loop;
        case "-":
        // this is an error
        case "?":
        // this is an error outside flow collections
        case ":": {
          const inFlow = this.flowLevel > 0;
          const ch1 = this.charAt(1);
          if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
            if (!inFlow)
              this.indentNext = this.indentValue + 1;
            else if (this.flowKey)
              this.flowKey = false;
            n += yield* this.pushCount(1);
            n += yield* this.pushSpaces(true);
            continue loop;
          }
        }
      }
      break loop;
    }
    return n;
  }
  *pushTag() {
    if (this.charAt(1) === "<") {
      let i = this.pos + 2;
      let ch = this.buffer[i];
      while (!isEmpty(ch) && ch !== ">")
        ch = this.buffer[++i];
      return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
    } else {
      let i = this.pos + 1;
      let ch = this.buffer[i];
      while (ch) {
        if (tagChars.has(ch))
          ch = this.buffer[++i];
        else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
          ch = this.buffer[i += 3];
        } else
          break;
      }
      return yield* this.pushToIndex(i, false);
    }
  }
  *pushNewline() {
    const ch = this.buffer[this.pos];
    if (ch === "\n")
      return yield* this.pushCount(1);
    else if (ch === "\r" && this.charAt(1) === "\n")
      return yield* this.pushCount(2);
    else
      return 0;
  }
  *pushSpaces(allowTabs) {
    let i = this.pos - 1;
    let ch;
    do {
      ch = this.buffer[++i];
    } while (ch === " " || allowTabs && ch === "	");
    const n = i - this.pos;
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos = i;
    }
    return n;
  }
  *pushUntil(test) {
    let i = this.pos;
    let ch = this.buffer[i];
    while (!test(ch))
      ch = this.buffer[++i];
    return yield* this.pushToIndex(i, false);
  }
};

// node_modules/yaml/browser/dist/parse/line-counter.js
var LineCounter = class {
  constructor() {
    this.lineStarts = [];
    this.addNewLine = (offset) => this.lineStarts.push(offset);
    this.linePos = (offset) => {
      let low = 0;
      let high = this.lineStarts.length;
      while (low < high) {
        const mid = low + high >> 1;
        if (this.lineStarts[mid] < offset)
          low = mid + 1;
        else
          high = mid;
      }
      if (this.lineStarts[low] === offset)
        return { line: low + 1, col: 1 };
      if (low === 0)
        return { line: 0, col: offset };
      const start = this.lineStarts[low - 1];
      return { line: low, col: offset - start + 1 };
    };
  }
};

// node_modules/yaml/browser/dist/parse/parser.js
function includesToken(list, type) {
  for (let i = 0; i < list.length; ++i)
    if (list[i].type === type)
      return true;
  return false;
}
function findNonEmptyIndex(list) {
  for (let i = 0; i < list.length; ++i) {
    switch (list[i].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return i;
    }
  }
  return -1;
}
function isFlowToken(token) {
  switch (token?.type) {
    case "alias":
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "flow-collection":
      return true;
    default:
      return false;
  }
}
function getPrevProps(parent) {
  switch (parent.type) {
    case "document":
      return parent.start;
    case "block-map": {
      const it = parent.items[parent.items.length - 1];
      return it.sep ?? it.start;
    }
    case "block-seq":
      return parent.items[parent.items.length - 1].start;
    /* istanbul ignore next should not happen */
    default:
      return [];
  }
}
function getFirstKeyStartProps(prev) {
  if (prev.length === 0)
    return [];
  let i = prev.length;
  loop: while (--i >= 0) {
    switch (prev[i].type) {
      case "doc-start":
      case "explicit-key-ind":
      case "map-value-ind":
      case "seq-item-ind":
      case "newline":
        break loop;
    }
  }
  while (prev[++i]?.type === "space") {
  }
  return prev.splice(i, prev.length);
}
function arrayPushArray(target, source) {
  if (source.length < 1e5)
    Array.prototype.push.apply(target, source);
  else
    for (let i = 0; i < source.length; ++i)
      target.push(source[i]);
}
function fixFlowSeqItems(fc) {
  if (fc.start.type === "flow-seq-start") {
    for (const it of fc.items) {
      if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
        if (it.key)
          it.value = it.key;
        delete it.key;
        if (isFlowToken(it.value)) {
          if (it.value.end)
            arrayPushArray(it.value.end, it.sep);
          else
            it.value.end = it.sep;
        } else
          arrayPushArray(it.start, it.sep);
        delete it.sep;
      }
    }
  }
}
var Parser = class {
  /**
   * @param onNewLine - If defined, called separately with the start position of
   *   each new line (in `parse()`, including the start of input).
   */
  constructor(onNewLine) {
    this.atNewLine = true;
    this.atScalar = false;
    this.indent = 0;
    this.offset = 0;
    this.onKeyLine = false;
    this.stack = [];
    this.source = "";
    this.type = "";
    this.lexer = new Lexer();
    this.onNewLine = onNewLine;
  }
  /**
   * Parse `source` as a YAML stream.
   * If `incomplete`, a part of the last line may be left as a buffer for the next call.
   *
   * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
   *
   * @returns A generator of tokens representing each directive, document, and other structure.
   */
  *parse(source, incomplete = false) {
    if (this.onNewLine && this.offset === 0)
      this.onNewLine(0);
    for (const lexeme of this.lexer.lex(source, incomplete))
      yield* this.next(lexeme);
    if (!incomplete)
      yield* this.end();
  }
  /**
   * Advance the parser by the `source` of one lexical token.
   */
  *next(source) {
    this.source = source;
    if (this.atScalar) {
      this.atScalar = false;
      yield* this.step();
      this.offset += source.length;
      return;
    }
    const type = tokenType(source);
    if (!type) {
      const message = `Not a YAML token: ${source}`;
      yield* this.pop({ type: "error", offset: this.offset, message, source });
      this.offset += source.length;
    } else if (type === "scalar") {
      this.atNewLine = false;
      this.atScalar = true;
      this.type = "scalar";
    } else {
      this.type = type;
      yield* this.step();
      switch (type) {
        case "newline":
          this.atNewLine = true;
          this.indent = 0;
          if (this.onNewLine)
            this.onNewLine(this.offset + source.length);
          break;
        case "space":
          if (this.atNewLine && source[0] === " ")
            this.indent += source.length;
          break;
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
          if (this.atNewLine)
            this.indent += source.length;
          break;
        case "doc-mode":
        case "flow-error-end":
          return;
        default:
          this.atNewLine = false;
      }
      this.offset += source.length;
    }
  }
  /** Call at end of input to push out any remaining constructions */
  *end() {
    while (this.stack.length > 0)
      yield* this.pop();
  }
  get sourceToken() {
    const st = {
      type: this.type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
    return st;
  }
  *step() {
    const top = this.peek(1);
    if (this.type === "doc-end" && top?.type !== "doc-end") {
      while (this.stack.length > 0)
        yield* this.pop();
      this.stack.push({
        type: "doc-end",
        offset: this.offset,
        source: this.source
      });
      return;
    }
    if (!top)
      return yield* this.stream();
    switch (top.type) {
      case "document":
        return yield* this.document(top);
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return yield* this.scalar(top);
      case "block-scalar":
        return yield* this.blockScalar(top);
      case "block-map":
        return yield* this.blockMap(top);
      case "block-seq":
        return yield* this.blockSequence(top);
      case "flow-collection":
        return yield* this.flowCollection(top);
      case "doc-end":
        return yield* this.documentEnd(top);
    }
    yield* this.pop();
  }
  peek(n) {
    return this.stack[this.stack.length - n];
  }
  *pop(error) {
    const token = error ?? this.stack.pop();
    if (!token) {
      const message = "Tried to pop an empty stack";
      yield { type: "error", offset: this.offset, source: "", message };
    } else if (this.stack.length === 0) {
      yield token;
    } else {
      const top = this.peek(1);
      if (token.type === "block-scalar") {
        token.indent = "indent" in top ? top.indent : 0;
      } else if (token.type === "flow-collection" && top.type === "document") {
        token.indent = 0;
      }
      if (token.type === "flow-collection")
        fixFlowSeqItems(token);
      switch (top.type) {
        case "document":
          top.value = token;
          break;
        case "block-scalar":
          top.props.push(token);
          break;
        case "block-map": {
          const it = top.items[top.items.length - 1];
          if (it.value) {
            top.items.push({ start: [], key: token, sep: [] });
            this.onKeyLine = true;
            return;
          } else if (it.sep) {
            it.value = token;
          } else {
            Object.assign(it, { key: token, sep: [] });
            this.onKeyLine = !it.explicitKey;
            return;
          }
          break;
        }
        case "block-seq": {
          const it = top.items[top.items.length - 1];
          if (it.value)
            top.items.push({ start: [], value: token });
          else
            it.value = token;
          break;
        }
        case "flow-collection": {
          const it = top.items[top.items.length - 1];
          if (!it || it.value)
            top.items.push({ start: [], key: token, sep: [] });
          else if (it.sep)
            it.value = token;
          else
            Object.assign(it, { key: token, sep: [] });
          return;
        }
        /* istanbul ignore next should not happen */
        default:
          yield* this.pop();
          yield* this.pop(token);
      }
      if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
        const last = token.items[token.items.length - 1];
        if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
          if (top.type === "document")
            top.end = last.start;
          else
            top.items.push({ start: last.start });
          token.items.splice(-1, 1);
        }
      }
    }
  }
  *stream() {
    switch (this.type) {
      case "directive-line":
        yield { type: "directive", offset: this.offset, source: this.source };
        return;
      case "byte-order-mark":
      case "space":
      case "comment":
      case "newline":
        yield this.sourceToken;
        return;
      case "doc-mode":
      case "doc-start": {
        const doc = {
          type: "document",
          offset: this.offset,
          start: []
        };
        if (this.type === "doc-start")
          doc.start.push(this.sourceToken);
        this.stack.push(doc);
        return;
      }
    }
    yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML stream`,
      source: this.source
    };
  }
  *document(doc) {
    if (doc.value)
      return yield* this.lineEnd(doc);
    switch (this.type) {
      case "doc-start": {
        if (findNonEmptyIndex(doc.start) !== -1) {
          yield* this.pop();
          yield* this.step();
        } else
          doc.start.push(this.sourceToken);
        return;
      }
      case "anchor":
      case "tag":
      case "space":
      case "comment":
      case "newline":
        doc.start.push(this.sourceToken);
        return;
    }
    const bv = this.startBlockValue(doc);
    if (bv)
      this.stack.push(bv);
    else {
      yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML document`,
        source: this.source
      };
    }
  }
  *scalar(scalar) {
    if (this.type === "map-value-ind") {
      const prev = getPrevProps(this.peek(2));
      const start = getFirstKeyStartProps(prev);
      let sep;
      if (scalar.end) {
        sep = scalar.end;
        sep.push(this.sourceToken);
        delete scalar.end;
      } else
        sep = [this.sourceToken];
      const map2 = {
        type: "block-map",
        offset: scalar.offset,
        indent: scalar.indent,
        items: [{ start, key: scalar, sep }]
      };
      this.onKeyLine = true;
      this.stack[this.stack.length - 1] = map2;
    } else
      yield* this.lineEnd(scalar);
  }
  *blockScalar(scalar) {
    switch (this.type) {
      case "space":
      case "comment":
      case "newline":
        scalar.props.push(this.sourceToken);
        return;
      case "scalar":
        scalar.source = this.source;
        this.atNewLine = true;
        this.indent = 0;
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        yield* this.pop();
        break;
      /* istanbul ignore next should not happen */
      default:
        yield* this.pop();
        yield* this.step();
    }
  }
  *blockMap(map2) {
    const it = map2.items[map2.items.length - 1];
    switch (this.type) {
      case "newline":
        this.onKeyLine = false;
        if (it.value) {
          const end = "end" in it.value ? it.value.end : void 0;
          const last = Array.isArray(end) ? end[end.length - 1] : void 0;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            map2.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          it.start.push(this.sourceToken);
        }
        return;
      case "space":
      case "comment":
        if (it.value) {
          map2.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          if (this.atIndentedComment(it.start, map2.indent)) {
            const prev = map2.items[map2.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              arrayPushArray(end, it.start);
              end.push(this.sourceToken);
              map2.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= map2.indent) {
      const atMapIndent = !this.onKeyLine && this.indent === map2.indent;
      const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
      let start = [];
      if (atNextItem && it.sep && !it.value) {
        const nl = [];
        for (let i = 0; i < it.sep.length; ++i) {
          const st = it.sep[i];
          switch (st.type) {
            case "newline":
              nl.push(i);
              break;
            case "space":
              break;
            case "comment":
              if (st.indent > map2.indent)
                nl.length = 0;
              break;
            default:
              nl.length = 0;
          }
        }
        if (nl.length >= 2)
          start = it.sep.splice(nl[1]);
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map2.items.push({ start });
            this.onKeyLine = true;
          } else if (it.sep) {
            it.sep.push(this.sourceToken);
          } else {
            it.start.push(this.sourceToken);
          }
          return;
        case "explicit-key-ind":
          if (!it.sep && !it.explicitKey) {
            it.start.push(this.sourceToken);
            it.explicitKey = true;
          } else if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map2.items.push({ start, explicitKey: true });
          } else {
            this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken], explicitKey: true }]
            });
          }
          this.onKeyLine = true;
          return;
        case "map-value-ind":
          if (it.explicitKey) {
            if (!it.sep) {
              if (includesToken(it.start, "newline")) {
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              } else {
                const start2 = getFirstKeyStartProps(it.start);
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                });
              }
            } else if (it.value) {
              map2.items.push({ start: [], key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start, key: null, sep: [this.sourceToken] }]
              });
            } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
              const start2 = getFirstKeyStartProps(it.start);
              const key = it.key;
              const sep = it.sep;
              sep.push(this.sourceToken);
              delete it.key;
              delete it.sep;
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: start2, key, sep }]
              });
            } else if (start.length > 0) {
              it.sep = it.sep.concat(start, this.sourceToken);
            } else {
              it.sep.push(this.sourceToken);
            }
          } else {
            if (!it.sep) {
              Object.assign(it, { key: null, sep: [this.sourceToken] });
            } else if (it.value || atNextItem) {
              map2.items.push({ start, key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: [], key: null, sep: [this.sourceToken] }]
              });
            } else {
              it.sep.push(this.sourceToken);
            }
          }
          this.onKeyLine = true;
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (atNextItem || it.value) {
            map2.items.push({ start, key: fs, sep: [] });
            this.onKeyLine = true;
          } else if (it.sep) {
            this.stack.push(fs);
          } else {
            Object.assign(it, { key: fs, sep: [] });
            this.onKeyLine = true;
          }
          return;
        }
        default: {
          const bv = this.startBlockValue(map2);
          if (bv) {
            if (bv.type === "block-seq") {
              if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                yield* this.pop({
                  type: "error",
                  offset: this.offset,
                  message: "Unexpected block-seq-ind on same line with key",
                  source: this.source
                });
                return;
              }
            } else if (atMapIndent) {
              map2.items.push({ start });
            }
            this.stack.push(bv);
            return;
          }
        }
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *blockSequence(seq2) {
    const it = seq2.items[seq2.items.length - 1];
    switch (this.type) {
      case "newline":
        if (it.value) {
          const end = "end" in it.value ? it.value.end : void 0;
          const last = Array.isArray(end) ? end[end.length - 1] : void 0;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            seq2.items.push({ start: [this.sourceToken] });
        } else
          it.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (it.value)
          seq2.items.push({ start: [this.sourceToken] });
        else {
          if (this.atIndentedComment(it.start, seq2.indent)) {
            const prev = seq2.items[seq2.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              arrayPushArray(end, it.start);
              end.push(this.sourceToken);
              seq2.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
      case "anchor":
      case "tag":
        if (it.value || this.indent <= seq2.indent)
          break;
        it.start.push(this.sourceToken);
        return;
      case "seq-item-ind":
        if (this.indent !== seq2.indent)
          break;
        if (it.value || includesToken(it.start, "seq-item-ind"))
          seq2.items.push({ start: [this.sourceToken] });
        else
          it.start.push(this.sourceToken);
        return;
    }
    if (this.indent > seq2.indent) {
      const bv = this.startBlockValue(seq2);
      if (bv) {
        this.stack.push(bv);
        return;
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *flowCollection(fc) {
    const it = fc.items[fc.items.length - 1];
    if (this.type === "flow-error-end") {
      let top;
      do {
        yield* this.pop();
        top = this.peek(1);
      } while (top?.type === "flow-collection");
    } else if (fc.end.length === 0) {
      switch (this.type) {
        case "comma":
        case "explicit-key-ind":
          if (!it || it.sep)
            fc.items.push({ start: [this.sourceToken] });
          else
            it.start.push(this.sourceToken);
          return;
        case "map-value-ind":
          if (!it || it.value)
            fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            Object.assign(it, { key: null, sep: [this.sourceToken] });
          return;
        case "space":
        case "comment":
        case "newline":
        case "anchor":
        case "tag":
          if (!it || it.value)
            fc.items.push({ start: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            it.start.push(this.sourceToken);
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (!it || it.value)
            fc.items.push({ start: [], key: fs, sep: [] });
          else if (it.sep)
            this.stack.push(fs);
          else
            Object.assign(it, { key: fs, sep: [] });
          return;
        }
        case "flow-map-end":
        case "flow-seq-end":
          fc.end.push(this.sourceToken);
          return;
      }
      const bv = this.startBlockValue(fc);
      if (bv)
        this.stack.push(bv);
      else {
        yield* this.pop();
        yield* this.step();
      }
    } else {
      const parent = this.peek(2);
      if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
        yield* this.pop();
        yield* this.step();
      } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        fixFlowSeqItems(fc);
        const sep = fc.end.splice(1, fc.end.length);
        sep.push(this.sourceToken);
        const map2 = {
          type: "block-map",
          offset: fc.offset,
          indent: fc.indent,
          items: [{ start, key: fc, sep }]
        };
        this.onKeyLine = true;
        this.stack[this.stack.length - 1] = map2;
      } else {
        yield* this.lineEnd(fc);
      }
    }
  }
  flowScalar(type) {
    if (this.onNewLine) {
      let nl = this.source.indexOf("\n") + 1;
      while (nl !== 0) {
        this.onNewLine(this.offset + nl);
        nl = this.source.indexOf("\n", nl) + 1;
      }
    }
    return {
      type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  startBlockValue(parent) {
    switch (this.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return this.flowScalar(this.type);
      case "block-scalar-header":
        return {
          type: "block-scalar",
          offset: this.offset,
          indent: this.indent,
          props: [this.sourceToken],
          source: ""
        };
      case "flow-map-start":
      case "flow-seq-start":
        return {
          type: "flow-collection",
          offset: this.offset,
          indent: this.indent,
          start: this.sourceToken,
          items: [],
          end: []
        };
      case "seq-item-ind":
        return {
          type: "block-seq",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: [this.sourceToken] }]
        };
      case "explicit-key-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        start.push(this.sourceToken);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, explicitKey: true }]
        };
      }
      case "map-value-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, key: null, sep: [this.sourceToken] }]
        };
      }
    }
    return null;
  }
  atIndentedComment(start, indent) {
    if (this.type !== "comment")
      return false;
    if (this.indent <= indent)
      return false;
    return start.every((st) => st.type === "newline" || st.type === "space");
  }
  *documentEnd(docEnd) {
    if (this.type !== "doc-mode") {
      if (docEnd.end)
        docEnd.end.push(this.sourceToken);
      else
        docEnd.end = [this.sourceToken];
      if (this.type === "newline")
        yield* this.pop();
    }
  }
  *lineEnd(token) {
    switch (this.type) {
      case "comma":
      case "doc-start":
      case "doc-end":
      case "flow-seq-end":
      case "flow-map-end":
      case "map-value-ind":
        yield* this.pop();
        yield* this.step();
        break;
      case "newline":
        this.onKeyLine = false;
      // fallthrough
      case "space":
      case "comment":
      default:
        if (token.end)
          token.end.push(this.sourceToken);
        else
          token.end = [this.sourceToken];
        if (this.type === "newline")
          yield* this.pop();
    }
  }
};

// node_modules/yaml/browser/dist/public-api.js
function parseOptions(options) {
  const prettyErrors = options.prettyErrors !== false;
  const lineCounter = options.lineCounter || prettyErrors && new LineCounter() || null;
  return { lineCounter, prettyErrors };
}
function parseDocument(source, options = {}) {
  const { lineCounter, prettyErrors } = parseOptions(options);
  const parser = new Parser(lineCounter?.addNewLine);
  const composer = new Composer(options);
  let doc = null;
  for (const _doc of composer.compose(parser.parse(source), true, source.length)) {
    if (!doc)
      doc = _doc;
    else if (doc.options.logLevel !== "silent") {
      doc.errors.push(new YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
  }
  if (prettyErrors && lineCounter) {
    doc.errors.forEach(prettifyError(source, lineCounter));
    doc.warnings.forEach(prettifyError(source, lineCounter));
  }
  return doc;
}
function parse(src, reviver, options) {
  let _reviver = void 0;
  if (typeof reviver === "function") {
    _reviver = reviver;
  } else if (options === void 0 && reviver && typeof reviver === "object") {
    options = reviver;
  }
  const doc = parseDocument(src, options);
  if (!doc)
    return null;
  doc.warnings.forEach((warning) => warn(doc.options.logLevel, warning));
  if (doc.errors.length > 0) {
    if (doc.options.logLevel !== "silent")
      throw doc.errors[0];
    else
      doc.errors = [];
  }
  return doc.toJS(Object.assign({ reviver: _reviver }, options));
}
function stringify3(value2, replacer, options) {
  let _replacer = null;
  if (typeof replacer === "function" || Array.isArray(replacer)) {
    _replacer = replacer;
  } else if (options === void 0 && replacer) {
    options = replacer;
  }
  if (typeof options === "string")
    options = options.length;
  if (typeof options === "number") {
    const indent = Math.round(options);
    options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
  }
  if (value2 === void 0) {
    const { keepUndefined } = options ?? replacer ?? {};
    if (!keepUndefined)
      return void 0;
  }
  if (isDocument(value2) && !_replacer)
    return value2.toString(options);
  return new Document(value2, _replacer, options).toString(options);
}

// src/nodes.js
var fail = (message) => {
  throw new Error(message);
};
var encode64 = (text) => btoa(Array.from(new TextEncoder().encode(text), (b) => String.fromCharCode(b)).join(""));
function decode64(text) {
  text = text.trim().replace(/-/g, "+").replace(/_/g, "/");
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(text)) fail("Base64 \u683C\u5F0F\u9519\u8BEF");
  return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(atob(text), (c) => c.charCodeAt(0)));
}
var bool = (x) => x === true || x === "true" || x === "1" || x === 1;
function keys(object, allowed2, context) {
  for (const key of Object.keys(object || {})) if (!allowed2.split(" ").includes(key)) fail(`${context} \u5C1A\u4E0D\u652F\u6301\u5B57\u6BB5 ${key}`);
}
function clean(node) {
  const fields = {
    shadowsocks: "method password",
    vmess: "uuid security alter_id tls transport packet_encoding",
    vless: "uuid flow tls transport packet_encoding",
    trojan: "password tls transport",
    hysteria2: "password tls obfs up_mbps down_mbps server_ports",
    tuic: "uuid password tls congestion_control udp_relay_mode"
  };
  if (!fields[node.type]) fail(`\u6682\u4E0D\u652F\u6301\u8282\u70B9\u534F\u8BAE ${node.type}`);
  keys(node, `type tag server server_port network ${fields[node.type]}`, "\u8282\u70B9");
  node.server = String(node.server || "").replace(/^\[|\]$/g, "");
  node.server_port = Number(node.server_port);
  if (!node.server || /[\s,\r\n]/.test(node.server)) fail("\u8282\u70B9\u670D\u52A1\u5668\u5730\u5740\u65E0\u6548");
  if (node.server_ports !== void 0) {
    if (!Array.isArray(node.server_ports) || !node.server_ports.length || node.server_ports.some((range) => {
      if (typeof range !== "string" || !/^\d{1,5}:\d{1,5}$/.test(range)) return true;
      const [start, end] = range.split(":").map(Number);
      return start < 1 || end > 65535 || start > end;
    })) fail("\u8282\u70B9\u7AEF\u53E3\u8DF3\u8DC3\u8303\u56F4\u65E0\u6548");
    delete node.server_port;
  } else if (!Number.isInteger(node.server_port) || node.server_port < 1 || node.server_port > 65535) fail("\u8282\u70B9\u7AEF\u53E3\u65E0\u6548");
  node.tag = String(node.tag || `${node.type}-${node.server}`);
  if (["vless", "vmess", "tuic"].includes(node.type) && !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(node.uuid || "")) fail("\u8282\u70B9 UUID \u65E0\u6548");
  if (["shadowsocks", "trojan", "hysteria2", "tuic"].includes(node.type) && !node.password) fail("\u8282\u70B9\u7F3A\u5C11\u5BC6\u7801");
  if (node.type === "shadowsocks" && !node.method) fail("Shadowsocks \u7F3A\u5C11\u52A0\u5BC6\u65B9\u5F0F");
  if (node.network && !["tcp", "udp"].includes(node.network)) fail("\u8282\u70B9 network \u65E0\u6548");
  if (node.packet_encoding && !["xudp", "packetaddr"].includes(node.packet_encoding)) fail("\u8282\u70B9 packet_encoding \u65E0\u6548");
  if (node.type !== "vless" && node.flow) fail("\u8282\u70B9 flow \u53EA\u9002\u7528\u4E8E VLESS");
  if (node.transport && !["vless", "vmess", "trojan"].includes(node.type)) fail("\u8282\u70B9\u534F\u8BAE\u4E0D\u652F\u6301\u6B64 transport");
  if (node.tls && node.type === "shadowsocks") fail("\u6682\u4E0D\u652F\u6301 Shadowsocks over TLS");
  if (["hysteria2", "tuic"].includes(node.type) && !node.tls?.enabled) fail("\u8282\u70B9\u534F\u8BAE\u8981\u6C42 TLS");
  const pins = node.tls?.certificate_sha256;
  if (pins !== void 0 && (!node.tls.enabled || !Array.isArray(pins) || !pins.length || pins.some((pin) => typeof pin !== "string" || !/^[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]=$/.test(pin)))) {
    fail("TLS \u8BC1\u4E66 SHA-256 \u6307\u7EB9\u65E0\u6548");
  }
  if (node.obfs && (node.type !== "hysteria2" || node.obfs.type !== "salamander" || !node.obfs.password)) fail("\u8282\u70B9 obfs \u65E0\u6548");
  for (const k of ["up_mbps", "down_mbps"]) if (node[k] !== void 0 && (!Number.isFinite(node[k]) || node[k] <= 0)) fail("\u8282\u70B9\u5E26\u5BBD\u53C2\u6570\u65E0\u6548");
  if (node.alter_id !== void 0 && (!Number.isInteger(node.alter_id) || node.alter_id < 0)) fail("VMess alterId \u65E0\u6548");
  if (node.flow && node.flow !== "xtls-rprx-vision") fail("\u4E0D\u652F\u6301\u6B64 VLESS flow");
  if (node.flow && (node.transport || !node.tls?.enabled)) fail("Vision \u9700\u8981 TCP \u548C TLS/Reality");
  if (node.tls?.reality && (!node.tls.reality.public_key || !node.tls.server_name)) fail("Reality \u7F3A\u5C11 public key \u6216 SNI");
  return node;
}
function parseURI(line) {
  const scheme = line.split("://")[0].toLowerCase();
  if (scheme === "vmess") {
    const v = JSON.parse(decode64(line.slice(8)));
    keys(v, "v ps add port id aid scy net type host path tls sni alpn fp allowInsecure", "VMess");
    if (v.type && v.type !== "none") fail("VMess \u4E0D\u652F\u6301\u6B64\u4F2A\u88C5\u7C7B\u578B");
    const q2 = new URLSearchParams({ type: v.net || "tcp", security: v.tls || "none", path: v.path || "/", serviceName: v.net === "grpc" ? v.path || "" : "", host: v.host || "", sni: v.sni || v.host || "", alpn: v.alpn || "", fp: v.fp || "", allowInsecure: String(v.allowInsecure || "") });
    return clean({ type: "vmess", tag: v.ps, server: v.add, server_port: v.port, uuid: v.id, security: v.scy || "auto", alter_id: Number(v.aid || 0), ...extras(q2) });
  }
  let input = line;
  if (scheme === "ss") {
    const [body, fragment = ""] = line.slice(5).split("#");
    if (!body.includes("@")) input = `ss://${decode64(body)}#${fragment}`;
  }
  const u = new URL(input), q = u.searchParams;
  const type = { ss: "shadowsocks", hy2: "hysteria2" }[scheme] || scheme;
  if (!["vless", "trojan", "shadowsocks", "hysteria2", "tuic"].includes(type)) fail(`\u4E0D\u652F\u6301\u8F93\u5165\u534F\u8BAE ${scheme}`);
  const xhttp = type === "vless" && q.get("type") === "xhttp";
  const common = "security sni peer alpn fp pbk sid allowInsecure insecure allow_insecure";
  const queryFields = {
    vless: `${common} support-x25519mlkem768 type encryption flow host path serviceName mode packetEncoding headerType pcs quicSecurity${xhttp ? " extra" : ""}`,
    trojan: `${common} type host path serviceName mode`,
    hysteria2: `${common} obfs obfs-password upmbps downmbps pinSHA256 mport`,
    tuic: `${common} congestion_control udp_relay_mode`,
    shadowsocks: "plugin"
  };
  keys(Object.fromEntries(q), queryFields[type], "\u8282\u70B9\u94FE\u63A5");
  const hybrid = q.getAll("support-x25519mlkem768");
  if (hybrid.length && (q.get("security") !== "reality" || hybrid.length !== 1 || !/^(true|false|1|0)$/.test(hybrid[0]))) {
    fail("Reality support-x25519mlkem768 \u5FC5\u987B\u662F\u5355\u4E2A\u5E03\u5C14\u503C");
  }
  if (q.getAll("headerType").some((value2) => value2 && value2 !== "none") || q.getAll("pcs").some(Boolean) || q.getAll("quicSecurity").some((value2) => value2 && value2 !== "none")) {
    fail("\u4E0D\u652F\u6301\u975E\u9ED8\u8BA4 VLESS headerType\u3001pcs \u6216 quicSecurity");
  }
  if (q.get("encryption") && q.get("encryption") !== "none") fail("\u6682\u4E0D\u652F\u6301 VLESS encryption");
  if (q.get("plugin")) fail("\u6682\u4E0D\u652F\u6301 Shadowsocks \u63D2\u4EF6\uFF0C\u8BF7\u4F7F\u7528\u65E0\u63D2\u4EF6\u8BA2\u9605");
  if (q.get("mode") && !xhttp && q.get("mode") !== "gun") fail("\u6682\u4E0D\u652F\u6301\u6B64 gRPC mode");
  const n = { type, tag: decodeURIComponent(u.hash.slice(1)), server: u.hostname, server_port: u.port || (["trojan", "hysteria2", "tuic"].includes(type) ? 443 : 0) };
  const user = decodeURIComponent(u.username);
  if (type === "shadowsocks") {
    const credential = u.password ? `${user}:${decodeURIComponent(u.password)}` : decode64(user);
    const colon = credential.indexOf(":");
    if (colon < 1) fail("Shadowsocks \u51ED\u636E\u683C\u5F0F\u9519\u8BEF");
    n.method = credential.slice(0, colon);
    n.password = credential.slice(colon + 1);
    if ([...q].length) fail("Shadowsocks \u67E5\u8BE2\u53C2\u6570\u6682\u4E0D\u652F\u6301");
  } else {
    if (type === "vless" || type === "tuic") n.uuid = user;
    if (type === "trojan" || type === "hysteria2") n.password = user + (u.password ? `:${decodeURIComponent(u.password)}` : "");
    if (type === "tuic") n.password = decodeURIComponent(u.password);
    Object.assign(n, extras(q, type !== "vless", xhttp));
    if (q.get("flow")) n.flow = q.get("flow");
    if (q.get("packetEncoding")) n.packet_encoding = q.get("packetEncoding");
    if (type === "hysteria2") {
      if (q.has("mport")) {
        const ports = q.getAll("mport");
        if (ports.length !== 1 || !/^\d{1,5}(?:-\d{1,5})?(?:,\d{1,5}(?:-\d{1,5})?)*$/.test(ports[0])) fail("\u8282\u70B9 mport \u683C\u5F0F\u65E0\u6548");
        n.server_ports = ports[0].split(",").map((range) => {
          const [start, end = start] = range.split("-");
          return `${Number(start)}:${Number(end)}`;
        });
      }
      if (q.has("pinSHA256")) {
        const pins = q.getAll("pinSHA256");
        const fingerprint = pins[0];
        if (pins.length !== 1 || !/^(?:[0-9a-f]{64}|[0-9a-f]{2}(?::[0-9a-f]{2}){31})$/i.test(fingerprint)) {
          fail("\u8282\u70B9 pinSHA256 \u683C\u5F0F\u65E0\u6548");
        }
        if (!n.tls?.enabled) fail("\u8282\u70B9 pinSHA256 \u8981\u6C42 TLS");
        const bytes = fingerprint.replace(/:/g, "").match(/../g);
        n.tls.certificate_sha256 = [btoa(bytes.map((byte) => String.fromCharCode(parseInt(byte, 16))).join(""))];
      }
      if (q.get("obfs")) n.obfs = { type: q.get("obfs"), password: q.get("obfs-password") || "" };
      if (q.get("upmbps")) n.up_mbps = Number(q.get("upmbps"));
      if (q.get("downmbps")) n.down_mbps = Number(q.get("downmbps"));
    }
    if (type === "tuic") {
      n.congestion_control = q.get("congestion_control") || "cubic";
      n.udp_relay_mode = q.get("udp_relay_mode") || "native";
    }
  }
  return clean(n);
}
function extras(q, defaultTLS = false, xhttp = false) {
  const n = {}, security = q.get("security") || (defaultTLS ? "tls" : "none");
  if (!["none", "tls", "reality", ""].includes(security)) fail("\u4E0D\u652F\u6301\u6B64 TLS security");
  if (security === "tls" || security === "reality") {
    n.tls = { enabled: true, insecure: bool(q.get("allowInsecure") || q.get("insecure") || q.get("allow_insecure")) };
    if (q.get("sni") || q.get("peer") || q.get("host")) n.tls.server_name = q.get("sni") || q.get("peer") || q.get("host");
    if (q.get("alpn")) n.tls.alpn = q.get("alpn").split(",");
    if (q.get("fp")) n.tls.utls = { enabled: true, fingerprint: q.get("fp") };
    if (security === "reality") {
      n.tls.reality = { enabled: true, public_key: q.get("pbk") || "", short_id: q.get("sid") || "" };
      const hybrid = q.get("support-x25519mlkem768");
      if (hybrid !== null) n.tls.reality.support_x25519mlkem768 = hybrid === "true" || hybrid === "1";
      n.tls.utls ||= { enabled: true, fingerprint: "chrome" };
    }
  }
  const type = q.get("type") || "tcp";
  if (type === "ws") {
    const pathURL = new URL(q.get("path") || "/", "https://placeholder.invalid");
    n.transport = { type: "ws", path: pathURL.pathname + pathURL.search };
    if (pathURL.searchParams.has("ed")) {
      n.transport.max_early_data = Number(pathURL.searchParams.get("ed"));
      if (!Number.isInteger(n.transport.max_early_data) || n.transport.max_early_data < 0) fail("WebSocket ed \u65E0\u6548");
      n.transport.early_data_header_name = "Sec-WebSocket-Protocol";
      pathURL.searchParams.delete("ed");
      n.transport.path = pathURL.pathname + pathURL.search;
    }
    if (q.get("host")) n.transport.headers = { Host: q.get("host") };
  } else if (type === "httpupgrade" || xhttp) {
    n.transport = { type, path: q.get("path") || "/" };
    if (q.get("host")) n.transport.host = q.get("host");
    if (xhttp && q.has("mode")) {
      const mode = q.get("mode");
      if (!["auto", "packet-up", "stream-up", "stream-one"].includes(mode)) fail("\u8282\u70B9 XHTTP mode \u65E0\u6548");
      n.transport.mode = mode;
    }
    if (xhttp && q.has("extra")) {
      let extra;
      try {
        extra = JSON.parse(q.get("extra"));
      } catch {
        fail("\u8282\u70B9 XHTTP extra \u5FC5\u987B\u662F JSON \u5BF9\u8C61");
      }
      if (!extra || typeof extra !== "object" || Array.isArray(extra)) fail("\u8282\u70B9 XHTTP extra \u5FC5\u987B\u662F JSON \u5BF9\u8C61");
      n.transport.extra = extra;
    }
  } else if (type === "grpc") n.transport = { type: "grpc", service_name: q.get("serviceName") || "" };
  else if (type !== "tcp") fail(`\u6682\u4E0D\u652F\u6301\u4F20\u8F93\u65B9\u5F0F ${type}`);
  return n;
}
function fromClash(p) {
  keys(p, "name type server port uuid password cipher alterId cipher flow tls servername sni skip-cert-verify alpn client-fingerprint reality-opts network ws-opts grpc-opts udp packet-encoding up down obfs obfs-password congestion-controller udp-relay-mode", "Clash \u8282\u70B9");
  const n = { type: p.type === "ss" ? "shadowsocks" : p.type, tag: p.name, server: p.server, server_port: p.port };
  if (p.uuid) n.uuid = p.uuid;
  if (p.password !== void 0) n.password = String(p.password);
  if (p.type === "ss") n.method = p.cipher;
  if (p.type === "vmess") {
    n.security = p.cipher || "auto";
    n.alter_id = p.alterId || 0;
  }
  if (p.flow) n.flow = p.flow;
  if (p["packet-encoding"]) n.packet_encoding = p["packet-encoding"];
  if (p.tls || ["trojan", "hysteria2", "tuic"].includes(p.type) || p["reality-opts"]) {
    n.tls = { enabled: true, insecure: !!p["skip-cert-verify"] };
    if (p.servername || p.sni) n.tls.server_name = p.servername || p.sni;
    if (p.alpn) n.tls.alpn = p.alpn;
    if (p["client-fingerprint"]) n.tls.utls = { enabled: true, fingerprint: p["client-fingerprint"] };
    if (p["reality-opts"]) {
      const reality = p["reality-opts"];
      keys(reality, "public-key short-id support-x25519mlkem768", "Reality");
      n.tls.reality = { enabled: true, public_key: reality["public-key"], short_id: reality["short-id"] || "" };
      if (Object.hasOwn(reality, "support-x25519mlkem768")) n.tls.reality.support_x25519mlkem768 = reality["support-x25519mlkem768"];
    }
  }
  if (p.network === "ws") {
    const w = p["ws-opts"] || {};
    keys(w, "path headers max-early-data early-data-header-name", "Clash WebSocket");
    n.transport = { type: "ws", path: w.path || "/" };
    if (w.headers) n.transport.headers = w.headers;
    if (w["max-early-data"]) {
      n.transport.max_early_data = w["max-early-data"];
      n.transport.early_data_header_name = w["early-data-header-name"] || "Sec-WebSocket-Protocol";
    }
  } else if (p.network === "grpc") {
    keys(p["grpc-opts"] || {}, "grpc-service-name", "Clash gRPC");
    n.transport = { type: "grpc", service_name: p["grpc-opts"]?.["grpc-service-name"] || "" };
  } else if (p.network && p.network !== "tcp") fail(`\u4E0D\u652F\u6301 Clash \u4F20\u8F93 ${p.network}`);
  if (p.obfs) n.obfs = { type: p.obfs, password: p["obfs-password"] || "" };
  if (p.up) n.up_mbps = Number(p.up);
  if (p.down) n.down_mbps = Number(p.down);
  if (p["congestion-controller"]) n.congestion_control = p["congestion-controller"];
  if (p["udp-relay-mode"]) n.udp_relay_mode = p["udp-relay-mode"];
  if (p.udp === false) n.network = "tcp";
  return fromSingbox(n);
}
function fromSingbox(n) {
  keys(n, "type tag server server_port server_ports uuid password method security alter_id flow network packet_encoding tls transport obfs up_mbps down_mbps congestion_control udp_relay_mode", "Sing-box \u8282\u70B9");
  if (!["vless", "vmess", "trojan", "shadowsocks", "hysteria2", "tuic"].includes(n.type)) fail(`\u6682\u4E0D\u652F\u6301\u8282\u70B9\u534F\u8BAE ${n.type}`);
  if (n.tls) {
    keys(n.tls, "enabled server_name insecure alpn utls reality certificate_sha256", "TLS");
    if (n.tls.utls) keys(n.tls.utls, "enabled fingerprint", "uTLS");
    if (n.tls.reality) {
      keys(n.tls.reality, "enabled public_key short_id support_x25519mlkem768", "Reality");
      if (Object.hasOwn(n.tls.reality, "support_x25519mlkem768") && (typeof n.tls.reality.support_x25519mlkem768 !== "boolean" || !n.tls.reality.enabled)) {
        fail("Reality support-x25519mlkem768 \u5FC5\u987B\u662F\u5E03\u5C14\u503C");
      }
    }
  }
  if (n.transport) {
    const fields = {
      ws: "type path headers max_early_data early_data_header_name",
      grpc: "type service_name",
      httpupgrade: "type host path headers"
    };
    if (!Object.hasOwn(fields, n.transport.type)) fail("\u6682\u4E0D\u652F\u6301\u6B64\u4F20\u8F93\u65B9\u5F0F");
    keys(n.transport, fields[n.transport.type], "Transport");
  }
  if (n.obfs) keys(n.obfs, "type password", "Hysteria2 obfs");
  return clean(structuredClone(n));
}
function clashNodes(data) {
  const proxies = data.proxies;
  if (!proxies.some((p) => p.type === "wireguard")) return proxies.map(fromClash);
  const tunnel = proxies.find((p) => p.type === "wireguard");
  const entry = proxies.find((p) => p.type === "vless" && p.name === tunnel["dialer-proxy"]);
  if (proxies.length !== 2 || !entry || !tunnel.name || tunnel.name === entry.name || !data.rules?.includes("IP-CIDR6,::/0," + tunnel.name)) {
    fail("Clash \u4EC5\u652F\u6301 VLESS \u524D\u7F6E\u7684\u53CC\u8282\u70B9 WireGuard IPv6 \u5206\u6D41\u914D\u7F6E");
  }
  keys(tunnel, "name type server port private-key public-key ipv6 udp dialer-proxy mtu allowed-ips persistent-keepalive", "Clash WireGuard");
  if (!tunnel.server || !Number.isInteger(tunnel.port) || tunnel.port < 1 || tunnel.port > 65535 || !tunnel.ipv6 || !["private-key", "public-key"].every((key) => /^[A-Za-z0-9+/]{43}=$/.test(tunnel[key])) || !Array.isArray(tunnel["allowed-ips"]) || tunnel["allowed-ips"].join(",") !== "::/0") {
    fail("Clash WireGuard \u5730\u5740\u3001\u7AEF\u53E3\u3001\u5BC6\u94A5\u6216 IPv6 \u8DEF\u7531\u65E0\u6548");
  }
  const node = fromClash(entry);
  const { name, "dialer-proxy": dialer, ...settings } = tunnel;
  return [{ ...node, ipv6Tunnel: settings }];
}
function parseSubscription(text, depth = 0) {
  text = text.trim();
  if (!text) fail("\u8BA2\u9605\u5185\u5BB9\u4E3A\u7A7A");
  if (depth > 1) fail("\u65E0\u6CD5\u8BC6\u522B\u8BA2\u9605\u5185\u5BB9");
  let nodes;
  if (text.startsWith("{") || text.startsWith("[") || /(^|\n)\s*proxies\s*:/.test(text)) {
    const doc = parseDocument(text, { uniqueKeys: true });
    if (doc.errors.length) fail("JSON/YAML \u89E3\u6790\u5931\u8D25");
    const data = doc.toJS({ maxAliasCount: 50 });
    if (Array.isArray(data?.proxies)) nodes = clashNodes(data);
    else if (Array.isArray(data?.outbounds)) nodes = data.outbounds.filter((n) => !["direct", "block", "dns", "selector", "urltest"].includes(n.type)).map(fromSingbox);
    else fail("\u8BA2\u9605\u7F3A\u5C11 proxies \u6216 outbounds\uFF1B\u4E0D\u652F\u6301\u4EC5\u542B\u8FDC\u7A0B provider \u7684\u914D\u7F6E");
  } else if (text.includes("://")) {
    nodes = text.split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith("#")).map(parseURI);
  } else return parseSubscription(decode64(text.replace(/\s/g, "")), depth + 1);
  if (!nodes.length) fail("\u8BA2\u9605\u6CA1\u6709\u53EF\u7528\u8282\u70B9");
  return nodes;
}
function uniqueNodes(nodes) {
  const seen = /* @__PURE__ */ new Set(), names = /* @__PURE__ */ new Set(["PROXY", "AUTO", "DIRECT", "REJECT"]);
  const stable = (v) => Array.isArray(v) ? v.map(stable) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, stable(v[k])])) : v;
  return nodes.filter((n) => {
    const { tag, ...data } = n;
    const key = JSON.stringify(stable(data));
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).map((n) => {
    const base = n.tag.replace(/[\r\n,=\[\]"'|;#]/g, "_").trim() || "Node";
    let tag = base, i = 2;
    while (names.has(tag)) tag = `${base} (${i++})`;
    names.add(tag);
    return { ...n, tag };
  });
}

// src/render.js
var assert = (ok, message) => {
  if (!ok) throw new Error(message);
};
var addr = (n) => n.server.includes(":") ? `[${n.server}]` : n.server;
function value(v) {
  v = String(v);
  assert(!/[\r\n,"|;#]/.test(v) && v.trim() === v, "\u6B64\u6587\u672C\u683C\u5F0F\u65E0\u6CD5\u65E0\u635F\u8868\u793A\u542B\u5206\u9694\u7B26\u3001\u6CE8\u91CA\u7B26\u6216\u9996\u5C3E\u7A7A\u767D\u7684\u53C2\u6570");
  return v;
}
function capability(n, target) {
  if (target === "clash") return;
  if (target === "base64") {
    assert(n.type !== "vmess" || !n.tls?.reality?.enabled && !n.packet_encoding, "Base64 VMess \u65E0\u6CD5\u4FDD\u7559 Reality/packet_encoding");
    assert(!n.network, "Base64 URI \u65E0\u6CD5\u4FDD\u7559 network \u9650\u5236");
    assert(!n.transport?.headers || Object.keys(n.transport.headers).every((k) => n.transport.type === "ws" && k === "Host"), "URI \u4E0D\u652F\u6301\u6B64\u4F20\u8F93\u7684\u81EA\u5B9A\u4E49 Headers");
    assert(!n.transport?.max_early_data || n.transport.early_data_header_name === "Sec-WebSocket-Protocol", "URI \u4E0D\u652F\u6301\u6B64 early-data header");
    return;
  }
  assert(["shadowsocks", "vmess", "trojan", ...target !== "surge" ? ["vless"] : ["hysteria2"]].includes(n.type), `${target} \u5185\u7F6E\u8F93\u51FA\u5C1A\u4E0D\u652F\u6301 ${n.type}\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301\u8BE5\u534F\u8BAE\u7684\u5BA2\u6237\u7AEF`);
  assert(!n.tls?.certificate_sha256, "\u8BC1\u4E66\u56FA\u5B9A");
  if (n.type === "hysteria2") assert((!n.obfs || n.obfs.type === "salamander" && n.obfs.password) && !n.server_ports && n.tls?.enabled, "Hysteria2 \u6269\u5C55\u53C2\u6570");
  assert(!n.tls?.reality, `${target} \u5185\u7F6E\u8F93\u51FA\u5C1A\u672A\u5B9E\u73B0 Reality`);
  assert(!n.tls?.utls?.enabled || target === "loon" && n.tls.utls.fingerprint === "chrome", `${target} \u5185\u7F6E\u8F93\u51FA\u5C1A\u672A\u5B9E\u73B0\u81EA\u5B9A\u4E49 TLS \u6307\u7EB9`);
  assert(!n.tls?.alpn?.length || (target === "surge" ? n.type === "hysteria2" && n.tls.alpn.join(",") === "h3" : (target === "loon" || n.type === "trojan") && n.tls.alpn.every((x) => /^[a-zA-Z0-9./_-]{1,64}$/.test(x))), `${target} \u5185\u7F6E\u8F93\u51FA\u5C1A\u672A\u5B9E\u73B0\u81EA\u5B9A\u4E49 ALPN`);
  assert(!n.flow && !n.packet_encoding, `${target} \u5185\u7F6E\u8F93\u51FA\u5C1A\u672A\u5B9E\u73B0 flow/packet_encoding`);
  assert(!n.transport || n.transport.type === "ws", `${target} \u5185\u7F6E\u8F93\u51FA\u4E0D\u652F\u6301 ${n.transport?.type}`);
  assert(!n.transport?.max_early_data, `${target} \u5185\u7F6E\u8F93\u51FA\u5C1A\u672A\u5B9E\u73B0 WebSocket early data`);
  assert(!n.transport?.headers || Object.keys(n.transport.headers).every((k) => k === "Host"), `${target} \u5185\u7F6E\u8F93\u51FA\u5C1A\u672A\u5B9E\u73B0\u81EA\u5B9A\u4E49 WebSocket Headers`);
  assert(!n.alter_id, `${target} \u5185\u7F6E\u8F93\u51FA\u53EA\u652F\u6301 VMess AEAD\uFF08alterId=0\uFF09`);
  assert(n.network !== "udp", `${target} \u5185\u7F6E\u8F93\u51FA\u5C1A\u4E0D\u652F\u6301\u4EC5 UDP \u8282\u70B9`);
  if (n.type === "trojan") assert(n.tls?.enabled, `${target} Trojan \u8981\u6C42 TLS`);
  if (target === "loon" && n.type === "trojan") assert(!n.transport, "Loon \u5185\u7F6E\u8F93\u51FA\u6682\u53EA\u652F\u6301 Trojan TCP");
  if (target === "surge" && n.type === "vmess") assert(["auto", "aes-128-gcm"].includes(n.security || "auto"), "Surge VMess \u65E0\u6CD5\u4FDD\u7559\u6B64\u52A0\u5BC6\u65B9\u5F0F");
  if (target === "quanx" && n.transport && n.tls?.server_name && n.transport.headers?.Host) assert(n.tls.server_name === n.transport.headers.Host, "Quantumult X \u7684 WSS \u8F93\u51FA\u8981\u6C42 SNI \u4E0E Host \u4E00\u81F4");
}
function toClash(n) {
  assert(!n.tls?.certificate_sha256, "Clash \u5185\u7F6E\u8F93\u51FA\u5C1A\u4E0D\u652F\u6301\u8BC1\u4E66 SHA-256 \u56FA\u5B9A");
  assert(!n.server_ports, "Clash \u5185\u7F6E\u8F93\u51FA\u5C1A\u4E0D\u652F\u6301\u7AEF\u53E3\u8DF3\u8DC3");
  assert(!n.transport || ["ws", "grpc", "xhttp"].includes(n.transport.type), `Clash \u5185\u7F6E\u8F93\u51FA\u4E0D\u652F\u6301 ${n.transport?.type}`);
  const p = { name: n.tag, type: n.type === "shadowsocks" ? "ss" : n.type, server: n.server, port: n.server_port, udp: n.network !== "tcp" };
  assert(n.network !== "udp", "Clash \u5185\u7F6E\u8F93\u51FA\u6682\u4E0D\u652F\u6301\u4EC5 UDP \u8282\u70B9");
  if (n.uuid) p.uuid = n.uuid;
  if (n.password) p.password = n.password;
  if (n.method) p.cipher = n.method;
  if (n.type === "vmess") {
    p.cipher = n.security || "auto";
    p.alterId = n.alter_id || 0;
  }
  if (n.flow) p.flow = n.flow;
  if (n.packet_encoding) p["packet-encoding"] = n.packet_encoding;
  if (n.tls?.enabled) {
    if (["vless", "vmess"].includes(n.type)) p.tls = true;
    if (n.tls.server_name) p[["vless", "vmess"].includes(n.type) ? "servername" : "sni"] = n.tls.server_name;
    p["skip-cert-verify"] = !!n.tls.insecure;
    if (n.tls.alpn) p.alpn = n.tls.alpn;
    if (n.tls.utls?.enabled) p["client-fingerprint"] = n.tls.utls.fingerprint;
    if (n.tls.reality?.enabled) {
      const reality = n.tls.reality;
      p["reality-opts"] = { "public-key": reality.public_key, "short-id": reality.short_id || "" };
      if (reality.support_x25519mlkem768 !== void 0) p["reality-opts"]["support-x25519mlkem768"] = reality.support_x25519mlkem768;
    }
  }
  if (n.transport) {
    p.network = n.transport.type;
    if (n.transport.type === "ws") {
      p["ws-opts"] = { path: n.transport.path || "/", headers: n.transport.headers || {} };
      if (n.transport.max_early_data) {
        p["ws-opts"]["max-early-data"] = n.transport.max_early_data;
        p["ws-opts"]["early-data-header-name"] = n.transport.early_data_header_name;
      }
    } else if (n.transport.type === "xhttp") {
      const t = n.transport, e = t.extra || {}, x = e.xmux || {};
      assert(n.type === "vless" && Object.keys(e).every((k) => ["xPaddingBytes", "xmux"].includes(k)) && Object.keys(x).every((k) => k === "maxConnections"), "Clash \u4E0D\u652F\u6301\u6B64 XHTTP \u53C2\u6570");
      const o = p["xhttp-opts"] = { path: t.path || "/", mode: t.mode || "auto" };
      if (t.host) o.host = t.host;
      if (e.xPaddingBytes) o["x-padding-bytes"] = e.xPaddingBytes;
      if (x.maxConnections) o["reuse-settings"] = { "max-connections": x.maxConnections };
    } else p["grpc-opts"] = { "grpc-service-name": n.transport.service_name || "" };
  }
  if (n.obfs) {
    p.obfs = n.obfs.type;
    p["obfs-password"] = n.obfs.password;
  }
  if (n.up_mbps) p.up = n.up_mbps;
  if (n.down_mbps) p.down = n.down_mbps;
  if (n.congestion_control) p["congestion-controller"] = n.congestion_control;
  if (n.udp_relay_mode) p["udp-relay-mode"] = n.udp_relay_mode;
  return p;
}
function toURI(n) {
  const q = new URLSearchParams();
  if (n.server_ports) q.set("mport", n.server_ports.map((range) => range.replace(":", "-")).join(","));
  const pins = n.tls?.certificate_sha256;
  if (pins) {
    assert(n.type === "hysteria2" && pins.length === 1, "Base64 URI \u65E0\u6CD5\u4FDD\u7559\u6B64\u8BC1\u4E66 SHA-256 \u56FA\u5B9A");
    const fingerprint = Array.from(atob(pins[0]), (byte) => byte.charCodeAt(0).toString(16).padStart(2, "0")).join("");
    q.set("pinSHA256", fingerprint);
  }
  if (n.tls?.enabled) {
    q.set("security", n.tls.reality?.enabled ? "reality" : "tls");
    if (n.tls.server_name) q.set("sni", n.tls.server_name);
    if (n.tls.insecure) q.set(n.type === "hysteria2" ? "insecure" : "allowInsecure", "1");
    if (n.tls.alpn) q.set("alpn", n.tls.alpn.join(","));
    if (n.tls.utls?.enabled) q.set("fp", n.tls.utls.fingerprint);
    if (n.tls.reality?.enabled) {
      const reality = n.tls.reality;
      q.set("pbk", reality.public_key);
      q.set("sid", reality.short_id || "");
      if (reality.support_x25519mlkem768 !== void 0) q.set("support-x25519mlkem768", String(reality.support_x25519mlkem768));
    }
  } else q.set("security", "none");
  if (n.flow) q.set("flow", n.flow);
  if (n.packet_encoding) q.set("packetEncoding", n.packet_encoding);
  if (n.transport) {
    q.set("type", n.transport.type);
    if (n.transport.type === "grpc") q.set("serviceName", n.transport.service_name || "");
    else {
      let path = n.transport.path || "/";
      if (n.transport.max_early_data) path += `${path.includes("?") ? "&" : "?"}ed=${n.transport.max_early_data}`;
      q.set("path", path);
      const host = n.transport.host || n.transport.headers?.Host;
      if (host) q.set("host", host);
      if (n.transport.mode) q.set("mode", n.transport.mode);
      if (n.transport.extra) q.set("extra", JSON.stringify(n.transport.extra));
    }
  }
  const end = n.server_port ? `${addr(n)}:${n.server_port}` : addr(n), tag = encodeURIComponent(n.tag);
  if (n.type === "shadowsocks") return `ss://${encode64(`${n.method}:${n.password}`)}@${end}#${tag}`;
  if (n.type === "vmess") return `vmess://${encode64(JSON.stringify({ v: "2", ps: n.tag, add: n.server, port: String(n.server_port), id: n.uuid, aid: String(n.alter_id || 0), scy: n.security || "auto", net: n.transport?.type || "tcp", type: "none", host: q.get("host") || "", path: n.transport?.type === "grpc" ? n.transport.service_name : q.get("path") || "", tls: n.tls?.enabled ? "tls" : "", sni: n.tls?.server_name || "", alpn: n.tls?.alpn?.join(",") || "", fp: n.tls?.utls?.fingerprint || "", allowInsecure: !!n.tls?.insecure }))}`;
  if (n.obfs) {
    q.set("obfs", n.obfs.type);
    q.set("obfs-password", n.obfs.password);
  }
  if (n.up_mbps) q.set("upmbps", n.up_mbps);
  if (n.down_mbps) q.set("downmbps", n.down_mbps);
  if (n.congestion_control) q.set("congestion_control", n.congestion_control);
  if (n.udp_relay_mode) q.set("udp_relay_mode", n.udp_relay_mode);
  const credential = n.type === "tuic" ? `${encodeURIComponent(n.uuid)}:${encodeURIComponent(n.password)}` : encodeURIComponent(n.uuid || n.password);
  return `${n.type}://${credential}@${end}?${q}#${tag}`;
}
function textNode(n, target) {
  const t = n.tls, w = n.transport, host = w?.headers?.Host;
  if (target === "quanx") {
    const method = n.type === "shadowsocks" ? n.method : n.type === "vmess" ? n.security === "auto" ? "aes-128-gcm" : n.security || "aes-128-gcm" : "none";
    const a2 = [`${n.type}=${addr(n)}:${n.server_port}`, `password=${value(n.password || n.uuid)}`];
    if (n.type !== "trojan") a2.push(`method=${value(method)}`);
    if (n.type === "trojan" && !w) {
      a2.push("over-tls=true");
      if (t.server_name) a2.push("tls-host=" + value(t.server_name));
    } else if (w || t?.enabled) a2.push(`obfs=${w ? t?.enabled ? "wss" : "ws" : "over-tls"}`);
    if (w) a2.push(`obfs-uri=${value(w.path || "/")}`);
    if (t?.alpn?.length) a2.push("tls-alpn=" + t.alpn.map((x) => [x.length, ...new TextEncoder().encode(x)].map((b) => b.toString(16).padStart(2, "0")).join("")).join(""));
    if ((n.type !== "trojan" || w) && (host || t?.server_name)) a2.push(`obfs-host=${value(host || t.server_name)}`);
    if (t?.enabled) a2.push(`tls-verification=${!t.insecure}`);
    a2.push(`udp-relay=${n.network !== "tcp"}`, `tag=${n.tag}`);
    return a2.join(", ");
  }
  const a = [n.type === "shadowsocks" ? target === "surge" ? "ss" : "Shadowsocks" : n.type, value(n.server), n.server_port];
  if (target === "surge") {
    if (n.type === "shadowsocks") a.push(`encrypt-method=${value(n.method)}`, `password=${value(n.password)}`);
    else a.push(`${n.type === "vmess" ? "username" : "password"}=${value(n.uuid || n.password)}`);
    if (n.type === "hysteria2") {
      if (n.obfs) a.push("salamander-password=" + value(n.obfs.password));
      if (n.down_mbps) a.push("download-bandwidth=" + value(n.down_mbps));
    }
    if (n.type === "vmess") a.push(`tls=${!!t?.enabled}`);
    if (t?.enabled) {
      a.push(`skip-cert-verify=${!!t.insecure}`);
      if (t.server_name) a.push(`sni=${value(t.server_name)}`);
    }
    if (w) {
      a.push("ws=true", `ws-path=${value(w.path || "/")}`);
      if (host) a.push(`ws-headers=Host:${value(host)}`);
    }
    if (n.type === "shadowsocks") a.push(`udp-relay=${n.network !== "tcp"}`);
    else assert(!n.network, "Surge \u5185\u7F6E\u8F93\u51FA\u65E0\u6CD5\u4FDD\u7559\u6B64 network \u9650\u5236");
  } else {
    if (n.type === "shadowsocks" || n.type === "vmess") a.push(value(n.method || (n.security === "auto" ? "aes-128-gcm" : n.security) || "aes-128-gcm"));
    a.push(`"${value(n.password || n.uuid)}"`);
    if (["vmess", "vless"].includes(n.type)) {
      a.push(`transport=${w ? "ws" : "tcp"}`, `over-tls=${!!t?.enabled}`);
      if (w) a.push(`path=${value(w.path || "/")}`);
      if (host) a.push(`host=${value(host)}`);
    }
    if (t?.enabled) {
      a.push(`skip-cert-verify=${!!t.insecure}`);
      if (t.server_name) a.push(`sni=${value(t.server_name)}`);
    }
    if (t?.utls?.enabled) a.push("tls-profile=chrome");
    if (t?.alpn?.length) a.push('alpn="' + t.alpn.join(",") + '"');
    a.push(`udp=${n.network !== "tcp"}`);
  }
  return `${n.tag} = ${a.join(", ")}`;
}
function singboxConfig(nodes) {
  assert(nodes.length, "Sing-box \u8BA2\u9605\u6CA1\u6709\u53EF\u7528\u8282\u70B9");
  assert(nodes.every((n) => n.transport?.type !== "xhttp"), "Sing-box \u4E0D\u652F\u6301 XHTTP/XMUX\uFF0C\u8BF7\u4F7F\u7528 target=base64 \u548C Xray \u5185\u6838");
  return {
    log: { level: "warn", timestamp: true },
    dns: { servers: [{ type: "udp", tag: "bootstrap", server: "223.5.5.5" }, { type: "https", tag: "remote", server: "1.1.1.1", path: "/dns-query", detour: "PROXY" }], final: "remote", strategy: "ipv4_only" },
    inbounds: [{ type: "tun", tag: "tun-in", address: ["172.19.0.1/30"], auto_route: true, strict_route: true }],
    outbounds: [{ type: "selector", tag: "PROXY", outbounds: ["AUTO", ...nodes.map((n) => n.tag)], default: "AUTO" }, { type: "urltest", tag: "AUTO", outbounds: nodes.map((n) => n.tag), url: "https://www.gstatic.com/generate_204", interval: "5m" }, ...nodes, { type: "direct", tag: "DIRECT" }],
    route: { rules: [{ action: "sniff" }, { protocol: "dns", action: "hijack-dns" }, { ip_is_private: true, action: "route", outbound: "DIRECT" }], final: "PROXY", auto_detect_interface: true, default_domain_resolver: "bootstrap" }
  };
}
function renderTunnel(nodes, target) {
  const entries = nodes.map(({ ipv6Tunnel, ...entry }) => entry);
  const output = render(entries, target);
  if (target !== "clash") return { ...output, skippedTunnels: nodes.filter((n) => n.ipv6Tunnel).length };
  const config = parse(output.body);
  const names = new Set(nodes.map((n) => n.tag));
  for (const node of nodes) {
    if (!node.ipv6Tunnel) continue;
    let name = node.tag + " WG IPv6";
    while (names.has(name)) name += "_";
    names.add(name);
    config.proxies.push({ ...node.ipv6Tunnel, name, "dialer-proxy": node.tag });
    if (nodes.length === 1) {
      config.ipv6 = true;
      config.rules.unshift("IP-CIDR6,::/0," + name);
    } else {
      config["proxy-groups"][0].proxies.push(name);
    }
  }
  return { ...output, body: stringify3(config) };
}
function render(nodes, target) {
  if (nodes.some((n) => n.ipv6Tunnel)) return renderTunnel(nodes, target);
  if (target === "singbox") {
    const withoutXhttp = nodes.filter((n) => n.transport?.type !== "xhttp");
    const supported = withoutXhttp.filter((n) => n.tls?.reality?.support_x25519mlkem768 === void 0);
    const skippedXhttp = nodes.length - withoutXhttp.length;
    const skippedRealityHybrid = withoutXhttp.length - supported.length;
    assert(supported.length || !skippedRealityHybrid, "Sing-box \u8F93\u51FA\u6CA1\u6709\u53EF\u7528\u8282\u70B9\uFF0C\u8BF7\u4F7F\u7528 target=clash \u6216 target=base64 \u4FDD\u7559 Reality \u63E1\u624B\u9009\u9879");
    assert(supported.length || !skippedXhttp, "Sing-box \u4E0D\u652F\u6301 XHTTP/XMUX\uFF0C\u8BF7\u4F7F\u7528 target=base64 \u548C Xray \u5185\u6838");
    return { body: JSON.stringify(singboxConfig(supported), null, 2), type: "application/json", skippedXhttp, skippedRealityHybrid };
  }
  for (let i = 0; i < nodes.length; i++) {
    try {
      capability(nodes[i], target);
    } catch (e) {
      throw new Error(`\u8282\u70B9 ${i + 1}: ${e.message}`);
    }
  }
  if (target === "base64") return { body: encode64(nodes.map(toURI).join("\n")), type: "text/plain" };
  if (target === "clash") return { body: stringify3({ "mixed-port": 7890, "allow-lan": false, mode: "rule", "log-level": "warning", proxies: nodes.map(toClash), "proxy-groups": [{ name: "PROXY", type: "select", proxies: ["AUTO", ...nodes.map((n) => n.tag)] }, { name: "AUTO", type: "url-test", proxies: nodes.map((n) => n.tag), url: "https://www.gstatic.com/generate_204", interval: 300 }], rules: ["IP-CIDR,10.0.0.0/8,DIRECT,no-resolve", "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve", "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve", "MATCH,PROXY"] }), type: "text/yaml" };
  const lines = nodes.map((n) => textNode(n, target)).join("\n"), names = nodes.map((n) => n.tag).join(", ");
  if (target === "quanx") return { body: `[general]
[dns]
server=223.5.5.5
[server_local]
${lines}
[policy]
static=PROXY, ${names}
[filter_local]
final, PROXY
`, type: "text/plain" };
  assert(["surge", "loon"].includes(target), "\u672A\u77E5\u8F93\u51FA\u683C\u5F0F");
  return { body: `[General]
dns-server = 223.5.5.5
[Proxy]
${lines}
[Proxy Group]
PROXY = select, ${names}
[Rule]
FINAL,PROXY
`, type: "text/plain" };
}

// src/warp-profile.js
function warpSource(source) {
  try {
    const u = new URL(source);
    return u.protocol === "https:" && u.hostname.startsWith("warp.") && u.pathname === "/sub" && u.searchParams.has("token");
  } catch {
    return false;
  }
}
function looksLikeWarp(text) {
  return /^proxies\s*:/m.test(text) && /\btype:\s*["']?masque\b/m.test(text);
}
var allowed = new Set("name type server port ip ipv6 network uri sni private-key public-key congestion-controller ip-stack handshake-timeout mtu udp remote-dns-resolve dns peers amnezia-wg-option proto dev cipher data-ciphers auth ca cert key ping ping-restart dialer-proxy".split(" "));
function readWarp(text, prefix, index) {
  const doc = parse(text, { maxAliasCount: 0, uniqueKeys: true });
  if (!Array.isArray(doc?.proxies) || !doc.proxies.length || doc.proxies.length > 1e3) throw Error("profile");
  const carriers = [], exits = [];
  for (const p of doc.proxies) {
    if (!p?.name || typeof p.name !== "string" || !["wireguard", "masque", "openvpn"].includes(p.type)) throw Error("type");
    const node = Object.fromEntries(Object.entries(p).filter(([k]) => allowed.has(k)));
    if (p.type === "openvpn") {
      if (![p.ca, p.cert, p.key].every((t) => typeof t === "string" && t.startsWith("-----BEGIN "))) throw Error("inline certificates required");
      if (!p["dialer-proxy"]) throw Error("missing carrier");
      exits.push(node);
    } else {
      if (p["dialer-proxy"] || !p["private-key"] || !p.ip) throw Error("carrier");
      carriers.push(node);
    }
  }
  if (!carriers.length) throw Error("empty");
  for (const name of new Set(exits.map((n) => n["dialer-proxy"]))) {
    const group = doc["proxy-groups"]?.find((g) => g.name === name);
    if (!group?.proxies?.some((v) => carriers.some((p) => p.name === v))) throw Error("unknown carrier");
  }
  return { carriers, exits, label: prefix || "WARP " + index };
}
function renderWarp(nodes, profiles) {
  const compatible = nodes.filter((n) => {
    try {
      toClash(n);
      return true;
    } catch {
      return false;
    }
  });
  if (!compatible.length && !profiles.length) throw Error("\u8BA2\u9605\u6CA1\u6709\u53EF\u7528\u7684 Mihomo \u8282\u70B9");
  const c = compatible.length ? parse(render(compatible, "clash").body) : { "mixed-port": 7890, "allow-lan": false, mode: "rule", proxies: [], "proxy-groups": [{ name: "PROXY", type: "select", proxies: [] }], rules: ["MATCH,PROXY"] };
  const groups = c["proxy-groups"], menu = groups[0].proxies;
  const used = /* @__PURE__ */ new Set(["DIRECT", "REJECT", ...groups.map((g) => g.name), ...c.proxies.map((p) => p.name)]);
  function unique(s) {
    const base = s.replace(/[\x00-\x1f,]/g, "_").trim();
    let name = base, i = 1;
    while (used.has(name)) name = base + " (" + ++i + ")";
    used.add(name);
    return name;
  }
  for (const { label, carriers, exits } of profiles) {
    const front = unique(label + " \u524D\u7F6E\u9009\u62E9"), names = [];
    for (const p of carriers) {
      const name = unique(label + " " + p.name);
      c.proxies.push({ ...p, name });
      names.push(name);
    }
    const auto = unique(label + " \u81EA\u52A8\u9009\u62E9");
    groups.push(
      { name: front, type: "select", proxies: [auto, ...names] },
      { name: auto, type: "url-test", proxies: names, url: "https://www.gstatic.com/generate_204", interval: 600, lazy: true }
    );
    menu.push(front);
    if (exits.length) {
      const landing = unique(label + " \u843D\u5730\u9009\u62E9"), options = [front];
      for (const p of exits) {
        const name = unique(label + " " + p.name);
        c.proxies.push({ ...p, name, "dialer-proxy": front });
        options.push(name);
      }
      groups.push({ name: landing, type: "select", proxies: options });
      menu.push(landing);
    }
  }
  return { body: stringify3(c, { lineWidth: 0, aliasDuplicateObjects: false }), type: "text/yaml", skippedOrdinary: nodes.length - compatible.length };
}

// src/outputs.js
var aliases = { v2rayn: "base64", v2rayng: "base64", shadowrocket: "base64", hiddify: "base64", flclash: "clash", mihomo: "clash", raw: "raw", provider: "provider", outbounds: "outbounds", xray: "xray" };
function xray(n) {
  const t = n.transport, s = n.tls;
  if (n.type !== "vless" || n.network || n.packet_encoding || s?.reality || s?.insecure || n.flow || t && (!["ws", "httpupgrade"].includes(t.type) || t.max_early_data || Object.keys(t.headers || {}).some((k) => k !== "Host"))) throw Error("\u4EC5\u652F\u6301\u666E\u901A VLESS TCP\u3001WS\u3001HTTPUpgrade");
  const streamSettings = { network: t?.type || "tcp", security: s?.enabled ? "tls" : "none" };
  if (s?.enabled) streamSettings.tlsSettings = { serverName: s.server_name, fingerprint: s.utls?.fingerprint, alpn: s.alpn };
  if (t) streamSettings[t.type + "Settings"] = { path: t.path, host: t.host || t.headers?.Host };
  return { protocol: "vless", tag: n.tag, settings: { address: n.server, port: n.server_port, id: n.uuid, encryption: "none" }, streamSettings };
}
function select(nodes, target, w) {
  const reasons = {}, ok = [];
  function skip(reason, k = 1) {
    reasons[reason] = (reasons[reason] || 0) + k;
  }
  for (const n of nodes) {
    try {
      if (["base64", "raw"].includes(target)) {
        capability(n, "base64");
        toURI(n);
      } else if (["clash", "provider"].includes(target)) toClash(n);
      else if (n.tls?.certificate_sha256) throw Error("\u8BC1\u4E66\u56FA\u5B9A");
      else if (["singbox", "outbounds"].includes(target)) {
        if (n.transport?.type === "xhttp") throw Error("XHTTP");
        if (n.tls?.reality?.support_x25519mlkem768 !== void 0) throw Error("Reality \u6DF7\u5408\u63E1\u624B");
      } else if (target === "xray") xray(n);
      else render([n], target);
      ok.push(n);
    } catch (e) {
      skip(e.message.slice(0, 85));
    }
  }
  if (target !== "clash" && w.count) skip("WARP \u9700\u5B8C\u6574 Mihomo", w.count);
  return { ok, reasons, count: ok.length + (target === "clash" ? w.count + ok.filter((n) => n.ipv6Tunnel).length : 0) };
}
function outputFor(nodes, target, w) {
  const { ok, reasons, count } = select(nodes, target, w);
  if (!count && reasons.XHTTP) throw Error("Sing-box \u4E0D\u652F\u6301 XHTTP/XMUX\uFF0C\u8BF7\u4F7F\u7528 target=base64");
  if (!count) throw Error("\u8BA2\u9605\u6CA1\u6709\u517C\u5BB9\u8282\u70B9 " + Object.keys(reasons).join(" / ").slice(0, 160));
  const plain = ok.map(({ ipv6Tunnel, ...n }) => n);
  let out;
  if (target === "clash" && w.count) out = renderWarp(ok, w.profiles);
  else if (target === "provider") out = { body: stringify3({ proxies: ok.map(toClash) }), type: "text/yaml" };
  else if (target === "raw") out = { body: ok.map(toURI).join("\n"), type: "text/plain" };
  else if (target === "xray" || target === "outbounds") {
    const config = target === "xray" ? { inbounds: [{ listen: "127.0.0.1", port: 10808, protocol: "socks", settings: { udp: true } }], outbounds: ok.map(xray) } : { outbounds: plain };
    out = { body: JSON.stringify(config), type: "application/json" };
  } else out = render(ok, target);
  return { ...out, count, skippedOrdinary: nodes.length - ok.length, skippedXhttp: reasons.XHTTP, skippedRealityHybrid: reasons["Reality \u6DF7\u5408\u63E1\u624B"] };
}

// src/page.js
function editor(content, url, guest, name, nonce, esc) {
  const groups = { "Windows": ["v2rayN", "Mihomo", "Xray"], "Android \u4E0E\u8DE8\u5E73\u53F0": ["v2rayNG", "FlClash", "Hiddify", "singbox"], "iOS \u4E0E macOS": ["Shadowrocket", "Surge", "QuanX", "Loon"], "\u901A\u7528\u4E0E\u914D\u7F6E\u7247\u6BB5": ["Auto", "Base64", "Raw", "Clash", "Provider", "Outbounds"] };
  const notes = { surge: "Salamander \u9700 Mac 6.4.3+\uFF0C\u4E0D\u8F93\u51FA\u4E0A\u884C\u5E26\u5BBD\u63D0\u793A", auto: "\u6309\u5BA2\u6237\u7AEF\u8BC6\u522B", base64: "\u8282\u70B9\u5206\u4EAB\u94FE\u63A5\u7F16\u7801", clash: "\u5B8C\u6574\u914D\u7F6E \xB7 \u5305\u542B\u53EF\u7528 WARP", provider: "Clash \u8282\u70B9\u5217\u8868", outbounds: "sing-box \u51FA\u7AD9\u7247\u6BB5", xray: "VLESS \u5B50\u96C6 \xB7 \u672C\u5730 10808", raw: "\u660E\u6587\u8282\u70B9\u5217\u8868", singbox: "\u5B8C\u6574\u914D\u7F6E \xB7 TUN" };
  const cards = Object.entries(groups).map(([title, list]) => "<h3>" + title + "</h3><section>" + list.map((label) => {
    const id = label.toLowerCase(), t = aliases[id] || id;
    const link = new URL("/", url);
    link.searchParams.set("token", guest);
    link.searchParams.set("target", id);
    return '<article data-t="' + t + '"><a href="' + esc(link) + '">' + label + '</a><button>\u590D\u5236</button><button data-q="1">\u626B\u7801</button><small>' + (notes[t] || "\u517C\u5BB9\u8282\u70B9\u914D\u7F6E") + "</small></article>";
  }).join("") + "</section>").join("");
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(name)}</title>
<style>body{background:#f4f7fa;color:#162f41;font:15px/1.65 system-ui;margin:36px auto;padding:0 5%;max-width:1080px}h1{letter-spacing:-1px}h2{margin-top:38px}h3,p,small{color:#516578}textarea,article,dialog,details{background:white;border:1px solid #d7e1e9;border-radius:14px;padding:16px}textarea{width:100%;box-sizing:border-box;height:270px;white-space:pre;line-height:2}button{background:#e1f2ef;color:#00695e;border:0;border-radius:7px;padding:8px 12px;font-weight:bold;cursor:pointer}form button{padding:12px 22px;margin:10px 8px 0 0}form button:first-of-type{background:#00695e;color:white}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:12px}article{display:flex;align-items:center;gap:7px;flex-wrap:wrap}small{width:100%;overflow-wrap:anywhere}a{color:#104863;font-size:17px;font-weight:bold;margin-right:auto}pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:290px;overflow:auto}dialog{text-align:center}dialog::backdrop{background:#13293399}svg{max-width:75vw;height:auto}summary{cursor:pointer}</style>
<h1>${esc(name)}</h1><p>\u6BCF\u884C\u4E00\u4E2A\u8282\u70B9\u6216\u8BA2\u9605\u7F51\u5740\uFF0C\u53EF\u5728\u7F51\u5740\u540E\u52A0 #\u540D\u79F0\u3002\u5B8C\u6574 Clash YAML \u6216 sing-box JSON \u8BF7\u5355\u72EC\u7C98\u8D34\u3002</p>
<form method="post"><textarea name="content" spellcheck="false">${esc(content)}</textarea><button>\u4FDD\u5B58\u8BA2\u9605</button><button type="button" id="check">\u68C0\u6D4B\u4E0E\u9884\u89C8</button></form>
<pre id="msg">\u9884\u89C8\u4E0D\u4F1A\u4FDD\u5B58\u3002\u4E0B\u65B9\u94FE\u63A5\u59CB\u7EC8\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u6765\u6E90\u3002</pre><details><summary>\u8282\u70B9\u540D\u79F0\u4E0E\u534F\u8BAE</summary><pre id="names"></pre></details>
<h2>\u8BBF\u5BA2\u8BA2\u9605</h2><p>\u70B9\u51FB\u540D\u79F0\u4E0B\u8F7D\uFF0C\u590D\u5236\u6216\u626B\u7801\u5BFC\u5165\u3002\u5730\u5740\u542B\u8BBF\u95EE\u51ED\u636E\uFF0C\u8BF7\u52FF\u8F6C\u53D1\u3002WARP \u524D\u7F6E\u548C\u843D\u5730\u7EC4\u8BF7\u4F7F\u7528 Mihomo\u3001Clash \u6216 FlClash\u3002\u5404\u5BA2\u6237\u7AEF\u5B9E\u9645\u652F\u6301\u7684\u534F\u8BAE\u53EF\u80FD\u4E0D\u540C\u3002</p>
${cards}<dialog><b id="label"></b><div id="img"></div><button>\u5173\u95ED</button></dialog><script nonce="${nonce}">${dashboard_generated_default}<\/script></html>`;
}

// src/worker.js
var DEFAULT_LINK = "";
var MAX_BYTES = 2 * 1024 * 1024;
var formats = { ...aliases, singbox: "singbox", sb: "singbox", clash: "clash", meta: "clash", mihomo: "clash", surge: "surge", quanx: "quanx", loon: "loon", b64: "base64", base64: "base64" };
var escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function targetFormat(url, ua = "") {
  const target = url.searchParams.get("target")?.toLowerCase();
  if (target && target !== "auto") {
    if (!Object.hasOwn(formats, target)) throw new Error("\u672A\u77E5 target \u53C2\u6570");
    return formats[target];
  }
  if (url.searchParams.has("base64") || url.searchParams.has("b64")) return "base64";
  for (const [key, value2] of Object.entries(formats)) if (url.searchParams.has(key)) return value2;
  ua = ua.toLowerCase();
  if (/sing-box|singbox/.test(ua)) return "singbox";
  if (/clash|mihomo|meta/.test(ua)) return "clash";
  if (/surge/.test(ua)) return "surge";
  if (/quantumult/.test(ua)) return "quanx";
  if (/loon/.test(ua)) return "loon";
  return "base64";
}
async function limitedText(response2, limit = MAX_BYTES) {
  if (Number(response2.headers.get("content-length")) > limit) throw new Error("\u5185\u5BB9\u8D85\u8FC7\u5927\u5C0F\u9650\u5236");
  if (!response2.body) return "";
  const reader = response2.body.getReader(), chunks = [];
  let length = 0;
  try {
    for (; ; ) {
      const { done, value: value2 } = await reader.read();
      if (done) break;
      length += value2.byteLength;
      if (length > limit) throw new Error("\u5185\u5BB9\u8D85\u8FC7\u5927\u5C0F\u9650\u5236");
      chunks.push(value2);
    }
  } catch (error) {
    await reader.cancel().catch(() => {
    });
    throw error;
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}
async function getSource(link, origin, fetcher) {
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 12e3);
  try {
    let url = new URL(link);
    for (let hops = 0; hops < 5; hops++) {
      if (!["https:", "http:"].includes(url.protocol) || url.origin === origin || url.username || url.password) throw new Error("\u8BA2\u9605\u5730\u5740\u6216\u91CD\u5B9A\u5411\u76EE\u6807\u65E0\u6548");
      url.hash = "";
      const response2 = await fetcher(url.toString(), { headers: { "User-Agent": "v2rayN/Local-Workers-SUB", Accept: "text/plain, application/json, application/yaml" }, redirect: "manual", signal: controller.signal });
      if ([301, 302, 303, 307, 308].includes(response2.status)) {
        await response2.body?.cancel();
        const next = response2.headers.get("location");
        if (!next) throw new Error("\u8BA2\u9605\u91CD\u5B9A\u5411\u7F3A\u5C11\u5730\u5740");
        url = new URL(next, url);
        continue;
      }
      if (!response2.ok) throw new Error(`\u8BA2\u9605\u6E90 HTTP ${response2.status}`);
      return await limitedText(response2);
    }
    throw new Error("\u8BA2\u9605\u91CD\u5B9A\u5411\u6B21\u6570\u8FC7\u591A");
  } catch (e) {
    if (controller.signal.aborted) throw new Error("\u8BA2\u9605\u6E90\u8D85\u65F6\uFF0812 \u79D2\uFF09");
    if (/^(订阅|内容)/.test(e.message)) throw e;
    throw new Error("\u8BA2\u9605\u6E90\u8BF7\u6C42\u5931\u8D25");
  } finally {
    clearTimeout(timer);
  }
}
function safeParse(text, label) {
  try {
    return parseSubscription(text);
  } catch (e) {
    const message = /^(不支持|暂不支持|节点|订阅|无法识别|Base64|JSON\/YAML|Clash|Sing-box|TLS|Transport|Reality|VMess|Shadowsocks|Vision|WebSocket)/.test(e.message) ? e.message : "\u5185\u5BB9\u89E3\u6790\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8BA2\u9605\u683C\u5F0F\u548C\u8282\u70B9\u53C2\u6570";
    throw new Error(`${label}: ${message}`);
  }
}
async function collect(main, extra, origin, fetcher = fetch, emptySources = null, warp = null) {
  const log = warp?.log || [];
  function parseLines(text, label) {
    try {
      return safeParse(text, label);
    } catch (err) {
      if (!warp) throw err;
      if (!text.includes("://") && !/^\s*[\[{]/.test(text)) {
        try {
          text = decode64(text.replace(/\s/g, ""));
        } catch {
        }
      }
      if (!text.includes("://") || /^\s*[\[{]/.test(text) || /^\s*proxies\s*:/m.test(text)) throw err;
      const good = [];
      let bad = 0;
      for (const line of text.split(/\r?\n/)) {
        if (!line.trim() || line.trim().startsWith("#")) continue;
        try {
          good.push(parseURI(line.trim()));
        } catch {
          bad++;
        }
      }
      if (bad) log.push(label + " \xB7 \u65E0\u6548\u6216\u4E0D\u652F\u6301\u7684\u884C " + bad);
      if (!good.length) throw err;
      return good;
    }
  }
  function consume(text, prefix, index, known = false) {
    if (!warp || !known && !looksLikeWarp(text)) return false;
    if (warp.target !== "clash") {
      warp.skipped.push(index);
      return true;
    }
    try {
      const profile = readWarp(text, prefix, index);
      warp.profiles.push(profile);
      log.push("\u6765\u6E90 " + index + " \xB7 WARP \u524D\u7F6E " + profile.carriers.length + " / \u843D\u5730 " + profile.exits.length);
      warp.count += profile.carriers.length + profile.exits.length;
    } catch {
      log.push("\u6765\u6E90 " + index + " \xB7 WARP \u89E3\u6790\u5931\u8D25");
      warp.skipped.push(index);
      warp.errors.push(index + "-parse");
    }
    return true;
  }
  const nodes = [], links = [];
  for (const content of [main, extra]) {
    if (!content?.trim() || consume(content, "", 0)) continue;
    if (/^\s*[\[{]/.test(content) || /(^|\n)\s*proxies\s*:/.test(content)) nodes.push(...safeParse(content, "\u5185\u8054\u914D\u7F6E"));
    else {
      const entries = content.split(/\r?\n/).map((x) => x.trim()).filter((x) => x && !x.startsWith("#"));
      const raw = [];
      for (const entry of entries) /^https?:\/\//i.test(entry) ? links.push(entry) : raw.push(entry);
      if (raw.length) try {
        nodes.push(...parseLines(raw.join("\n"), "\u5185\u8054\u8282\u70B9"));
      } catch (e) {
        if (!warp || !links.length) throw e;
        log.push("\u5185\u8054\u8282\u70B9\u65E0\u6CD5\u89E3\u6790");
      }
    }
  }
  const sources = [...new Set(links)];
  if (sources.length > 16) throw new Error("\u8BA2\u9605\u6E90\u4E0D\u80FD\u8D85\u8FC7 16 \u4E2A");
  let bytes = 0;
  for (let start = 0; start < sources.length; start += 4) {
    const results = await Promise.allSettled(sources.slice(start, start + 4).map(async (source, i) => {
      const label = `\u8BA2\u9605\u6E90 ${start + i + 1}`;
      if (warp && warp.target !== "clash" && warpSource(source)) return { omit: true };
      const hash = source.indexOf("#");
      let prefix = "";
      if (hash !== -1) {
        try {
          prefix = decodeURIComponent(source.slice(hash + 1)).trim();
        } catch {
          throw new Error(`${label}: \u540D\u79F0\u524D\u7F00\u7F16\u7801\u65E0\u6548`);
        }
      }
      try {
        const endpoint = source.split("#")[0];
        if (warp && warpSource(source)) {
          const load = () => getSource(endpoint, origin, (url, opts) => fetcher(url, { ...opts, headers: { ...opts.headers, "User-Agent": "mihomo" } }));
          try {
            return { text: await load(), prefix };
          } catch (e) {
            if (!/超时|请求失败|HTTP 5\d\d/.test(e.message)) throw e;
            return { text: await load(), prefix };
          }
        }
        const cache = warp?.cache;
        let key, previous;
        if (cache) try {
          key = "fallback:" + await formProof(warp.secret, endpoint);
          previous = JSON.parse(await cache.get(key));
        } catch {
        }
        try {
          const text = await getSource(source, origin, fetcher);
          return { text, prefix, key, previous };
        } catch (e) {
          if (previous?.text && Date.now() - previous.time < 864e5 && /超时|请求失败|HTTP (429|5\d\d)/.test(e.message))
            return { text: previous.text, prefix, stale: previous.time };
          throw e;
        }
      } catch (e) {
        throw new Error(`${label}: ${e.message}`);
      }
    }));
    for (let i = 0; i < results.length; i++) {
      const result = results[i], index = start + i + 1;
      const known = warp && warpSource(sources[index - 1]);
      if (result.status === "rejected") {
        log.push("\u6765\u6E90 " + index + " \xB7 " + result.reason.message);
        if (warp && !known && !/地址|重定向/.test(result.reason.message)) {
          warp.failed.push(index);
          continue;
        }
        if (known) {
          warp.skipped.push(index);
          warp.errors.push(index + "-request");
          continue;
        }
        throw result.reason;
      }
      if (result.value.omit) {
        warp.skipped.push(index);
        continue;
      }
      const { text, prefix } = result.value;
      bytes += new TextEncoder().encode(text).length;
      if (bytes > 8 * MAX_BYTES) throw new Error("\u8BA2\u9605\u603B\u5927\u5C0F\u8D85\u8FC7 16 MiB");
      if (consume(text, prefix, index, known)) continue;
      let parsed;
      try {
        parsed = parseLines(text, `\u8BA2\u9605\u6E90 ${start + i + 1}`);
      } catch (e) {
        if (!warp) throw e;
        log.push("\u6765\u6E90 " + index + " \xB7 \u7A7A\u8BA2\u9605\u6216\u683C\u5F0F\u4E0D\u652F\u6301");
        warp.failed.push(index);
        if (!emptySources || !e.message.endsWith(": \u8BA2\u9605\u6CA1\u6709\u53EF\u7528\u8282\u70B9")) continue;
        emptySources.push(start + i + 1);
        continue;
      }
      const { key, previous, stale } = result.value;
      if (stale) warp.stale.push(index);
      log.push("\u6765\u6E90 " + index + " \xB7 " + new URL(sources[index - 1]).hostname + " \xB7 " + (/^\s*[\[{]/.test(text) ? "JSON" : /^\s*proxies\s*:/m.test(text) ? "YAML" : text.includes("://") ? "URI" : "Base64") + " \xB7 " + parsed.length + (stale ? " \xB7 \u56DE\u9000 " + new Date(stale).toISOString() : " \xB7 \u5B9E\u65F6"));
      if (key && warp.ctx && (!previous?.time || Date.now() - previous.time > 216e5))
        warp.ctx.waitUntil(warp.cache.put(key, JSON.stringify({ time: Date.now(), text }), { expirationTtl: 86400 }).catch(() => {
        }));
      for (const node of parsed) {
        if (prefix) node.tag = `${prefix}-${node.tag}`;
        nodes.push(node);
      }
    }
    if (nodes.length > 5e3) throw new Error("\u8282\u70B9\u6570\u91CF\u4E0D\u80FD\u8D85\u8FC7 5000");
  }
  if ((warp?.count || 0) + nodes.length > 5e3) throw new Error("\u8282\u70B9\u6570\u91CF\u4E0D\u80FD\u8D85\u8FC7 5000");
  if (warp?.preview && !nodes.length && !warp.count) {
    warp.before = 0;
    return [];
  }
  if (!nodes.length && !warp?.count && warp?.skipped.length) throw new Error("\u8BA2\u9605\u6CA1\u6709\u517C\u5BB9\u8282\u70B9\uFF0C\u8BF7\u68C0\u67E5 WARP \u6765\u6E90\u5E76\u4F7F\u7528 Mihomo/Clash \u683C\u5F0F");
  if (!nodes.length && !warp?.count) throw new Error("\u672A\u914D\u7F6E\u8282\u70B9\uFF0C\u8BF7\u586B\u5199 LINK \u6216\u5728 KV \u7F16\u8F91\u9875\u4FDD\u5B58\u8BA2\u9605");
  if (nodes.length > 5e3) throw new Error("\u8282\u70B9\u6570\u91CF\u4E0D\u80FD\u8D85\u8FC7 5000");
  if (warp) warp.before = nodes.length;
  return uniqueNodes(nodes);
}
async function readMain(env) {
  if (!env.KV) return env.LINK ?? DEFAULT_LINK;
  const current = await env.KV.get("LINK.txt");
  return current ?? await env.KV.get("/LINK.txt") ?? env.LINK ?? DEFAULT_LINK;
}
async function formProof(token, origin) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(token), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`kv-save:${origin}`))), (b) => b.toString(16).padStart(2, "0")).join("");
}
function response(body, status = 200, headers = {}) {
  return new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers } });
}
async function notify(env, request, event) {
  if (!env.TGTOKEN || !env.TGID) return;
  try {
    await fetch(`https://api.telegram.org/bot${env.TGTOKEN}/sendMessage`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: env.TGID, text: `${env.SUBNAME || "\u591A\u5BA2\u6237\u7AEF\u4EE3\u7406\u8282\u70B9\u8BA2\u9605\u6C47\u805A\u4E2D\u5FC3"} ${event}
IP: ${request.headers.get("CF-Connecting-IP") || "unknown"}` }), signal: AbortSignal.timeout(5e3) });
  } catch {
  }
}
var worker_default = {
  async fetch(request, env = {}, ctx) {
    const url = new URL(request.url), token = String(env.TOKEN || ""), name = env.SUBNAME || "\u591A\u5BA2\u6237\u7AEF\u4EE3\u7406\u8282\u70B9\u8BA2\u9605\u6C47\u805A\u4E2D\u5FC3";
    const guest = env.GUESTTOKEN;
    try {
      if (!token || !guest || token === guest) return response("\u8BF7\u8BBE\u7F6E\u4E0D\u540C\u7684 TOKEN \u548C GUESTTOKEN", 503);
      const supplied = url.searchParams.get("token");
      const admin = supplied === token || decodeURIComponent(url.pathname) === `/${token}`;
      if (url.searchParams.get("target") === "warp") return response("Not found", 404);
      const authorized = admin || supplied === guest;
      const schedule = (event) => {
        const job = notify(env, request, event);
        if (ctx?.waitUntil) ctx.waitUntil(job);
      };
      if (!authorized) {
        if (String(env.TG) === "1") schedule("\u5F02\u5E38\u8BBF\u95EE");
        if (env.URL302) return Response.redirect(env.URL302, 302);
        if (env.URL) {
          const destination = new URL(env.URL);
          if (!["https:", "http:"].includes(destination.protocol)) return response("URL \u914D\u7F6E\u65E0\u6548", 500);
          const upstream = await fetch(destination, { signal: AbortSignal.timeout(1e4) });
          return response(await limitedText(upstream), upstream.status, { "content-type": upstream.headers.get("content-type") || "text/html" });
        }
        return response("<!doctype html><title>Welcome to nginx!</title><h1>Welcome to nginx!</h1>", 200, { "content-type": "text/html; charset=utf-8" });
      }
      if (!["GET", "POST"].includes(request.method)) return response("Method not allowed", 405, { Allow: "GET, POST" });
      let preview = null;
      if (request.method === "POST") {
        if (!admin) return response("\u8BBF\u5BA2\u8BA2\u9605\u4E0D\u80FD\u7F16\u8F91", 403);
        if (!env.KV) return response("\u672A\u7ED1\u5B9A KV \u7A7A\u95F4", 400);
        let content = await limitedText(request);
        const form = request.headers.get("content-type")?.includes("application/x-www-form-urlencoded");
        const origin = request.headers.get("origin");
        if (form) {
          const fields = new URLSearchParams(content);
          if (fields.get("csrf") !== await formProof(token, url.origin)) return response("\u4FDD\u5B58\u9A8C\u8BC1\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u7F16\u8F91\u9875\u540E\u518D\u4FDD\u5B58\uFF08\u5148\u590D\u5236\u4FDD\u7559\u586B\u5199\u7684\u5185\u5BB9\uFF09", 403);
          content = fields.get("content") || "";
          if (fields.get("action") === "preview") preview = content;
        } else if (origin && origin !== url.origin) return response("\u7981\u6B62\u8DE8\u7AD9\u4FDD\u5B58", 403);
        if (preview === null) {
          await env.KV.put("LINK.txt", content);
          schedule("\u4FDD\u5B58\u8BA2\u9605");
          if (form) return response("\u4FDD\u5B58\u6210\u529F", 303, { Location: `${url.origin}/${encodeURIComponent(token)}` });
          return response("\u4FDD\u5B58\u6210\u529F");
        }
      }
      const main = preview ?? await readMain(env);
      if (preview === null && env.KV && admin && /mozilla/i.test(request.headers.get("user-agent") || "") && !url.search) {
        const nonce = crypto.randomUUID();
        const html = editor(main, url, guest, name, nonce, escapeHTML).replace('<form method="post">', `<form method="post"><input type="hidden" name="csrf" value="${await formProof(token, url.origin)}">`);
        return response(html, 200, { "content-type": "text/html; charset=utf-8", "content-security-policy": "default-src 'none'; script-src 'nonce-" + nonce + "'; connect-src 'self'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'", "referrer-policy": "same-origin" });
      }
      const target = preview !== null ? "clash" : targetFormat(url, request.headers.get("user-agent") || "");
      const sourceMain = main.split(/\r?\n/).filter((line) => {
        if (!/^https?:\/\//i.test(line.trim())) return true;
        try {
          const ref = new URL(line.trim());
          return !(ref.origin === url.origin && ref.pathname === "/" && ref.searchParams.get("target") === "warp");
        } catch {
          return true;
        }
      }).join("\n");
      const emptySources = target === "base64" || ["clash", "singbox"].includes(target) && (looksLikeWarp(sourceMain) || sourceMain.split(/\r?\n/).some(warpSource)) ? [] : null;
      const warp = { target, preview: preview !== null, failed: [], log: [], stale: [], cache: env.KV, secret: token, ctx: preview === null ? ctx : null, profiles: [], skipped: [], errors: [], count: 0 };
      const nodes = await collect(sourceMain, [env.LINKSUB, env.WARP].filter(Boolean).join("\n"), url.origin, fetch, emptySources, warp);
      if (preview !== null) {
        const stats = {};
        for (const id of new Set(Object.values(formats))) {
          const { count, reasons } = select(nodes, id, warp);
          stats[id] = { count, reasons };
        }
        const names = nodes.map((n) => n.type + " \xB7 " + n.tag);
        for (const p of warp.profiles) for (const n of [...p.carriers, ...p.exits]) names.push(n.type + " \xB7 " + n.name);
        return response(JSON.stringify({ stats, names, time: Date.now(), total: nodes.length, duplicates: warp.before - nodes.length, warp: warp.count, sources: warp.log }), 200, { "content-type": "application/json" });
      }
      const output = outputFor(nodes, target, warp);
      schedule("\u83B7\u53D6\u8BA2\u9605 " + target + " " + output.count);
      return response(output.body, 200, {
        "content-type": `${output.type}; charset=utf-8`,
        "profile-update-interval": String(Math.max(1, Number(env.SUBUPTIME) || 6)),
        "content-disposition": `attachment; filename*=UTF-8''${encodeURIComponent(name)}.${output.type === "application/json" ? "json" : output.type === "text/yaml" ? "yaml" : "txt"}`,
        "x-subscription-count": String(output.count),
        ...warp.failed.length ? { "x-subscription-failed": warp.failed.join(",") } : {},
        ...warp.stale.length ? { "x-subscription-fallback": warp.stale.join(",") } : {},
        ...warp.errors.length ? { "x-subscription-warp-errors": warp.errors.join(",") } : {},
        ...warp.count ? { "x-subscription-warp-nodes": String(warp.count) } : {},
        ...warp.skipped.length ? { "x-subscription-skipped-warp": warp.skipped.join(",") } : {},
        ...output.skippedOrdinary ? { "x-subscription-skipped-ordinary": String(output.skippedOrdinary) } : {},
        ...emptySources?.length ? { "x-subscription-empty-sources": emptySources.join(",") } : {},
        ...output.skippedTunnels ? { "x-subscription-skipped-wireguard": String(output.skippedTunnels) } : {},
        ...output.skippedRealityHybrid ? { "x-subscription-skipped-reality-hybrid": String(output.skippedRealityHybrid) } : {},
        ...output.skippedXhttp ? { "x-subscription-skipped-xhttp": String(output.skippedXhttp) } : {}
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : "\u8BA2\u9605\u5904\u7406\u5931\u8D25";
      const safe = /^(节点|订阅|内联|未配置|未知|内容|不支持|暂不支持|Clash|Sing-box|Surge|Loon|Quantumult|Base64|URI|此文本|singbox|clash|surge|loon|quanx|base64)/.test(message) ? message : "\u8BA2\u9605\u5904\u7406\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6E90\u683C\u5F0F\u548C Worker \u73AF\u5883\u914D\u7F6E";
      return response(JSON.stringify({ error: safe }), 422, { "content-type": "application/json; charset=utf-8" });
    }
  }
};
export {
  collect,
  worker_default as default,
  limitedText,
  targetFormat
};
