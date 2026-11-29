// Draw on a tiny grid. The composition enlarges it with nearest-neighbor sampling.
(() => {
  const palette = ['#18132a','#553151','#a34251','#ef7757','#ffc591','#fff0cb','#b6dfdd','#71aaae','#356987','#25405d','#2e244a','#9970ba','#f7d06b','#ffffff','#514a73','#88e9c8'];
  function painter(canvas) {
    const g=canvas.getContext('2d'); g.imageSmoothingEnabled=false;
    const r=(x,y,w,h,color)=>{g.fillStyle=typeof color==='number'?palette[color]:color;g.fillRect(Math.round(x),Math.round(y),w,h);};
    const poly=(pts,color)=>{
      const ys=pts.map(p=>p[1]);
      for(let y=Math.min(...ys);y<Math.max(...ys);y++){
        const xs=[];
        for(let i=0;i<pts.length;i++){
          const [x1,y1]=pts[i], [x2,y2]=pts[(i+1)%pts.length];
          if((y1<=y&&y2>y)||(y2<=y&&y1>y))xs.push(x1+(y-y1)*(x2-x1)/(y2-y1));
        }
        xs.sort((a,b)=>a-b);
        for(let i=0;i+1<xs.length;i+=2)r(Math.ceil(xs[i]),y,Math.max(1,Math.ceil(xs[i+1])-Math.ceil(xs[i])),1,color);
      }
    };
    return {r,poly};
  }
  let seed;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const choice=values=>values[Math.floor(random()*values.length)];
  function sky(r,city){
    const bands=city?['#15152f','#1e1a40','#29204b','#3e2858','#592f5a','#713b5c','#864960']:['#17243f','#203359','#2d4670','#43557b','#655a85','#9a6c83','#bd8588'];
    for(let y=0;y<195;y++)r(0,y,480,1,bands[Math.min(6,Math.floor(y/28))]);
    for(let i=0;i<98;i++){const x=random()*480,y=random()*118;r(x,y,i%17===0?2:1,1,choice(['#776897','#a8a5bd','#c8bdcb','#e7caaf']));}
    for(const [x,y,w] of [[36,31,43],[167,69,68],[321,31,48],[404,78,66]]){
      r(x,y,w,5,'#514265');r(x+7,y-4,w-15,4,'#514265');r(x-6,y+5,w+24,3,'#3a3055');
    }
    const mx=city?383:75,my=city?39:52;
    for(let y=-19;y<=19;y++){const hw=Math.round(Math.sqrt(361-y*y));r(mx-hw,my+y,hw*2+1,1,'#efd5aa');}
    r(mx-8,my-7,5,3,'#c4a492');r(mx+4,my+6,7,4,'#c4a492');r(mx+8,my-9,4,3,'#d0ac91');
    if(city){
      for(let x=-9;x<480;x+=18){const h=14+random()*47;r(x,178-h,18,h+15,'#24203d');const roof=6+random()*18;for(let j=0;j<roof;j++)r(x+j/2,178-h-j,18-j,1,'#24203d');if(x>8&&x<460)r(x+7,181-h,2,5,choice(['#ebb776','#aa7082','#514263']));}
      r(215,115,23,73,'#24203d');r(218,106,17,11,'#24203d');r(225,88,3,19,'#24203d');r(222,126,3,8,'#f0a869');r(230,145,3,8,'#f0a869');
    }
  }
  function brick(r,tone,light,dark,minY=35,maxY=189){
    r(0,0,480,208,tone);
    for(let y=minY;y<maxY;y+=9){
      r(0,y,480,1,dark);
      for(let x=-(y%2)*11;x<480;x+=22){r(x,y+1,1,8,dark);r(x+2,y+1,18,1,light);if(random()>.57)r(x+5,y+5,7,1,dark);}
    }
  }
  function floor(r,wall,palette,top=191){
    r(0,top,480,79,wall);
    for(let y=top+1;y<268;y+=9){
      const shift=y%2?17:0;r(0,y,480,1,palette[0]);
      for(let x=-shift;x<480;x+=31){r(x,y,1,9,palette[0]);r(x+2,y+2,27,1,palette[1]);r(x+5+random()*14,y+5,7,1,palette[0]);}
    }
  }
  function torch(r,x,y){
    r(x,y+12,5,9,'#372234');r(x-2,y+12,9,3,'#a66a42');
    r(x-6,y-1,17,17,'#6e3d51');r(x-3,y+2,11,12,'#ab6649');
    r(x,y+4,6,9,'#f1ae50');r(x+1,y+6,4,6,'#ffe39a');r(x+3,y+1,2,5,'#ef8551');
  }
  function cabinet(r,x,y,w,h){
    r(x-2,y-2,w+4,h+4,'#20192d');r(x,y,w,h,'#744758');r(x,y,w,4,'#bb815d');
    for(let i=0;i<3;i++){r(x+4,y+7+i*18,w-8,15,'#432b46');r(x+5,y+8+i*18,w-10,1,'#936472');r(x+w/2-3,y+13+i*18,6,2,'#c6a962');}
  }
  function crystal(r,p,x,y,s,c){
    p([[x,y-s],[x+Math.floor(s*.38),y-1],[x+Math.floor(s*.18),y+3],[x-Math.floor(s*.46),y+3]],c);
    p([[x,y-s],[x+2,y+1],[x-Math.floor(s*.46),y+3]],'#704cad');r(x,y-s+2,1,Math.max(2,Math.floor(s*.39)),'#f9a5dc');
  }
  function map(canvas,key){
    seed=123870+key.charCodeAt(0)*17;
    const {r,poly:p}=painter(canvas);
    if(key==='intro'||key==='clear'){
      sky(r,key==='intro');
      if(key==='clear'){
        p([[0,175],[37,135],[65,166],[115,141],[181,176],[240,142],[302,168],[354,131],[422,163],[480,143],[480,223],[0,223]],'#535476');
        p([[0,183],[68,165],[132,187],[187,159],[244,185],[328,157],[382,178],[480,168],[480,223],[0,223]],'#344c63');
      }
      floor(r,key==='intro'?'#39283f':'#294a53',key==='intro'?['#241e39','#58364b']:['#213746','#426269']);
      for(let i=0;i<140;i++){const x=random()*480,y=192+random()*76;r(x,y,1+Math.floor(random()*4),1,choice(['#445167','#66516b','#b28263']));}
      if(key==='clear'){for(let i=0;i<17;i++){let x=12+i*29;const y=184+random()*7;r(x,y,5,11,'#365a4e');r(x+1,y+2,1,5,'#83aa73');}}
    } else if(key==='missing'||key==='send'){
      brick(r,'#392c51','#49385f','#2d233f');
      for(const x of [91,379])torch(r,x,55);
      for(const [x,y] of [[16,46],[416,45]])cabinet(r,x,y,50,74);
      for(const y of [36,119]){r(8,y+8,464,3,'#1e1a2d');r(8,y+6,464,2,'#674257');}
      for(let x=114;x<366;x+=12){const h=Math.round(5+random()*11);r(x,42-h,8,h,choice(['#a16e73','#6c8f82','#8a72a1','#a78961','#486e83']));r(x+1,43-h,5,1,'#cc9b8b');}
      floor(r,'#503849',['#362936','#694754'],183);
      r(170,137,142,45,'#382538');r(172,139,137,40,'#68454d');r(165,134,152,7,'#a67059');r(165,141,152,3,'#392539');
      for(let x=174;x<300;x+=33){r(x,147,28,27,'#57394b');r(x,148,26,1,'#895a62');r(x+13,151,4,2,'#ad875e');}
      r(230,127,20,7,'#d2ac7c');r(232,124,16,3,'#e6c9a0');
    } else if(key==='window'){
      r(0,0,480,270,'#1c1636');
      for(let i=0;i<48;i++){
        const x=random()*480,y=random()*170,s=8+random()*37;
        p([[x,y],[x+s,y-8],[x+s+4,y+17],[x+2,y+27]],choice(['#2b2046','#2e2151','#30224f','#372552']));
      }
      for(let i=0;i<21;i++){const x=i*25+random()*8,h=10+random()*41;p([[x-10,0],[x+20,0],[x+9,h]],'#21183f');}
      r(0,181,480,89,'#302044');r(0,181,480,2,'#4d3162');
      for(let i=0;i<285;i++){const x=random()*480,y=182+random()*85;r(x,y,1+Math.floor(random()*5),1,choice(['#432956','#553167','#64436c','#281b45']));}
      for(const [x,y,s] of [[25,123,21],[46,160,27],[116,96,14],[365,114,15],[442,153,24],[408,173,22],[88,175,20],[323,151,15]])crystal(r,p,x,y,s,'#a45cb8');
    } else {
      brick(r,'#403955','#53476b','#322941');
      for(const x of [70,381]){
        for(let y=39;y<153;y++){
          const half=y<68?Math.round(Math.sqrt(Math.max(0,31**2-(68-y)**2))):31;
          r(x-half,y,half*2,1,'#1e2338');
          for(let dx=-half+4;dx<half-3;dx+=8)r(x+dx,y,6,1,choice(['#8c739b','#426f8e','#77679a','#658775','#aa796c']));
        }
        r(x-30,109,60,3,'#2e283f');r(x-2,49,4,105,'#241f36');
      }
      torch(r,123,58);torch(r,350,58);
      floor(r,'#4b455a',['#373246','#676377'],174);
      p([[212,175],[270,175],[350,270],[130,270]],'#592b4d');r(213,175,56,3,'#925768');
      for(const x of [32,413]){r(x,167,36,9,'#251f35');r(x,167,36,3,'#9d6b59');}
    }
  }

  function sprite(canvas,key){
    const {r,poly:p}=painter(canvas);
    if(key==='player'||key==='player-face'){
      if(key==='player-face')r(0,0,34,30,'#31204e');
      p([[8,6],[14,1],[23,2],[29,8],[31,19],[27,25],[7,25],[3,17],[5,8]],0);
      p([[7,8],[13,4],[23,5],[27,9],[29,18],[25,23],[8,22],[5,16]],2);
      r(9,7,11,2,3);r(7,9,3,5,3);r(21,7,4,2,3);
      p([[10,12],[17,9],[24,11],[27,16],[24,23],[11,23],[8,17]],4);
      r(10,13,4,2,1);r(20,12,4,2,1);r(12,16,2,3,0);r(22,16,2,3,0);r(9,19,3,1,3);r(23,19,3,1,3);r(16,21,4,1,1);
      if(key==='player-face')return;
      p([[9,24],[24,24],[29,32],[27,41],[10,42],[6,39],[5,29]],0);
      r(10,26,15,13,9);r(9,29,4,9,8);r(22,28,5,10,7);r(8,36,19,4,1);
      p([[9,23],[26,23],[27,29],[21,31],[19,27],[11,29],[4,29],[6,25]],3);r(10,24,12,2,4);
      r(4,31,4,6,8);r(5,36,4,3,4);r(27,31,4,6,8);r(26,36,4,3,4);
      r(11,41,6,7,9);r(22,41,6,7,9);r(9,47,9,3,0);r(21,47,10,3,0);r(10,47,7,1,3);r(22,47,7,1,3);
      r(16,34,5,4,12);
    }else if(key==='bot'||key==='bot-face'){
      r(16,3,3,6,12);r(14,1,7,3,0);r(16,1,3,3,12);
      p([[6,7],[26,7],[30,10],[30,23],[26,27],[6,27],[2,23],[2,11]],0);
      p([[7,9],[25,9],[28,12],[28,22],[25,25],[7,25],[4,22],[4,12]],7);
      r(8,11,17,2,6);r(7,14,19,8,9);r(10,16,3,4,15);r(20,16,3,4,15);r(15,21,4,1,6);r(0,14,4,7,8);r(29,14,4,7,8);
      if(key==='bot-face')return;
      p([[8,27],[25,27],[29,31],[28,43],[6,43],[4,33]],0);
      r(8,29,18,12,8);r(10,30,14,9,7);r(12,32,11,6,9);r(14,33,7,3,12);
      r(2,31,4,8,7);r(0,37,5,5,8);r(28,31,4,8,7);r(29,37,5,5,8);
      r(8,42,5,6,9);r(21,42,5,6,9);r(6,47,8,3,0);r(20,47,9,3,0);r(7,47,6,1,6);r(21,47,7,1,6);
    }else if(key==='shade'){
      p([[2,38],[3,25],[9,13],[13,13],[13,7],[22,4],[29,8],[36,7],[36,14],[40,13],[48,23],[52,39],[47,43],[7,43]],0);
      p([[5,37],[8,26],[15,21],[17,14],[23,9],[29,14],[35,13],[37,22],[43,25],[48,36],[43,40],[8,40]],11);
      p([[8,38],[12,34],[18,33],[20,29],[31,29],[34,34],[45,36],[45,40],[9,40]],14);
      r(13,25,8,3,12);r(34,25,8,3,12);r(17,26,2,4,0);r(36,26,2,4,0);r(24,33,6,2,0);r(20,17,6,2,6);
    }
  }
  document.querySelectorAll('canvas[data-map]').forEach(canvas=>map(canvas,canvas.dataset.map));
  document.querySelectorAll('canvas[data-sprite]').forEach(canvas=>sprite(canvas,canvas.dataset.sprite));
})();
