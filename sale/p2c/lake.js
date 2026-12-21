// The landscape is painted once per theme. Only the water and sprites move.
(() => {
  const view = document.querySelector('#lake');
  const W = view.width, H = view.height, water = 130;
  const layer = () => {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    return canvas.getContext('2d');
  };
  const backdrop = layer(), bank = layer(), boat = layer(), screen = view.getContext('2d');
  const { round, floor, abs, sin, cos, sqrt, min, max } = Math;
  let c, night, seed;
  const random = n => (seed = seed * 16807 % 2147483647) / 2147483647 * n;
  const pick = colors => colors[floor(random(colors.length))];
  const tone = (day, dark) => night ? dark : day;
  const ink = '#101d25', white = '#fff', mint = '#5defbc', pink = '#ff9c98';

  function rect(x,y,w,h,color) {
    c.fillStyle = color;
    c.fillRect(round(x), round(y), round(w), round(h));
  }
  function line(x,y,xx,yy,color,size=1) {
    const n = max(1,abs(xx-x),abs(yy-y));
    for (let i=0; i<=n; i++) rect(x+(xx-x)*i/n,y+(yy-y)*i/n,size,size,color);
  }
  function oval(x,y,w,h,color) {
    for(let i=-h; i<=h; i++) {
      const r = round(w * sqrt(1 - i*i/((h+.35)**2)));
      rect(x-r,y+i,r*2+1,1,color);
    }
  }
  function gradient(y,h,...colors) {
    const g = c.createLinearGradient(0,y,0,y+h);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
    rect(0,y,W,h,g);
  }

  function cloud(x,y,r) {
    const shade = tone('#cff1ed','#385571'), lit = tone('#fff','#63849a');
    for(let i=0; i<10; i++) {
      const dx = random(2)-1;
      const k = round((1-abs(dx)*.8)*r*(.15+random(.32)));
      oval(x+dx*r,y,k+2,k,shade);
      oval(x+dx*r-1,y-2,k+1,k,lit);
    }
    rect(x-r-4,y-2,r*2+10,3,lit);
  }

  function ridge(points,base,shade,snow) {
    let drift=0;
    for(let i=1;i<points.length;i++){
      const [x0,y0]=points[i-1], [x1,y1]=points[i];
      for(let x=x0; x<x1; x++) {
        drift = .82*drift + random(2)-1;
        const y=round(y0+(y1-y0)*(x-x0)/(x1-x0)+drift);
        const light = y1>y0;
        rect(x,y,1,water-y+1,base);
        if (light) {
          const len = round((1-(x-x0)/(x1-x0))*(y1-y0)) + random(3);
          line(x,y,x-len*.5,y+len,shade,2);
        }
        if(snow && y<84+sin(x*.5)*3+sin(x*.9)*2) {
          const length = max(1,round((85-y+sin(x*.37)*4)*.68));
          line(x,y,x-length*.7,y+length,light?snow:white,2);
        }
      }
    }
  }

  function pine(x,y,h,color,light) {
    rect(x,y-h,1,h,color);
    for(let j=2;j<h*.92;j++) {
      const r = floor((j/h*.15*h+1)*(.5+random(.4)+.24*sin(j*27/h)));
      rect(x-r,y-h+j,r*2+1,1,color);
      if(light && random(1)>.34) rect(x-r,y-h+j,1+random(r*.8),1,light);
    }
  }

  function forest(x1,x2,base,height,color,light) {
    for (let x=x1; x<x2;x++) {
      const f = (x-x1)/(x2-x1);
      const h = max(0,round(height(f)+sin(x*.21)*1.5+random(1.7)));
      rect(x, base-h, 1,h+1,color);
      if(h>1 && random(1)>.4) pine(x,base-h+3,round(3+min(h*1.6,15)*random(1)),color,light);
    }
    rect(x1,base+1,x2-x1,1,light||color);
  }

  function shore(x,y,d) {
    c.save();
    c.translate(x,y);
    c.scale(d,1);
    const colors = tone(['#125555','#19776a','#309e7c','#6cc789','#b5dd79'],['#081a2b','#0e3041','#12505d','#247376','#509e90']);
    const [deep,mid,green,lit,leaf]=colors;
    for(let i=0;i<80;i++) rect(i,12+i*.41,1,55,deep);
    for(let i=0; i<72; i++) {
      const x=random(65), y=round(11+x*.38+random(7));
      const r = round(3+random(9));
      oval(x,y,r,r,deep);
      oval(x-2,y-2,r,r-2,mid);
      rect(x-r,y-r,r,2,green);
    }
    function grass(x,y,h) {
      for(let i=0;i<9;i++){
        const dx = random(h*1.35)-h*.6;
        const dy = -h+random(h*.7);
        line(x,y,x+dx,y+dy,pick([deep,mid,green]),2);
        line(x+dx*.6,y+dy*.6,x+dx,y+dy,pick([green,lit,leaf]));
      }
    }
    for(let i=0;i<26;i++){
      const x=random(51);
      grass(x,7+x*.44,6+random(16));
    }
    for(let i=0;i<8;i++){
      const x=round(random(38)), y=round(4+x*.4), dx=round(random(11)-5), dy=round(16+random(16));
      line(x,y,x+dx,y-dy,mid);
      rect(x+dx-1,y-dy-4,2,7,tone('#91554a','#653c51'));
      rect(x+dx-1,y-dy-4,1,5,tone('#f5984d','#e88d77'));
    }
    for(let i=0;i<52;i++){
      const x=random(60), y=round(8+x*.42+random(10));
      oval(x,y,4,3,deep);
      oval(x,y-2,3,2,pick([mid,green]));
      rect(x,y-4,3,1,lit);
      if(random(1)>.66) rect(x+2,y-5,2,2,pick([pink,white,'#ffde82']));
    }
    c.restore();
  }

  function landscape() {
    seed=971;
    c=backdrop;
    gradient(0,water,...tone(['#f8fffe','#c9f5f4','#fff8dc'],['#0b1821','#173451','#795875']));
    const sun = tone('#ffda83','#fff0bb');
    const glow = c.createRadialGradient(350,73,11,350,73,56);
    glow.addColorStop(0,tone('#fff4bb','#edc6a73d'));
    glow.addColorStop(1,'#ffeeaa00');
    rect(283,12,135,118,glow);
    oval(350,73,15,15,sun);
    if(night) oval(344,68,14,14,'#263a59');
    [[218,75,14],[262,43,11],[390,54,23],[336,88,16],[205,57,9],[45,101,17],[437,79,24],[253,97,18]].forEach(([x,y,r])=>{
      c.save();
      c.beginPath(); c.rect(0,0,W,y+1); c.clip();
      cloud(x,y,r);
      c.restore();
      rect(x-r+4,y+2,r,1,tone(white,'#6b859c'));
    });
    if(night) for(let i=0;i<140;i++) rect(random(W),random(96),1,1,pick(['#578cb0','#9cb8d1','#f5e1bc']));
    ridge([[0,94],[113,118],[193,109],[241,77],[257,89],[270,83],[301,106],[318,92],[342,106],[380,83],[440,96]],
      tone('#c1e9e9','#384964'),tone('#a8dcdf','#343c56'),tone('#def9f8','#ccdfe5'));
    ridge([[143,126],[198,96],[209,101],[232,88],[250,99],[266,95],[320,124],[353,101],[364,104],[402,69],[419,83],[437,74],[442,77]],
      tone('#a1dbdc','#2c4962'),tone('#84cad2','#223953'),tone('#d1f6fb','#94baca'));
    ridge([[0,100],[102,129],[190,120],[230,102],[237,106],[244,101],[280,118],[298,111],[318,124],[374,108],[382,94],[390,99],[440,82]],
      tone('#87ceca','#24405b'),tone('#65b7bb','#18364b'));
    forest(0,W,129,f=>5+sin(f*27)*3,tone('#66b9ad','#19344b'));
    forest(0,276,131,f=>15*(1-f)+3*sin(f*16),tone('#4ba496','#142d40'));
    forest(350,W,131,f=>16*f+3*sin(f*7),tone('#38988e','#102e40'),tone('#53ad96','#193e4e'));
    forest(375,W,133,f=>18*f,tone('#217a76','#0e2336'),tone('#3a9a82','#13394b'));
    pine(435,132,67,tone('#155859','#0b1d30'),tone('#237976','#123346'));
    pine(425,133,48,tone('#166365','#08182a'),tone('#268478','#0e2939'));
    pine(414,133,32,tone('#18716a','#0d2636'),tone('#288976','#103343'));
    forest(0,70,133,f=>23*(1-f),tone('#247e75','#102b3c'));
    for (const [x,h] of [[4,53],[13,38],[22,31],[34,21]]) pine(x,133,h,tone('#206462','#08182a'),tone('#288577','#103444'));
    rect(0,132,W,2,tone("#78c9ba","#205773"));
    gradient(water+4,H-water-4,...tone(['#a0e8db','#50c5c2','#c9f9e8'],['#34687a','#164458','#172f3f']));
    c.globalAlpha=.22;
    for(let i=0;i<31;i++) c.drawImage(c.canvas,0,133-i,W,1,round(sin(i)*3),134+i,W,1);
    for(let i=0;i<520;i++){
      c.globalAlpha=random(.58);
      rect(random(W),134+random(63),random(12)+1,1,pick(tone([white,'#ceffff','#03a9b0','#258e9d'],['#afddd8','#0c2036','#18416c'])));
    }
    for(let i=0;i<72;i++){
      c.globalAlpha=random(.72);
      rect(339+random(23),134+random(36),random(10)+1,1,tone('#fffac6','#fac88e'));
    }
    c.globalAlpha=1;
    c=bank;
    c.clearRect(0,0,W,H);
    shore(W,154,-1);
    shore(0,157,1);
  }

  function fishing(t) {
    const bob = round(1.3*sin(1.8*t));
    c=boat;
    c.clearRect(0,0,W,H);
    c.save();
    c.translate(300,144+bob);
    const fur='#24323c', rim='#43525a';
    // Tail and paws
    for(const [color,w] of [[ink,7],[fur,3]]) {
      const sway=round(sin(t*1.6)*2);
      line(-16,-9,-24,-10,color,w);
      line(-24,-10,-29,-17,color,w);
      line(-29,-17,-27+sway,-23,color,w);
      line(-27+sway,-23,-24+sway,-24,color,w);
    }
    oval(0,-11,16,15,ink);
    oval(0,-12,14,13,fur);
    oval(4,-9,8,7,'#e1eddf');
    // Scarf
    const flutter=sin(t*3);
    line(-12,-19,-22,-21+flutter,ink,6);
    line(-22,-21+flutter,-26,-19+2*flutter,ink,6);
    line(-12,-17,-22,-19+flutter,mint,3);
    line(-22,-19+flutter,-25,-17+2*flutter,'#23bc91',3);
    rect(-15,-21,31,8,ink);
    rect(-14,-19,29,4,'#1ea983');
    rect(-11,-19,25,2,mint);
    rect(-9,-16,10,1,mint);
    // Ears
    for(let i=0;i<13;i++){
      rect(-17,-48+i,i+3,1,ink);
      rect(15-i,-48+i,i+3,1,ink);
      if(i>=5 && i<=10){
        rect(-14,-48+i,i-4,1,pink);
        rect(19-i,-48+i,i-4,1,pink);
      }
    }
    // Pixel face
    for (const [y,w,h] of [[-40,12,23],[-39,16,21],[-37,18,17],[-34,19,11]]) rect(-w,y,w*2+1,h,ink);
    rect(-14,-37,29,16,fur); rect(-16,-35,33,12,fur); rect(-17,-32,35,6,fur);
    rect(-11,-38,22,1,rim); rect(-15,-36,6,1,rim); rect(-17,-33,2,4,rim);
    rect(-16,-46,1,8,rim); rect(16,-46,1,8,rim);
    rect(-11,-22,24,3,fur);
    const blink=t%4.5>4.28;
    for(const x of [-9,9]) {
      if(blink) rect(x,-28,5,1,white);
      else {
        rect(x,-32,5,6,white);
        rect(x+2,-31,3,4,ink);
        rect(x+2,-31,1,1,white);
      }
      rect(x-1,-25,4,2,pink);
    }
    rect(1,-27,3,1,pink); rect(2,-26,1,1,pink);
    rect(0,-24,2,1,white); rect(3,-24,2,1,white); rect(2,-25,1,1,white);
    // Rod and reel
    line(11,-5,40,-46,ink,3); line(14,-8,40,-45,'#cb7752');
    line(40,-46,48,-51,ink,2); line(48,-51,57,-52,ink,2);
    line(57,-52,62,-49,ink,2);
    line(23,-22,25,-20,'#ffc471',2);
    oval(19,-10,4,4,ink); oval(19,-10,2,2,'#acbac1'); rect(19,-10,2,2,ink);
    for(const [x,y] of [[11,-9],[17,-16]]){
      oval(x,y,4,4,ink); oval(x,y-1,3,2,fur); rect(x-1,y-3,3,1,rim);
    }
    // Boat
    for(const [y,w,h,color] of [
      [-7,40,4,ink],[-3,38,3,ink],[0,36,3,ink],[3,33,2,ink],[5,30,2,ink],[7,26,2,ink],
      [-5,38,2,'#ffd696'],[-3,36,1,'#c3744f'],[-1,34,2,'#e99c64'],[1,32,1,'#bc6749'],[3,29,2,'#944331'],[5,25,1,'#893e31']
    ]) rect(-w,y,w*2+1,h,color);
    for (const x of [-28,-17,13,26]) {
      rect(x,-1,2,2,'#723833'); rect(x-3,3,3,1,'#cc7851');
    }
    rect(-22,-1,1,2,'#91442f'); rect(6,3,1,2,'#723833');
    rect(-34,-5,11,1,'#fff6bb'); rect(-8,-5,29,1,'#fff6bb');
    c.restore();
    c=screen;
    c.drawImage(boat.canvas,0,0);
    c.globalAlpha=.27;
    for(let y=0;y<23;y++){
      c.drawImage(boat.canvas,250,151+bob-y,100,1,250+round(sin(y*2+t*3)*(1+y*.22)),153+bob+y,100,1);
    }
    c.globalAlpha=1;
    const dip=round(sin(2.2*t+1));
    for(let i=0;i<=56;i++) rect(362+13*(1-(1-i/56)**2),95+i+bob*(1-i/56)+dip*i/56,1,1,ink);
    rect(375,146+dip,1,9,ink);
    oval(375,152+dip,3,4,ink); oval(375,152+dip,2,3,white);
    rect(373,151+dip,5,2,'#fa5143'); rect(374,149+dip,3,2,'#ff8356');
    rect(374,148+dip,3,1,ink);
    for(const [x,y,w] of [[375,156+dip,9],[300,153+bob,34]]) {
      for(const d of [-1,1]){
        rect(x+d*(w+sin(t*3))-5,y,9,1,white);
        rect(x+d*(w+cos(t*3)*2)-4,y+2,6,1,'#b4fff5');
        rect(x+d*(w-5)-3,y+4,7,1,'#ecffff');
      }
    }
  }

  function paint(t) {
    c=screen;
    c.drawImage(backdrop.canvas,0,0);
    const light=tone('#418a8d','#bed1d1');
    for(const [x,y,s] of [[224,53,3],[236,47,4],[252,56,2],[378,67,3],[386,65,2]]){
      const offset=round(4*sin(.32*t+x));
      for(const d of [-1,1]){
        const end=y-2-round(s*.32*sin(t*2+x));
        line(x+offset,y,x+offset+s*d,end,light);
        rect(x+offset+s*d+min(d,0),end,2,1,light);
      }
    }
    for(let i=0; i<70;i++){
      const x=(i*127)%W, y=135+i*31%49;
      c.globalAlpha=.5+.4*sin(i+2*t);
      rect(x+6*sin(i+t),y,i%8+3,1,tone(white,'#8dc6df'));
    }
    c.globalAlpha=1;
    fishing(t);
    for (const [x,y] of [[251,126],[353,125],[246,149],[398,143],[280,162],[234,159],[362,165],[269,88],[403,112],[327,72]]){
      const n=round(1+sin(t*2+x));
      rect(x-n,y,n*2+1,1,white); rect(x,y-n,n?1:0,n*2+1,white);
    }
    c.drawImage(bank.canvas,0,0);
  }

  let raf, visible=false, last=0;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function frame(now) {
    if(now-last>70) {
      paint(now/1000);
      last=now;
    }
    raf=requestAnimationFrame(frame);
  }
  function update() {
    cancelAnimationFrame(raf);
    const dark=document.documentElement.dataset.theme==='dark';
    if(night!==dark) {
      night=dark;
      landscape();
      paint(0);
    }
    if(!reduce.matches && visible && !document.hidden) raf=requestAnimationFrame(frame);
  }
  update();
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; update();}).observe(view);
  new MutationObserver(update).observe(document.documentElement,{attributes:true, attributeFilter:['data-theme']});
  reduce.addEventListener('change',update);
  document.addEventListener('visibilitychange',update);
})();
