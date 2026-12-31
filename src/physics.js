// Pallina, gravità e collisioni con pareti, sfere, rettangoli, barrette inclinate e blocchetti curvi
P.physics = {
  move(b,dt){
    const c=P.cfg; b.vy+=c.gravity*dt;
    const s=Math.hypot(b.vx,b.vy),m=b.top||c.maxSpeed; if(s>m){b.vx*=m/s;b.vy*=m/s}
    b.x+=b.vx*dt; b.y+=b.vy*dt;
    if(b.wraps>0&&(b.x<0||b.x>c.W)){const d=b.x<0?c.W:-c.W;b.x+=d;b.hx+=d;b.px=b.x;b.wraps--;b.zapped=true}
    if(b.wraps>0);else if(b.x<b.r){b.x=b.r;b.wall=true;b.vx=Math.abs(b.vx)*c.wallBounce}
    if(b.wraps>0);else if(b.x>c.W-b.r){b.x=c.W-b.r;b.wall=true;b.vx=-Math.abs(b.vx)*c.wallBounce}
    if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)*c.wallBounce}
  },
  // Punto dell'elemento più vicino a (x,y), con il suo spessore. Oggetto riusato a ogni chiamata
  q:{x:0,y:0,pad:0},
  nearest(e,x,y){
    const q=this.q;q.x=e.x;q.y=e.y;q.pad=e.r;
    if(e.shape==='rect'){q.x+=Math.max(-e.w/2,Math.min(e.w/2,x-e.x));q.y+=Math.max(-e.h/2,Math.min(e.h/2,y-e.y));q.pad=0}
    else if(e.shape==='bar'){const c=Math.cos(e.rot),s=Math.sin(e.rot),t=Math.max(-e.w/2,Math.min(e.w/2,(x-e.x)*c+(y-e.y)*s));q.x+=c*t;q.y+=s*t;q.pad=e.h/2}
    else if(e.shape==='arc'){let d=Math.atan2(y-e.cy,x-e.cx)-e.rot;d-=Math.round(d/(2*Math.PI))*2*Math.PI;const a=e.rot+Math.max(-e.span,Math.min(e.span,d));
      q.x=e.cx+Math.cos(a)*e.R;q.y=e.cy+Math.sin(a)*e.R;q.pad=e.h/2}
    return q},
  distance(e,x,y){const q=this.nearest(e,x,y);return Math.max(0,Math.hypot(x-q.x,y-q.y)-q.pad)},
  // Contatto senza rimbalzo, per la pallina che attraversa
  touch(b,e){const far=b.r+e.bound+P.cfg.pierceReach;return Math.abs(b.y-e.y)<=far&&Math.abs(b.x-e.x)<=far&&this.distance(e,b.x,b.y)<=b.r+P.cfg.pierceReach},
  // Restituisce true se c'è contatto; separa i corpi e riflette la velocità
  collide(b,e){
    const far=b.r+e.bound;if(Math.abs(b.y-e.y)>far||Math.abs(b.x-e.x)>far)return false;
    let nx,ny,depth;
    if(e.shape==='rect'){
      const hw=e.w/2,hh=e.h/2,dx=b.x-e.x,dy=b.y-e.y;
      const qx=Math.max(-hw,Math.min(hw,dx)),qy=Math.max(-hh,Math.min(hh,dy));
      const px=dx-qx,py=dy-qy,d=Math.hypot(px,py);
      if(d>=b.r)return false;
      if(d>0){nx=px/d;ny=py/d;depth=b.r-d}
      else if(hw-Math.abs(dx)<hh-Math.abs(dy)){nx=Math.sign(dx)||1;ny=0;depth=hw-Math.abs(dx)+b.r}
      else{nx=0;ny=Math.sign(dy)||-1;depth=hh-Math.abs(dy)+b.r}
    }else{
      const q=this.nearest(e,b.x,b.y),dx=b.x-q.x,dy=b.y-q.y,d=Math.hypot(dx,dy),min=b.r+q.pad;
      if(d>=min)return false;
      nx=d?dx/d:0; ny=d?dy/d:-1; depth=min-d;
    }
    b.x+=nx*depth; b.y+=ny*depth;
    const vn=b.vx*nx+b.vy*ny;
    if(vn<0){const k=(1+e.bounce)*vn*(b.heavy||1);b.vx=(b.vx-k*nx)*P.cfg.friction;b.vy=(b.vy-k*ny)*P.cfg.friction;
      // Fungo: spinta minima lungo la normale, più debole a ogni rimbalzo, così nessun tiro resta a saltare in eterno
      if(e.type==='bumper'){const n=b.boing||0,up=b.vx*nx+b.vy*ny,want=P.cfg.bumpKick*Math.max(0,1-n*P.cfg.bumpFade);b.boing=n+1;if(up<want){b.vx+=nx*(want-up);b.vy+=ny*(want-up)}}}
    return true;
  }
};
