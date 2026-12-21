/* build 2026-12-21T11:40Z low-walls-360-live */
/* الوكالة — مشهد ثلاثي الأبعاد (office.js) */
(function(){
  "use strict";

  var T = window.THREE;
  var srgb = function(tex){ if ("colorSpace" in tex && T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace; else if ("encoding" in tex && T.sRGBEncoding) tex.encoding = T.sRGBEncoding; return tex; };

  function cv(w,h,draw){
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    var x = c.getContext("2d"); draw(x, w, h);
    var t = new T.CanvasTexture(c);
    srgb(t);
    t.anisotropy = 4;
    return t;
  }

  /* ---------- textures ---------- */
  function floorTex(){
    return cv(512,512,function(g,w,h){
      g.fillStyle = "#111218"; g.fillRect(0,0,w,h);
      var n = 512 / 128;
      for (var i=0;i<2200;i++){
        var x = Math.random()*w, y = Math.random()*h, a = Math.random()*0.05;
        g.fillStyle = "rgba(255,255,255,"+a.toFixed(3)+")";
        g.fillRect(x,y,1+Math.random()*2,1+Math.random()*2);
      }
      g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 3;
      for (var k=0;k<=n;k++){
        g.beginPath(); g.moveTo(k*128,0); g.lineTo(k*128,h); g.stroke();
        g.beginPath(); g.moveTo(0,k*128); g.lineTo(w,k*128); g.stroke();
      }
      g.strokeStyle = "rgba(255,255,255,.045)"; g.lineWidth = 1;
      for (var k2=0;k2<=n;k2++){
        g.beginPath(); g.moveTo(k2*128+3,0); g.lineTo(k2*128+3,h); g.stroke();
      }
    });
  }

  function rugTex(){
    return cv(512,512,function(g,w,h){
      g.fillStyle = "#12070b"; g.fillRect(0,0,w,h);
      g.strokeStyle = "#3c0f16"; g.lineWidth = 6; g.strokeRect(18,18,w-36,h-36);
      g.strokeStyle = "rgba(224,27,43,.16)"; g.lineWidth = 2; g.strokeRect(38,38,w-76,h-76);
      for (var i=0;i<26;i++){
        g.strokeStyle = i%2 ? "rgba(224,27,43,.10)" : "rgba(255,255,255,.035)";
        g.lineWidth = 1.4;
        g.beginPath();
        g.moveTo(60, 60 + i*15); g.lineTo(w-60, 60 + i*15);
        g.stroke();
      }
    });
  }

  function woodTex(base, dark){
    return cv(256,256,function(g,w,h){
      g.fillStyle = base; g.fillRect(0,0,w,h);
      for (var i=0;i<70;i++){
        g.strokeStyle = "rgba(0,0,0,"+(0.02+Math.random()*0.06).toFixed(3)+")";
        g.lineWidth = 0.6 + Math.random()*2.2;
        var y = Math.random()*h;
        g.beginPath(); g.moveTo(0,y);
        g.bezierCurveTo(w*0.3, y+Math.random()*6-3, w*0.6, y+Math.random()*6-3, w, y+Math.random()*4-2);
        g.stroke();
      }
      g.fillStyle = dark; g.globalAlpha = 0.10; g.fillRect(0,0,w,h); g.globalAlpha = 1;
    });
  }

  function cityTex(){
    return cv(1024,512,function(g,w,h){
      var sky = g.createLinearGradient(0,0,0,h);
      sky.addColorStop(0,"#0a1024"); sky.addColorStop(0.55,"#131a33"); sky.addColorStop(1,"#241226");
      g.fillStyle = sky; g.fillRect(0,0,w,h);
      for (var s=0;s<120;s++){
        g.fillStyle = "rgba(255,255,255,"+(0.05+Math.random()*0.35).toFixed(2)+")";
        g.fillRect(Math.random()*w, Math.random()*h*0.45, 1.5, 1.5);
      }
      var glow = g.createRadialGradient(w*0.72,h*0.85,0,w*0.72,h*0.85,340);
      glow.addColorStop(0,"rgba(224,60,80,.42)"); glow.addColorStop(1,"rgba(224,60,80,0)");
      g.fillStyle = glow; g.fillRect(0,0,w,h);
      var x = 0;
      while (x < w){
        var bw = 26 + Math.random()*58;
        var bh = 90 + Math.random()*300;
        var top = h - bh;
        g.fillStyle = "#0a0c16";
        g.fillRect(x, top, bw, bh);
        g.fillStyle = "rgba(255,214,170,.85)";
        for (var wy = top+8; wy < h-6; wy += 12){
          for (var wx = x+5; wx < x+bw-5; wx += 10){
            if (Math.random() > 0.62){
              g.fillStyle = Math.random() > 0.25 ? "rgba(255,205,150,"+(0.25+Math.random()*0.6).toFixed(2)+")" : "rgba(150,210,255,"+(0.2+Math.random()*0.5).toFixed(2)+")";
              g.fillRect(wx, wy, 4, 5);
            }
          }
        }
        x += bw + 6 + Math.random()*10;
      }
      var fog = g.createLinearGradient(0,h*0.5,0,h);
      fog.addColorStop(0,"rgba(20,16,32,0)"); fog.addColorStop(1,"rgba(30,14,24,.85)");
      g.fillStyle = fog; g.fillRect(0,0,w,h);
    });
  }

  /* a monitor shows what its agent is actually doing: real state text, never invented numbers */
  function paintScreen(scr, a, on, t){
    if (!scr) return;
    var c = scr.cv, g = scr.ctx, w = c.width, h = c.height;
    g.clearRect(0, 0, w, h);
    g.fillStyle = on ? "#0d1320" : "#0c0e15"; g.fillRect(0, 0, w, h);
    g.direction = "rtl"; g.textAlign = "right";
    var name = (a && a.name) || "";
    var body = on
      ? ((a && (a.last || a.detail)) || (a && a.role) || "")
      : ((a && (a.note || a.next)) || "ما في مهمة جارية");
    g.fillStyle = on ? "#d81c2c" : "#3a3f4b";
    g.fillRect(0, 0, w, 20);
    g.fillStyle = "#f6f4f0";
    g.font = "bold 13px system-ui,-apple-system,'Segoe UI',sans-serif";
    g.fillText(name, w - 8, 15);
    g.font = "bold 13px system-ui,-apple-system,'Segoe UI',sans-serif";
    g.fillStyle = on ? "#e6eefc" : "#8a90a0";
    var words = String(body).split(/\s+/), lines = [], line = "";
    for (var i = 0; i < words.length && lines.length < 5; i++){
      var next = line ? line + " " + words[i] : words[i];
      if (line && g.measureText(next).width > w - 20){ lines.push(line); line = words[i]; }
      else line = next;
    }
    if (line && lines.length < 5) lines.push(line);
    for (var j = 0; j < lines.length; j++) g.fillText(lines[j], w - 10, 40 + j * 17);
    g.fillStyle = on ? "#ff5566" : "#5b606b";
    g.beginPath(); g.arc(w - 14, h - 14, 4, 0, 6.2832); g.fill();
    g.fillStyle = on ? "#e7c7cb" : "#767c88";
    g.font = "11px system-ui,-apple-system,sans-serif";
    g.fillText(on ? "يعمل الآن" : "خامل", w - 24, h - 10);
    if (on && lines.length){
      var lw = g.measureText(lines[lines.length - 1]).width;
      var al = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.2));
      g.fillStyle = "rgba(255,255,255," + al.toFixed(2) + ")";
      g.fillRect(w - 10 - lw - 7, 40 + (lines.length - 1) * 17 - 10, 5, 12);
    }
    scr.tex.needsUpdate = true;
  }

  function screenTex(kind){
    return cv(320,200,function(g,w,h){
      g.fillStyle = "#0b0d14"; g.fillRect(0,0,w,h);
      if (kind === "code"){
        var cols = ["#ff6b7a","#7fd1ff","#ffd479","#9fe6a0","#c9a7ff"];
        for (var i=0;i<16;i++){
          var y = 14 + i*11;
          var x = 12 + (i%4)*7;
          g.fillStyle = "rgba(255,255,255,.10)"; g.fillRect(10,y-2,4,4);
          var segs = 1 + Math.floor(Math.random()*3);
          for (var s=0;s<segs;s++){
            var ww = 22 + Math.random()*80;
            g.fillStyle = cols[(i+s)%cols.length];
            g.globalAlpha = 0.75;
            g.fillRect(x, y, ww, 4);
            x += ww + 8;
          }
          g.globalAlpha = 1;
        }
      } else if (kind === "chart"){
        g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(16,16,w-32,h-40);
        for (var b=0;b<9;b++){
          var bh = 12 + Math.random()*90;
          g.fillStyle = b%3 ? "rgba(255,70,85,.85)" : "rgba(255,255,255,.5)";
          g.fillRect(28 + b*30, h-28-bh, 18, bh);
        }
        g.strokeStyle = "rgba(255,255,255,.25)"; g.lineWidth = 2;
        g.beginPath();
        for (var p=0;p<9;p++){ var yy = h-40-Math.random()*80; if(p===0) g.moveTo(28+p*30, yy); else g.lineTo(28+p*30, yy); }
        g.stroke();
      } else if (kind === "video"){
        g.fillStyle = "#131722"; g.fillRect(0,0,w,h);
        g.fillStyle = "#1d2433"; g.fillRect(16,16,w-32,h-72);
        g.fillStyle = "rgba(224,27,43,.9)";
        g.beginPath(); g.moveTo(w/2-16,h/2-22); g.lineTo(w/2+22,h/2-4); g.lineTo(w/2-16,h/2+14); g.closePath(); g.fill();
        for (var t=0;t<24;t++){
          g.fillStyle = t<10 ? "rgba(224,27,43,.9)" : "rgba(255,255,255,.22)";
          g.fillRect(16 + t*12, h-40, 8, 10);
        }
      } else {
        g.fillStyle = "#0e1119"; g.fillRect(0,0,w,h);
        g.fillStyle = "rgba(224,27,43,.9)"; g.fillRect(16,16,w-32,3);
        for (var r=0;r<6;r++){
          g.fillStyle = "rgba(255,255,255,.10)"; g.fillRect(16, 32+r*24, w-32, 14);
          g.fillStyle = "rgba(255,255,255,.32)"; g.fillRect(22, 36+r*24, 60+Math.random()*120, 5);
        }
      }
      g.fillStyle = "rgba(255,255,255,.05)";
      g.fillRect(0,0,w,3);
    });
  }

  function posterTex(){
    return cv(256,384,function(g,w,h){
      g.fillStyle = "#0b0b0f"; g.fillRect(0,0,w,h);
      g.fillStyle = "#e01b2b"; g.fillRect(0,h*0.62,w,h*0.06);
      g.fillStyle = "rgba(255,255,255,.92)";
      g.font = "700 84px Tahoma, Arial"; g.textAlign = "center";
      g.fillText("AI", w/2, h*0.34);
      g.font = "700 26px Tahoma, Arial";
      g.fillText("مع حسن", w/2, h*0.5);
      g.strokeStyle = "rgba(224,27,43,.5)"; g.lineWidth = 6; g.strokeRect(14,14,w-28,h-28);
    });
  }

  function glowTex(){
    return cv(128,128,function(g,w,h){
      var r = g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
      r.addColorStop(0,"rgba(255,255,255,1)");
      r.addColorStop(0.25,"rgba(255,120,130,.7)");
      r.addColorStop(1,"rgba(224,27,43,0)");
      g.fillStyle = r; g.fillRect(0,0,w,h);
    });
  }

  function coneTex(){
    return cv(64,128,function(g,w,h){
      var gr = g.createLinearGradient(0,0,0,h);
      gr.addColorStop(0,"rgba(255,255,255,.95)");
      gr.addColorStop(0.5,"rgba(255,160,170,.5)");
      gr.addColorStop(1,"rgba(255,90,110,0)");
      g.fillStyle = gr; g.fillRect(0,0,w,h);
    });
  }

  function shadowTex(){
    return cv(128,128,function(g,w,h){
      var r = g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
      r.addColorStop(0,"rgba(0,0,0,.62)"); r.addColorStop(0.55,"rgba(0,0,0,.28)"); r.addColorStop(1,"rgba(0,0,0,0)");
      g.fillStyle = r; g.fillRect(0,0,w,h);
    });
  }


  /* ---------- materials ---------- */
  function std(color, rough, metal, extra){
    var p = {color:color, roughness:(rough==null?0.72:rough), metalness:(metal==null?0.04:metal)};
    if (extra) for (var k in extra) p[k] = extra[k];
    return new T.MeshStandardMaterial(p);
  }

  /* ---------- person (seated, ~1.2 units tall) ---------- */
  var SKINS  = [0xd7a882, 0xc08a5f, 0xe8c2a0, 0xa9714a, 0x8a5a38, 0xe0b48c];
  var HAIRS  = [0x18120f, 0x241a14, 0x3a2a1e, 0x0f0d0c, 0x4a3524, 0x2c2119];
  var SHIRTS = [0x3f6f9a, 0x8a4a3a, 0x4a7a5a, 0x6a5a8a, 0x9a7b3a, 0x2f5f6a, 0xa8503f, 0x556074, 0x7a3f5a, 0x3f7a72];
  var PANTS  = [0x2a2f3a, 0x3a3028, 0x22252c, 0x3c3a34, 0x2c2a38];

  /* people are drawn as one InstancedMesh per body part for the whole room:
     the rig built here carries only transforms, the geometry lives in those meshes */
  var PERSON_KINDS = {}, PGEO = {};
  var PROUGH = {shoe:[0.7,0.1], thigh:[0.9,0.02], shin:[0.9,0.02], hips:[0.9,0.02], leg:[0.9,0.02],
    chest:[0.88,0.02], collar:[0.88,0.02], upArm:[0.88,0.02], head:[0.85,0.02], fore:[0.85,0.02], hand:[0.85,0.02],
    hair:[0.9,0], bun:[0.9,0], beard:[0.9,0], glasses:[0.3,0.6],
    neck:[0.85,0.02], shoulder:[0.88,0.02], belt:[0.6,0.2], elbowBall:[0.85,0.02], sleeve:[0.88,0.02]};

  function part(kind, color, x, y, z, parent, sx, sy, sz){
    var n = new T.Object3D();
    n.position.set(x || 0, y || 0, z || 0);
    if (sx != null) n.scale.set(sx, sy, sz);
    var list = PERSON_KINDS[kind] || (PERSON_KINDS[kind] = []);
    list.push({node:n, color:color});
    if (parent) parent.add(n);
    return n;
  }

  function makePerson(i, standing){
    var skinC = SKINS[i % SKINS.length], hairC = HAIRS[i % HAIRS.length],
        shirtC = SHIRTS[i % SHIRTS.length], pantsC = PANTS[i % PANTS.length], shoeC = 0x15151a;
    var g = new T.Group();
    var P = {};
    var seat = standing ? 0 : 0.72;
    var hipsY = standing ? 0.92 : seat + 0.06;

    function bx(kind, w, h, d, color, x, y, z){
      if (!PGEO[kind]) PGEO[kind] = new T.BoxGeometry(w, h, d);
      return part(kind, color, x, y, z, g);
    }
    function bxIn(kind, w, h, d, color, x, y, z, parent){
      if (!PGEO[kind]) PGEO[kind] = new T.BoxGeometry(w, h, d);
      return part(kind, color, x, y, z, parent);
    }
    if (standing){
      [-0.1, 0.1].forEach(function(x){
        bx("leg", 0.14, 0.78, 0.16, pantsC, x, 0.46, 0);
        bx("shoe", 0.15, 0.07, 0.24, shoeC, x, 0.035, -0.03);
      });
    } else {
      /* seated legs are rigged: hip group -> thigh, knee group -> shin and shoe,
         so a shift of weight or a foot tap moves the whole leg instead of a loose box */
      var legs = {};
      var kneeY = hipsY - 0.04;                 /* knees ride at hip height */
      var shinLen = kneeY - 0.075;              /* long enough to keep the foot on the floor */
      var shinKey = "shin" + Math.round(shinLen * 1000);
      if (!PGEO[shinKey]) PGEO[shinKey] = new T.CapsuleGeometry(0.062, Math.max(0.06, shinLen - 0.11), 5, 10);
      [-1, 1].forEach(function(side){
        var leg = new T.Group();
        leg.position.set(side * 0.1, kneeY, 0);
        g.add(leg);
        bxIn("thigh", 0.15, 0.14, 0.4, pantsC, 0, 0, -0.19, leg);
        var knee = new T.Group();
        knee.position.set(0, 0, -0.38);
        leg.add(knee);
        part(shinKey, pantsC, 0, -shinLen / 2, 0, knee);
        bxIn("shoe", 0.15, 0.07, 0.24, shoeC, 0, -shinLen - 0.015, -0.04, knee);
        legs[side < 0 ? "L" : "R"] = {leg: leg, knee: knee};
      });
      P.legL = legs.L; P.legR = legs.R;
    }
    bx("hips", 0.34, 0.16, 0.26, pantsC, 0, hipsY, 0);
    bx("belt", 0.355, 0.045, 0.275, 0x14151a, 0, hipsY + 0.075, 0);

    var torso = new T.Group(); g.add(torso);
    if (!PGEO.chest) PGEO.chest = new T.CapsuleGeometry(0.155, 0.3, 5, 12);
    part("chest", shirtC, 0, hipsY + 0.26, 0, torso, 1.0, 1, 0.78);
    if (!PGEO.collar) PGEO.collar = new T.CylinderGeometry(0.075, 0.09, 0.08, 12);
    part("collar", shirtC, 0, hipsY + 0.47, 0, torso);

    var headG = new T.Group(); headG.position.set(0, hipsY + 0.545, 0); torso.add(headG);
    if (!PGEO.head) PGEO.head = new T.SphereGeometry(0.135, 18, 14);
    part("head", skinC, 0, 0, 0, headG, 0.95, 1.06, 0.96);
    if (!PGEO.hair) PGEO.hair = new T.SphereGeometry(0.142, 16, 12, 0, Math.PI*2, 0, Math.PI*0.6);
    part("hair", hairC, 0, 0.008, 0, headG);
    if (i % 3 === 1){
      if (!PGEO.bun) PGEO.bun = new T.SphereGeometry(0.06, 12, 10);
      part("bun", hairC, 0, 0.01, 0.14, headG);
    }
    if (i % 4 === 2){
      if (!PGEO.beard) PGEO.beard = new T.SphereGeometry(0.095, 12, 10, 0, Math.PI*2, Math.PI*0.52, Math.PI*0.48);
      part("beard", hairC, 0, -0.02, -0.02, headG, 0.95, 0.8, 0.95);
    }
    if (i % 5 === 0){
      if (!PGEO.glasses) PGEO.glasses = new T.BoxGeometry(0.21, 0.04, 0.015);
      part("glasses", 0x101014, 0, 0.008, -0.13, headG);
    }
    if (!PGEO.neck) PGEO.neck = new T.CylinderGeometry(0.055, 0.07, 0.14, 12);
    part("neck", skinC, 0, hipsY + 0.47, 0, torso);
    P.headG = headG;

    function arm(side){
      /* shoulder starts inside the chest, so the sleeve grows out of the body with no gap */
      var shoulder = new T.Group();
      shoulder.position.set(side * 0.15, hipsY + 0.325, -0.015);
      torso.add(shoulder);
      if (!PGEO.shoulderCap) PGEO.shoulderCap = new T.SphereGeometry(0.056, 14, 12);
      part("shoulderCap", shirtC, 0, 0.015, 0, shoulder, 1.0, 1.05, 1.0);
      if (!PGEO.upArm) PGEO.upArm = new T.CapsuleGeometry(0.042, 0.16, 5, 10);
      part("upArm", shirtC, 0, -0.09, 0, shoulder);
      /* elbow: a small joint ball the forearm turns on */
      var elbow = new T.Group(); elbow.position.set(0, -0.205, 0); shoulder.add(elbow);
      if (!PGEO.elbowBall) PGEO.elbowBall = new T.SphereGeometry(0.045, 12, 10);
      part("elbowBall", skinC, 0, 0, 0, elbow);
      if (!PGEO.sleeve) PGEO.sleeve = new T.CapsuleGeometry(0.046, 0.06, 5, 10);
      part("sleeve", shirtC, 0, -0.04, 0, elbow);
      if (!PGEO.fore) PGEO.fore = new T.CapsuleGeometry(0.040, 0.075, 5, 10);
      part("fore", skinC, 0, -0.115, 0, elbow);
      if (!PGEO.hand) PGEO.hand = new T.SphereGeometry(0.046, 12, 10);
      var hand = part("hand", skinC, 0, -0.175, -0.012, elbow, 1.05, 0.7, 1.2);
      return {shoulder:shoulder, elbow:elbow, hand:hand};
    }
    var armL = arm(-1), armR = arm(1);
    if (!standing){
      /* seated at a desk: upper arm a little forward, elbow flexed so the forearm
         comes up to the keyboard. Both arms bend the same way a person's do. */
      armL.shoulder.rotation.x = 0.26; armR.shoulder.rotation.x = 0.26;
      armL.elbow.rotation.x = 0.85; armR.elbow.rotation.x = 0.85;
      armL.shoulder.rotation.z = 0.16; armR.shoulder.rotation.z = -0.16;
    } else {
      armL.shoulder.rotation.x = 0.12; armR.shoulder.rotation.x = 0.12;
    }
    P.armL = armL; P.armR = armR; P.torso = torso; P.hipsY = hipsY; P.standing = !!standing;
    return {group:g, P:P};
  }

  /* ---------- desk ---------- */
  var TOPCOLS = [0xd6d0c2, 0xc6bfae, 0x7d5f42, 0x5f6a74, 0x8a9079, 0xa86c50, 0x446063, 0x33353d, 0xc6b696, 0x615ced];
  /* every desk top wears its model's brand colour. two of them (#111111 Grok, #3A3A3A Kimi)
     disappear into the dark floor, so those two are lifted just enough to stay readable
     while keeping the same hue: Grok reads as black, Kimi as charcoal. */
  var DESKCOLS = {
    grok:0x333333, perplexity:0x20808d, chatgpt:0x10a37f, qwen:0x615ced, kling:0x00d9ff,
    gemini:0x4285f4, claude:0xd97757, copilot:0x0078d4, deepseek:0x4d6bfe, kimi:0x4a4a4a,
    manus:0xd63a7a
  };
  /* the blue corner of the palette (perplexity teal, gemini blue, copilot azure,
     deepseek indigo, kling cyan) collapses into one shade on a small screen, so each
     of those keeps its hue and takes its own step on the lightness ladder */
  var DEEP_F = { perplexity:0.30, gemini:0.42, copilot:0.62, deepseek:0.85, kling:1.0, manus:0.62 };

  /* a desk colour for any agent, including one that appears for the first time:
     a hash of the id picks a stable hue, so the same agent always gets the same desk */
  function idHash(str){
    var h = 2166136261;
    str = String(str || "");
    for (var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function autoColour(id){
    var h = idHash(id);
    var hue = (h % 360) / 360;
    var c = new T.Color(); c.setHSL(hue, 0.55, 0.52);
    return c.getHex();
  }
  function deskColour(id){
    if (DESKCOLS[id] != null) return DESKCOLS[id];
    return autoColour(id);
  }
  function deskShape(id){
    if (id === "manus") return 5;
    return idHash(id) % 5;
  }
  var CHAIRCOL = [0x2b2f38, 0x3a2a2a, 0x2a3a34, 0x3a3428, 0x2c2a3a, 0x33363c, 0x402f2f, 0x2a3438, 0x38322c, 0x2e3038];

  /* screen textures: mipmapped and anisotropic so the small canvas stops shimmering at shallow angles.
     Mipmaps on a non-power-of-two canvas need WebGL2, so WebGL1 falls back to plain linear. */
  var TEX_ANISO = 1, TEX_MIP = false;

  function makeDesk(i, agent){
    /* the eleventh desk (Manus AI) gets the sixth shape: a round table on one column */
    var v = deskShape(agent && agent.id);
    var topCol = (agent && agent.id != null) ? deskColour(agent.id) : TOPCOLS[i % TOPCOLS.length];
    var g = new T.Group();
    /* the brand colour has to survive the room's dim warm light, so the slab carries a
       little of its own colour and the edge keeps the hue instead of fading to white */
    /* the room's key light lifts every surface, so the slab is built from a darker
       version of the brand colour and lands on the brand hue once it is lit */
    var deepF = (agent && DEEP_F[agent.id] != null) ? DEEP_F[agent.id] : 0.5;
    var topDeep = new T.Color(topCol).multiplyScalar(deepF).getHex();
    var topMat = std(topDeep, 0.78, 0.02, {emissive: topDeep, emissiveIntensity: 0.25});
    var metal = std(0x3c4048, 0.35, 0.85);
    var dark = std(0x1b1c22, 0.6, 0.3);
    var accent = std(topCol, 0.35, 0.18, {emissive: topCol, emissiveIntensity: 0.85});
    /* every desk is worked seated: the one standing figure read as out of place next to nine seated people */
    var standing = false;
    var topY = standing ? 1.05 : 0.75;
    var dW = (v === 4) ? 2.5 : 2.0, dD = 0.85;
    var screens = [];

    function box(w,h,d,mat,x,y,z){
      var m = new T.Mesh(new T.BoxGeometry(w,h,d), mat);
      m.position.set(x,y,z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
    }
    function leg(r,h,mat,x,z){
      var m = new T.Mesh(new T.CylinderGeometry(r, r*0.82, h, 10), mat);
      m.position.set(x, h/2, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
    }

    /* top */
    if (v === 5){
      var rtop = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 0.09, 40), topMat);
      rtop.position.set(0, topY, 0); rtop.castShadow = true; rtop.receiveShadow = true; g.add(rtop);
      var rtrim = new T.Mesh(new T.CylinderGeometry(1.012, 1.012, 0.016, 40), accent);
      rtrim.position.set(0, topY - 0.035, 0); g.add(rtrim);
    } else {
      box(dW, 0.09, dD, topMat, 0, topY, 0);
    }
    var surf = topY + 0.045;   /* the real top face: props sit on this, not inside the slab */
    if (v === 1){
      box(0.85, 0.06, 0.95, topMat, -dW/2 + 0.42, topY, 0.65);
      box(0.07, topY - 0.06, 0.07, metal, -dW/2 + 0.42, (topY-0.06)/2, 1.05);
    }
    if (v !== 5){
      var trim = box(dW + 0.02, 0.018, dD + 0.02, accent, 0, topY - 0.035, 0);
      trim.castShadow = false;
      /* chamfer: a lit edge line so the top catches light instead of reading flat */
      var edgeMat = std(new T.Color(topCol).lerp(new T.Color(0xffffff), 0.16).getHex(), 0.36, 0.05, {emissive: topCol, emissiveIntensity: 0.35});
      box(dW + 0.008, 0.014, 0.014, edgeMat, 0, topY + 0.044, dD/2);
      box(dW + 0.008, 0.014, 0.014, edgeMat, 0, topY + 0.044, -dD/2);
      box(0.014, 0.014, dD, edgeMat, dW/2, topY + 0.044, 0);
      box(0.014, 0.014, dD, edgeMat, -dW/2, topY + 0.044, 0);
    }

    /* base */
    if (v === 0){
      [-1, 1].forEach(function(k){
        leg(0.042, topY - 0.03, metal, k*(dW/2 - 0.14), -dD/2 + 0.12);
        leg(0.042, topY - 0.03, metal, k*(dW/2 - 0.14), dD/2 - 0.12);
      });
      box(dW - 0.24, 0.035, 0.035, metal, 0, 0.26, -dD/2 + 0.12);
    } else if (v === 1){
      [-1, 1].forEach(function(k){ box(0.35, topY - 0.03, dD - 0.08, metal, k*(dW/2 - 0.2), (topY-0.03)/2, 0); });
    } else if (v === 2){
      box(dW - 0.3, 0.05, 0.07, metal, 0, 0.05, 0);
      [-1, 1].forEach(function(k){ leg(0.042, topY - 0.07, metal, k*(dW/2 - 0.2), 0); });
    } else if (v === 3){
      box(0.09, topY - 0.03, 0.09, metal, -dW/2 + 0.18, (topY-0.03)/2, -dD/2 + 0.14);
      box(0.09, topY - 0.03, 0.09, metal, dW/2 - 0.18, (topY-0.03)/2, -dD/2 + 0.14);
      box(dW - 0.36, 0.07, 0.09, metal, 0, 0.07, -dD/2 + 0.14);
      box(0.22, 0.36, 0.12, dark, 0, 0.38, -dD/2 + 0.24);
    } else if (v === 5){
      leg(0.075, topY - 0.06, metal, 0, 0);
      var rfoot = new T.Mesh(new T.CylinderGeometry(0.42, 0.46, 0.035, 28), metal);
      rfoot.position.y = 0.018; rfoot.castShadow = true; rfoot.receiveShadow = true; g.add(rfoot);
    } else {
      [-1, 1].forEach(function(k){ leg(0.046, topY - 0.03, metal, k*(dW/2 - 0.1), -dD/2 + 0.14); });
      [-1, 1].forEach(function(k){ leg(0.046, topY - 0.03, metal, k*(dW/2 - 0.1), dD/2 - 0.14); });
      box(dW - 0.16, 0.05, 0.07, metal, 0, 0.16, dD/2 - 0.16);
    }

    /* pedestal */
    if (i % 3 === 1){
      box(0.5, topY - 0.1, dD - 0.22, dark, dW/2 - 0.42, (topY-0.1)/2, 0);
      for (var d3 = 0; d3 < 3; d3++){
        var f = box(0.44, 0.16, 0.03, topMat, dW/2 - 0.42, 0.15 + d3*0.2, (dD-0.22)/2 + 0.015);
        f.castShadow = false;
        box(0.1, 0.02, 0.02, metal, dW/2 - 0.42, 0.15 + d3*0.2, (dD-0.22)/2 + 0.035);
      }
    }

    /* monitors */
    var kinds = ["code","chart","video","dash"];
    function addScreen(cx, w, h, kind){
      var neck = new T.Mesh(new T.CylinderGeometry(0.022, 0.03, 0.22, 8), metal);
      neck.position.set(cx, topY + 0.11, -dD/2 + 0.2); neck.castShadow = true; g.add(neck);
      box(0.26, 0.02, 0.14, metal, cx, surf + 0.01, -dD/2 + 0.2);
      box(w, h, 0.035, dark, cx, topY + 0.2 + h/2, -dD/2 + 0.2);
      /* bezel: a thin frame so the panel reads as a monitor, not a sticker */
      box(w, 0.018, 0.045, dark, cx, topY + 0.2 + h + 0.008, -dD/2 + 0.203);
      box(w, 0.018, 0.045, dark, cx, topY + 0.2 - 0.008, -dD/2 + 0.203);
      var cvs = document.createElement("canvas"); cvs.width = 256; cvs.height = 160;
      var tex = new T.CanvasTexture(cvs);
      srgb(tex);
      tex.generateMipmaps = TEX_MIP;
      tex.minFilter = TEX_MIP ? T.LinearMipmapLinearFilter : T.LinearFilter;
      tex.magFilter = T.LinearFilter;
      if (TEX_ANISO > 1) tex.anisotropy = TEX_ANISO;
      var panel = new T.Mesh(new T.PlaneGeometry(w - 0.04, h - 0.04), new T.MeshBasicMaterial({map:tex, toneMapped:false}));
      panel.position.set(cx, topY + 0.2 + h/2, -dD/2 + 0.22);
      panel.userData.screen = {cv:cvs, ctx:cvs.getContext("2d"), tex:tex, kind:kind};
      g.add(panel); screens.push(panel);
    }
    if (v === 2) { addScreen(-0.36, 0.66, 0.42, kinds[i%4]); addScreen(0.36, 0.66, 0.42, kinds[(i+1)%4]); }
    else if (v === 4) { addScreen(0, 1.05, 0.46, kinds[i%4]); }
    else if (v === 5) { addScreen(0, 0.95, 0.44, kinds[i%4]); }
    else { addScreen(0, 0.78, 0.46, kinds[i%4]); }

    if (i % 5 === 2){
      box(0.42, 0.025, 0.3, metal, -0.6, surf + 0.012, 0.12);
      var ls = box(0.4, 0.26, 0.02, dark, -0.6, surf + 0.15, -0.03);
      ls.rotation.x = -0.22;
    }

    /* keyboard, mouse, props — everything rests on the desk surface, in front of the screen */
    box(0.46, 0.016, 0.16, std(0x1c1e24, 0.5, 0.35), 0, surf + 0.008, 0.20);
    for (var kr = 0; kr < 4; kr++){
      box(0.41, 0.008, 0.022, std(0xe9e9ee, 0.65, 0.02), 0, surf + 0.019, 0.146 + kr * 0.036);
    }
    box(0.22, 0.005, 0.17, std(0x17181d, 0.9, 0), 0.36, surf + 0.003, 0.20);
    var mouse = new T.Mesh(new T.SphereGeometry(0.032, 12, 10), std(0xe4e4e8, 0.45, 0.05));
    mouse.scale.set(1, 0.55, 1.35); mouse.position.set(0.36, surf + 0.021, 0.20); mouse.castShadow = true; g.add(mouse);
    var mug = new T.Mesh(new T.CylinderGeometry(0.042, 0.036, 0.1, 14), std(i%2?0xf0eee8:0xd0202f, 0.5, 0.05));
    mug.position.set(-0.62, surf + 0.05, 0.20); mug.castShadow = true; g.add(mug);
    var papers = box(0.24, 0.008, 0.17, std(0xe8e5dc, 0.9, 0), 0.66, surf + 0.004, 0.20);
    papers.rotation.y = 0.16;
    if (i % 2 === 0){
      var pad = box(0.18, 0.012, 0.24, std(0x3a3d46, 0.85, 0.02), -0.62, surf + 0.006, -0.02);
      pad.rotation.y = -0.08;
    }
    if (i % 3 === 1){
      var glass = new T.Mesh(new T.CylinderGeometry(0.033, 0.028, 0.11, 12), std(0xdfe7ea, 0.25, 0.1));
      glass.position.set(-0.42, surf + 0.055, 0.24); glass.castShadow = true; g.add(glass);
    }
    var potG = new T.Group(); potG.position.set(-0.8, topY + 0.03, -0.16); g.add(potG);
    potG.add(new T.Mesh(new T.CylinderGeometry(0.065, 0.05, 0.09, 12), std(0x2a2320, 0.8, 0.05)));
    var leafM = std(0x2f5a3a, 0.8, 0.02);
    [[0,0.12,0,0.1],[0.06,0.09,0.04,0.07],[-0.05,0.1,-0.03,0.07]].forEach(function(p){
      var l = new T.Mesh(new T.SphereGeometry(p[3], 9, 7), leafM);
      l.position.set(p[0], p[1], p[2]); l.scale.set(1, 0.8, 1); l.castShadow = true; potG.add(l);
    });
    if (i % 3 === 0){
      for (var b=0;b<3;b++){
        var bk = box(0.18, 0.03, 0.13, std([0x8c1a24,0x3a3a44,0x6b6b74][b], 0.85, 0.02), 0.78, surf + 0.015 + b*0.03, -0.14);
        bk.rotation.y = (b-1)*0.09;
      }
    }
    if (i % 4 === 2){
      var phone = box(0.06, 0.008, 0.12, std(0x0d0d12, 0.3, 0.4), 0.55, topY + 0.015, 0.28);
      phone.rotation.y = -0.3;
    }

    /* chair */
    var seatZ = (v === 5) ? 1.06 : 0.42;
    if (!standing){
      var chair = new T.Group(); chair.position.set(0, 0, seatZ); g.add(chair);
      var cc = std(CHAIRCOL[i % CHAIRCOL.length], 0.85, 0.05);
      var cb = new T.Mesh(new T.CylinderGeometry(0.2,0.2,0.03,16), dark); cb.position.y = 0.035; chair.add(cb);
      for (var s5=0;s5<5;s5++){
        var ang = s5*Math.PI*2/5;
        var spk = new T.Mesh(new T.BoxGeometry(0.34,0.025,0.045), dark);
        spk.position.set(Math.cos(ang)*0.16, 0.035, Math.sin(ang)*0.16);
        spk.rotation.y = -ang; chair.add(spk);
      }
      var col2 = new T.Mesh(new T.CylinderGeometry(0.032,0.032,0.54,10), metal); col2.position.y = 0.33; chair.add(col2);
      var seat = new T.Mesh(new T.BoxGeometry(0.44,0.055,0.4), cc); seat.position.y = 0.70; seat.castShadow = true; chair.add(seat);
      var back = new T.Mesh(new T.BoxGeometry(0.34,0.36,0.055), cc); back.position.set(0,0.895,0.19); back.rotation.x = -0.08; back.rotation.x = -0.09; back.castShadow = true; chair.add(back);
      var rail = new T.Mesh(new T.BoxGeometry(0.34,0.035,0.055), cc); rail.position.set(0,1.07,0.215); rail.rotation.x = -0.08; rail.rotation.x = -0.09; rail.castShadow = true; chair.add(rail);
      [-1, 1].forEach(function(sd){
        var wing = new T.Mesh(new T.BoxGeometry(0.16,0.5,0.055), cc);
        wing.position.set(sd*0.19, 0.9, 0.215); wing.rotation.set(-0.09, -sd*0.42, 0); wing.castShadow = true; chair.add(wing);
      });
      var lip = new T.Mesh(new T.BoxGeometry(0.52,0.05,0.07), cc); lip.position.set(0,0.72,-0.24); lip.castShadow = true; chair.add(lip);
      [-0.28,0.28].forEach(function(x){ var ar = new T.Mesh(new T.BoxGeometry(0.05,0.05,0.3), dark); ar.position.set(x,0.80,0.04); chair.add(ar); });
    }

    /* person */
    var pp = makePerson(i, standing);
    pp.group.position.set(0, 0, standing ? 0.4 : seatZ);
    if (standing) pp.group.rotation.y = Math.PI;
    g.add(pp.group);

    var shW = (v === 5) ? 2.9 : dW + 0.7, shD = (v === 5) ? 2.9 : dD + 1.1;
    var sh = new T.Mesh(new T.PlaneGeometry(shW, shD), new T.MeshBasicMaterial({map:shadowTex(), transparent:true, depthWrite:false, opacity:0.62}));
    sh.rotation.x = -Math.PI/2; sh.position.y = 0.012; sh.position.z = (v === 5) ? 0.45 : 0.35;
    g.add(sh);

    mergeStatic(g, function(o){ return !!o.userData.screen; });
    return {group:g, screens:screens, person:pp.P, topY:topY, standing:standing};
  }

  /* ---------- room ---------- */

  /* collapse static meshes that share a finish into one vertex-coloured mesh (draw-call reduction) */
  var MAT_BUCKETS = null;
  function bucketMats(){
    if (!MAT_BUCKETS) MAT_BUCKETS = {
      matte: std(0xffffff, 0.85, 0.05, {vertexColors:true}),
      satin: std(0xffffff, 0.58, 0.05, {vertexColors:true}),
      metal: std(0xffffff, 0.35, 0.85, {vertexColors:true})
    };
    return MAT_BUCKETS;
  }

  function mergeStatic(root, skip){
    root.updateMatrixWorld(true);
    var inv = new T.Matrix4().copy(root.matrixWorld).invert();
    var list = [];
    root.traverse(function(o){
      if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material)) return;
      var m = o.material;
      if (!m || m.map || m.transparent || m.isMeshBasicMaterial || m.side === T.DoubleSide) return;
      if (skip && skip(o)) return;
      list.push(o);
    });
    var buckets = {}, order = [];
    for (var i=0;i<list.length;i++){
      var o = list[i], m = o.material;
      var fin = (m.metalness >= 0.5) ? "metal" : (m.roughness < 0.7 ? "satin" : "matte");
      /* keep shadow casters apart: the ceiling must not swallow the key light */
      var key = fin + (o.castShadow ? "|c" : "|n");
      if (!buckets[key]) { buckets[key] = []; order.push(key); }
      buckets[key].push(o);
    }
    var mats = bucketMats(), dead = [];
    for (var k=0;k<order.length;k++){
      var items = buckets[order[k]];
      if (items.length < 2) continue;
      var parts = [], total = 0;
      for (var j=0;j<items.length;j++){
        var src = items[j];
        var g2 = src.geometry.index ? src.geometry.toNonIndexed() : src.geometry.clone();
        g2.applyMatrix4(new T.Matrix4().copy(inv).multiply(src.matrixWorld));
        parts.push({g:g2, c:src.material.color});
        total += g2.attributes.position.count;
      }
      var pos = new Float32Array(total*3), nor = new Float32Array(total*3), col = new Float32Array(total*3);
      var off = 0;
      for (var j2=0;j2<parts.length;j2++){
        var gg = parts[j2].g, cc = parts[j2].c, n = gg.attributes.position.count;
        pos.set(gg.attributes.position.array, off*3);
        if (gg.attributes.normal) nor.set(gg.attributes.normal.array, off*3);
        for (var v=0; v<n; v++){
          col[(off+v)*3] = cc.r; col[(off+v)*3+1] = cc.g; col[(off+v)*3+2] = cc.b;
        }
        off += n;
        gg.dispose();
      }
      var merged = new T.BufferGeometry();
      merged.setAttribute('position', new T.BufferAttribute(pos, 3));
      merged.setAttribute('normal', new T.BufferAttribute(nor, 3));
      merged.setAttribute('color', new T.BufferAttribute(col, 3));
      var mm = new T.Mesh(merged, mats[order[k].split("|")[0]]);
      mm.castShadow = order[k].indexOf("|c") > 0; mm.receiveShadow = true;
      for (var j3=0;j3<items.length;j3++){
        var it = items[j3];
        if (it.parent) it.parent.remove(it);
        if (it.geometry && it.geometry.dispose) it.geometry.dispose();
        if (it.material) dead.push(it.material);
      }
      root.add(mm);
    }
    /* release source materials nothing else still uses */
    if (dead.length){
      var top = root; while (top.parent) top = top.parent;
      var used = {};
      top.traverse(function(o){
        var m = o.material;
        if (!m) return;
        (Array.isArray(m) ? m : [m]).forEach(function(mm){ used[mm.uuid] = 1; });
      });
      for (var d=0;d<dead.length;d++){
        var dm = dead[d];
        if (!used[dm.uuid] && dm.dispose) dm.dispose();
      }
    }
  }

  function buildRoom(scene, narrow, roomW, roomD){
    var g = new T.Group(); scene.add(g);
    var W = roomW || 18, D = roomD || 12.4, H = 2.5;
    /* dollhouse room: the walls stop at H. On a phone they used to double in height, which
       turned the office into a deep pit with the desks down at the bottom of it. Each wall
       now lives in its own group and hides the moment the camera crosses to its outside,
       so no wall can ever stand between the camera and a desk, from any angle. */
    var wallH = H;

    var ft = floorTex(); ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set(5,4);
    var floor = new T.Mesh(new T.PlaneGeometry(W, D), std(0xf2f3f6, 0.9, 0.03, {map:ft}));
    floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; g.add(floor);

    var ceil = new T.Mesh(new T.PlaneGeometry(W,D), std(0x24252d, 0.95, 0.04));
    ceil.rotation.x = Math.PI/2; ceil.position.y = H; g.add(ceil);

    /* warm pools of light baked on the floor. The ceiling fixtures are gone: with the room
       open at the top they read as planks floating in the dark. */
    var roomGlow = glowTex();
    for (var px = -1; px <= 1; px += 2){
      for (var pz = 0; pz < 2; pz++){
        var pl = new T.Mesh(new T.PlaneGeometry(3.6, 3.6), new T.MeshBasicMaterial({map:roomGlow, color:0xffd9b8, transparent:true, opacity:0.20, depthWrite:false, blending:T.AdditiveBlending}));
        pl.rotation.x = -Math.PI/2; pl.position.set(px * W * 0.2, 0.016, -D * 0.26 + pz * D * 0.5); g.add(pl);
      }
    }

    var wallMat = std(0x191a20, 0.9, 0.04);
    var wallMat2 = std(0x14151a, 0.92, 0.04);
    var skirtMat = std(0x2b2d36, 0.6, 0.15);

    function wgroup(){ var wg = new T.Group(); g.add(wg); return wg; }
    function wbox(root, w,h,d, x,y,z, mat){
      var m = new T.Mesh(new T.BoxGeometry(w,h,d), mat || wallMat);
      m.position.set(x,y,z); m.receiveShadow = true; root.add(m); return m;
    }
    var backG = wgroup(), leftG = wgroup(), rightG = wgroup();

    /* back wall with a window 0.85..1.75, kept inside the new height */
    var winB = 0.85, winT = 1.75, winH = winT - winB, winY = (winB + winT)/2;
    wbox(backG, 4.5, wallH, 0.28, -6.75, wallH/2, -D/2, wallMat);
    wbox(backG, 4.5, wallH, 0.28, 6.75, wallH/2, -D/2, wallMat);
    wbox(backG, 9.0, winB, 0.28, 0, winB/2, -D/2, wallMat2);
    wbox(backG, 9.0, wallH - winT, 0.28, 0, (wallH + winT)/2, -D/2, wallMat2);
    /* side walls */
    wbox(leftG, 0.28, wallH, D, -W/2, wallH/2, 0, wallMat);
    wbox(rightG, 0.28, wallH, D, W/2, wallH/2, 0, wallMat);
    /* skirting: grounds the walls against the floor */
    wbox(backG, W - 0.1, 0.16, 0.05, 0, 0.08, -D/2 + 0.165, skirtMat);
    wbox(leftG, 0.05, 0.16, D - 0.1, -W/2 + 0.165, 0.08, 0, skirtMat);
    wbox(rightG, 0.05, 0.16, D - 0.1, W/2 - 0.165, 0.08, 0, skirtMat);

    var city = new T.Mesh(new T.PlaneGeometry(8.9, winH - 0.04), new T.MeshBasicMaterial({map:cityTex(), toneMapped:false}));
    city.position.set(0, winY, -D/2 + 0.15); backG.add(city);
    var glass = new T.Mesh(new T.PlaneGeometry(9.0, winH), new T.MeshBasicMaterial({color:0x9fc4e0, transparent:true, opacity:0.06}));
    glass.position.set(0, winY, -D/2 + 0.19); backG.add(glass);
    for (var mx = -2; mx <= 2; mx++){
      var mull = new T.Mesh(new T.BoxGeometry(0.05, winH, 0.09), std(0x24252b, 0.5, 0.6));
      mull.position.set(mx*1.78, winY, -D/2 + 0.18); backG.add(mull);
    }
    wbox(backG, 9.0, 0.07, 0.32, 0, winB, -D/2 + 0.02, std(0x2c2d34, 0.6, 0.3));
    wbox(backG, 9.0, 0.06, 0.3, 0, winT, -D/2 + 0.02, std(0x2c2d34, 0.6, 0.3));

    var led = new T.MeshBasicMaterial({color:0xc8152a, toneMapped:false});
    var l1 = new T.Mesh(new T.BoxGeometry(9.0, 0.04, 0.04), led); l1.position.set(0, 1.84, -D/2 + 0.17); backG.add(l1);
    /* single red accent above the window; the room-wide neon frame read as a racetrack */

    var signTex = cv(1024,256,function(x,w,h){
      x.clearRect(0,0,w,h);
      x.fillStyle = "#f4f4f6"; x.font = "700 132px Tahoma, Arial"; x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText("الوكالة", w/2, h/2 - 8);
      x.fillStyle = "#e01b2b"; x.fillRect(w/2 - 150, h/2 + 62, 300, 9);
    });
    var sign = new T.Mesh(new T.PlaneGeometry(2.5, 0.62), new T.MeshBasicMaterial({map:signTex, transparent:true, toneMapped:false}));
    sign.position.set(0, 2.16, -D/2 + 0.17); backG.add(sign);

    /* left wall: shelves, whiteboard, poster, clock */
    var shelfMat = std(0x27282f, 0.7, 0.25);
    function shelfRow(y, z0, len){
      var sh = new T.Mesh(new T.BoxGeometry(0.34, 0.06, len), shelfMat);
      sh.position.set(-W/2 + 0.22, y, z0); sh.castShadow = true; leftG.add(sh);
      var n = Math.floor(len / 0.28);
      for (var i=0;i<n;i++){
        var bh = 0.18 + (i%3)*0.04;
        var bk = new T.Mesh(new T.BoxGeometry(0.2, bh, 0.2), std([0x8c1a24,0x3a3a44,0x6b6b74,0x9a7b3a][i%4], 0.85, 0.03));
        bk.position.set(-W/2 + 0.24, y + 0.03 + bh/2, z0 - len/2 + 0.2 + i*0.28);
        bk.castShadow = true; leftG.add(bk);
      }
    }
    var shelfZ = -D/2 + 2.4;
    shelfRow(1.12, shelfZ, 3.0);
    shelfRow(1.60, shelfZ, 3.0);
    shelfRow(1.12, shelfZ + 3.6, 1.8);

    var wbf = new T.Mesh(new T.BoxGeometry(0.08, 1.02, 2.1), std(0x27282f, 0.6, 0.4));
    wbf.position.set(-W/2 + 0.17, 1.28, D/2 - 3.6); leftG.add(wbf);
    var wb = new T.Mesh(new T.BoxGeometry(0.04, 0.92, 1.98), std(0xc7cad2, 0.92, 0.02));
    wb.position.set(-W/2 + 0.22, 1.28, D/2 - 3.6); leftG.add(wb);
    for (var li=0; li<5; li++){
      var line = new T.Mesh(new T.BoxGeometry(0.012, 0.035, 1.35 - li*0.14), new T.MeshBasicMaterial({color: li===0?0xd0202f:0x8f9098, toneMapped:false}));
      line.position.set(-W/2 + 0.245, 1.62 - li*0.16, D/2 - 3.6 + (li%2 ? 0.14 : -0.05));
      leftG.add(line);
    }
    var poster = new T.Mesh(new T.PlaneGeometry(0.75, 1.1), new T.MeshBasicMaterial({map:posterTex(), toneMapped:false}));
    poster.rotation.y = Math.PI/2; poster.position.set(-W/2 + 0.18, 1.32, -0.2); leftG.add(poster);

    var clock = new T.Group(); clock.position.set(-W/2 + 0.19, 2.08, D/2 - 1.3); clock.rotation.y = Math.PI/2; leftG.add(clock);
    var rim2 = new T.Mesh(new T.CylinderGeometry(0.2,0.2,0.045,24), std(0x27282f, 0.5, 0.5)); rim2.rotation.x = Math.PI/2; clock.add(rim2);
    var face = new T.Mesh(new T.CircleGeometry(0.175, 24), std(0xf0efe9, 0.8, 0)); face.position.z = 0.028; clock.add(face);
    var hh = new T.Mesh(new T.BoxGeometry(0.018, 0.09, 0.01), std(0x111114, 0.6, 0)); hh.position.set(0, 0.04, 0.036); clock.add(hh);
    var mm = new T.Mesh(new T.BoxGeometry(0.013, 0.14, 0.01), std(0xd0202f, 0.6, 0)); mm.position.set(0.025, 0.06, 0.04); mm.rotation.z = -0.9; clock.add(mm);

    /* right wall: art + plants */
    var art = new T.Mesh(new T.PlaneGeometry(1.35, 0.9), new T.MeshBasicMaterial({map:posterTex(), toneMapped:false}));
    art.rotation.y = -Math.PI/2; art.position.set(W/2 - 0.18, 1.42, D/2 - 3.2); rightG.add(art);

    function plant(x, z, s){
      var pg = new T.Group(); pg.position.set(x, 0, z); pg.scale.setScalar(s || 1);
      var pot = new T.Mesh(new T.CylinderGeometry(0.26, 0.2, 0.38, 16), std(0x2a2320, 0.8, 0.06));
      pot.position.y = 0.19; pot.castShadow = true; pot.receiveShadow = true; pg.add(pot);
      var trunk = new T.Mesh(new T.CylinderGeometry(0.03,0.045,0.62,8), std(0x3a2a1e, 0.9, 0.02)); trunk.position.y = 0.66; pg.add(trunk);
      var lm = std(0x2f5f3f, 0.82, 0.02), lm2 = std(0x3f7a4f, 0.82, 0.02);
      [[0,1.12,0,0.38],[0.27,1.0,0.12,0.26],[-0.25,1.04,-0.14,0.27],[0.08,1.34,-0.15,0.22],[-0.12,1.26,0.18,0.21]].forEach(function(p,k){
        var l = new T.Mesh(new T.SphereGeometry(p[3], 12, 9), k%2 ? lm2 : lm);
        l.position.set(p[0], p[1], p[2]); l.scale.set(1.1, 0.72, 1.1); l.castShadow = true; pg.add(l);
      });
      g.add(pg); return pg;
    }
    plant(-W/2 + 1.1, -D/2 + 1.1, 0.95);
    plant(W/2 - 1.1, -D/2 + 1.1, 0.9);
    plant(-W/2 + 1.1, D/2 - 1.1, 1.0);
    plant(W/2 - 1.1, D/2 - 1.1, 0.85);

    /* console under the window */
    var cons = new T.Mesh(new T.BoxGeometry(1.9, 0.06, 0.55), std(0x8a6a4a, 0.6, 0.05));
    var consZ = -D/2 + 0.55;
    cons.position.set(0, 0.74, consZ); cons.castShadow = true; g.add(cons);
    [-0.8, 0.8].forEach(function(x){ var leg = new T.Mesh(new T.BoxGeometry(0.05,0.74,0.05), std(0x27282f,0.5,0.6)); leg.position.set(x,0.37,consZ); g.add(leg); });
    var cpot = new T.Mesh(new T.CylinderGeometry(0.1,0.085,0.17,12), std(0xb87a5c,0.7,0.05));
    cpot.position.set(-0.55, 0.86, consZ); g.add(cpot);
    var cleaf = new T.Mesh(new T.SphereGeometry(0.17,12,9), std(0x2f5f3f,0.8,0.02));
    cleaf.scale.set(1,0.8,1); cleaf.position.set(-0.55, 1.02, consZ); g.add(cleaf);
    var books2 = new T.Mesh(new T.BoxGeometry(0.5, 0.12, 0.3), std(0x8c1a24, 0.85, 0.03));
    books2.position.set(0.45, 0.83, consZ); g.add(books2);

    /* coffee corner, right back */
    var ct = new T.Group(); ct.position.set(W/2 - 2.4, 0, -D/2 + 2.5); g.add(ct);
    var ctop = new T.Mesh(new T.CylinderGeometry(0.62,0.62,0.05,24), std(0x3a3d46, 0.5, 0.3)); ctop.position.y = 0.72; ctop.castShadow = true; ct.add(ctop);
    var ccol = new T.Mesh(new T.CylinderGeometry(0.06,0.06,0.72,10), std(0x27282f,0.5,0.6)); ccol.position.y = 0.36; ct.add(ccol);
    var cfoot = new T.Mesh(new T.CylinderGeometry(0.26,0.26,0.03,16), std(0x27282f,0.5,0.6)); cfoot.position.y = 0.02; ct.add(cfoot);
    var cmug = new T.Mesh(new T.CylinderGeometry(0.04,0.035,0.09,12), std(0xf0eee8,0.5,0.05)); cmug.position.set(0.2,0.79,0.1); ct.add(cmug);
    var cpot2 = new T.Mesh(new T.CylinderGeometry(0.06,0.05,0.08,10), std(0xd0202f,0.5,0.05)); cpot2.position.set(-0.18,0.79,-0.05); ct.add(cpot2);

    var rt = rugTex();
    var rug = new T.Mesh(new T.PlaneGeometry(Math.min(W - 3.6, 16.5), Math.min(D - 3.4, 13.0)), new T.MeshStandardMaterial({map:rt, roughness:0.95, metalness:0.0}));
    rug.rotation.x = -Math.PI/2; rug.position.set(0, 0.011, 0.4); rug.receiveShadow = true; g.add(rug);


    /* ---------- the gallery: framed paintings and marble busts ---------- */
    /* every canvas is drawn once on a 2D canvas and reused, so the art costs no network
       request and almost nothing on the GPU */
    var ART = {};
    function artTex(kind){
      if (ART[kind]) return ART[kind];
      var t;
      if (kind === "portrait"){
        t = cv(300, 380, function(x,w,h){
          var bg = x.createLinearGradient(0,0,w,h);
          bg.addColorStop(0,"#2c2a1f"); bg.addColorStop(0.55,"#3b3626"); bg.addColorStop(1,"#1b1912");
          x.fillStyle = bg; x.fillRect(0,0,w,h);
          x.fillStyle = "rgba(108,120,110,0.5)";
          x.beginPath(); x.moveTo(0,h*0.5); x.lineTo(w*0.3,h*0.4); x.lineTo(w*0.6,h*0.5); x.lineTo(w,h*0.44); x.lineTo(w,h*0.66); x.lineTo(0,h*0.66); x.fill();
          x.fillStyle = "rgba(62,74,70,0.55)";
          x.beginPath(); x.moveTo(0,h*0.62); x.lineTo(w*0.42,h*0.56); x.lineTo(w,h*0.62); x.lineTo(w,h*0.7); x.lineTo(0,h*0.7); x.fill();
          x.fillStyle = "#241d18";
          x.beginPath(); x.moveTo(w*0.12,h); x.quadraticCurveTo(w*0.18,h*0.6,w*0.42,h*0.56);
          x.lineTo(w*0.6,h*0.56); x.quadraticCurveTo(w*0.86,h*0.62,w*0.9,h); x.closePath(); x.fill();
          x.fillStyle = "#3a2e23";
          x.beginPath(); x.moveTo(w*0.22,h); x.quadraticCurveTo(w*0.3,h*0.72,w*0.5,h*0.7);
          x.quadraticCurveTo(w*0.7,h*0.72,w*0.78,h); x.closePath(); x.fill();
          x.fillStyle = "#8a6a4d";
          x.beginPath(); x.ellipse(w*0.5,h*0.42,w*0.14,h*0.14,0,0,Math.PI*2); x.fill();
          x.fillStyle = "#b08a64";
          x.beginPath(); x.ellipse(w*0.5,h*0.445,w*0.115,h*0.12,0,0,Math.PI*2); x.fill();
          x.fillStyle = "#20160f";
          x.beginPath(); x.ellipse(w*0.5,h*0.33,w*0.165,h*0.115,0,Math.PI,Math.PI*2); x.fill();
          x.beginPath(); x.ellipse(w*0.33,h*0.45,w*0.052,h*0.17,0,0,Math.PI*2); x.fill();
          x.beginPath(); x.ellipse(w*0.67,h*0.45,w*0.052,h*0.17,0,0,Math.PI*2); x.fill();
          x.fillStyle = "rgba(32,22,15,0.9)";
          x.beginPath(); x.ellipse(w*0.445,h*0.425,w*0.017,h*0.011,0,0,Math.PI*2); x.fill();
          x.beginPath(); x.ellipse(w*0.555,h*0.425,w*0.017,h*0.011,0,0,Math.PI*2); x.fill();
          x.strokeStyle = "rgba(74,44,32,0.75)"; x.lineWidth = 1.6;
          x.beginPath(); x.moveTo(w*0.463,h*0.5); x.quadraticCurveTo(w*0.5,h*0.515,w*0.537,h*0.5); x.stroke();
          x.fillStyle = "#b08a64";
          x.beginPath(); x.ellipse(w*0.44,h*0.735,w*0.062,h*0.036,-0.2,0,Math.PI*2); x.fill();
          x.beginPath(); x.ellipse(w*0.56,h*0.745,w*0.062,h*0.036,0.2,0,Math.PI*2); x.fill();
          var vg = x.createRadialGradient(w*0.5,h*0.45,w*0.08,w*0.5,h*0.5,w*0.78);
          vg.addColorStop(0,"rgba(255,226,170,0.12)"); vg.addColorStop(1,"rgba(16,12,8,0.6)");
          x.fillStyle = vg; x.fillRect(0,0,w,h);
        });
      } else if (kind === "landscape"){
        t = cv(340, 260, function(x,w,h){
          var sky = x.createLinearGradient(0,0,0,h*0.72);
          sky.addColorStop(0,"#1d2a3c"); sky.addColorStop(0.55,"#4a6076"); sky.addColorStop(1,"#c98f63");
          x.fillStyle = sky; x.fillRect(0,0,w,h);
          x.fillStyle = "rgba(255,206,140,0.85)";
          x.beginPath(); x.arc(w*0.7,h*0.36,18,0,Math.PI*2); x.fill();
          x.fillStyle = "#2a3a3c";
          x.beginPath(); x.moveTo(0,h*0.62); x.lineTo(w*0.22,h*0.44); x.lineTo(w*0.44,h*0.6); x.lineTo(w*0.66,h*0.42); x.lineTo(w,h*0.6); x.lineTo(w,h*0.75); x.lineTo(0,h*0.75); x.fill();
          x.fillStyle = "#16211f";
          x.beginPath(); x.moveTo(0,h*0.72); x.lineTo(w*0.3,h*0.62); x.lineTo(w*0.62,h*0.7); x.lineTo(w,h*0.63); x.lineTo(w,h); x.lineTo(0,h); x.fill();
          x.fillStyle = "rgba(150,190,205,0.55)"; x.fillRect(0,h*0.78,w,h*0.22);
          x.strokeStyle = "rgba(220,235,240,0.28)"; x.lineWidth = 1.4;
          for (var i=0;i<7;i++){ var yy = h*0.8 + i*7; x.beginPath(); x.moveTo(w*0.1+i*3, yy); x.lineTo(w*0.62-i*4, yy+1.5); x.stroke(); }
          x.fillStyle = "#0e1a16";
          [0.14,0.2,0.26].forEach(function(fx,k){ var hh = 46-k*8; x.beginPath(); x.ellipse(w*fx, h*0.72-hh/2, 4.5, hh/2, 0,0,Math.PI*2); x.fill(); });
        });
      } else if (kind === "abstract"){
        t = cv(320, 320, function(x,w,h){
          x.fillStyle = "#efe9dc"; x.fillRect(0,0,w,h);
          x.fillStyle = "#c8152a"; x.fillRect(0,0,w,h*0.42);
          x.fillStyle = "#141418"; x.beginPath(); x.moveTo(w*0.1,h*0.52); x.lineTo(w*0.9,h*0.52); x.lineTo(w*0.72,h*0.94); x.lineTo(w*0.28,h*0.94); x.closePath(); x.fill();
          x.strokeStyle = "#c8152a"; x.lineWidth = 9;
          x.beginPath(); x.arc(w*0.5,h*0.62,w*0.2,Math.PI*0.1,Math.PI*0.9); x.stroke();
          x.fillStyle = "rgba(20,20,24,0.9)"; x.beginPath(); x.arc(w*0.5,h*0.2,w*0.075,0,Math.PI*2); x.fill();
        });
      } else {
        t = cv(320, 260, function(x,w,h){
          x.fillStyle = "#221c17"; x.fillRect(0,0,w,h);
          x.fillStyle = "#3a2f26"; x.fillRect(0,h*0.62,w,h*0.38);
          x.fillStyle = "#5c4632"; x.beginPath(); x.ellipse(w*0.5,h*0.63,w*0.3,h*0.06,0,0,Math.PI*2); x.fill();
          x.fillStyle = "#8c1a24"; x.beginPath(); x.ellipse(w*0.5,h*0.45,w*0.14,h*0.17,0,0,Math.PI*2); x.fill();
          x.fillStyle = "#c8152a"; x.beginPath(); x.ellipse(w*0.5,h*0.42,w*0.1,h*0.13,0,0,Math.PI*2); x.fill();
          x.fillStyle = "#d9a13a"; x.beginPath(); x.arc(w*0.36,h*0.62,13,0,Math.PI*2); x.fill();
          x.beginPath(); x.arc(w*0.64,h*0.62,12,0,Math.PI*2); x.fill();
          x.fillStyle = "#6d7a4a"; x.beginPath(); x.ellipse(w*0.26,h*0.5,9,20,-0.4,0,Math.PI*2); x.fill();
          x.beginPath(); x.ellipse(w*0.75,h*0.48,8,18,0.4,0,Math.PI*2); x.fill();
        });
      }
      ART[kind] = t; return t;
    }

    var frameMat = std(0x6d4a28, 0.5, 0.45), frameMat2 = std(0x2a2b31, 0.55, 0.5);
    function painting(kind, w, h, x, y, z, ry, gold){
      var fg = new T.Group(); fg.position.set(x, y, z); fg.rotation.y = ry || 0;
      var fr = new T.Mesh(new T.BoxGeometry(w + 0.13, h + 0.13, 0.06), gold ? frameMat : frameMat2);
      fr.castShadow = true; fg.add(fr);
      var inner = new T.Mesh(new T.PlaneGeometry(w + 0.04, h + 0.04), std(0x0e0e12, 0.8, 0.1));
      inner.position.z = 0.033; fg.add(inner);
      var canv = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map:artTex(kind), toneMapped:false}));
      canv.position.z = 0.037; fg.add(canv);
      g.add(fg); return fg;
    }

    /* back wall, either side of the window */
    var backZ = -D/2 + 0.19;
    painting("portrait", 1.24, 1.62, -6.85, 1.42, backZ, 0, true);
    painting("landscape", 1.28, 0.98, -5.28, 1.6, backZ, 0, true);
    painting("abstract", 1.18, 1.18, 5.32, 1.5, backZ, 0, true);
    painting("still", 1.3, 1.02, 6.95, 1.55, backZ, 0, true);
    /* side walls */
    painting("landscape", 1.55, 1.15, -W/2 + 0.2, 1.5, -D/2 + 6.2, Math.PI/2, true);
    painting("abstract", 1.2, 1.2, -W/2 + 0.2, 1.45, -D/2 + 8.7, Math.PI/2, true);
    painting("portrait", 1.0, 1.3, W/2 - 0.2, 1.5, -D/2 + 5.4, -Math.PI/2, true);
    painting("still", 1.25, 1.0, W/2 - 0.2, 1.45, -D/2 + 8.5, -Math.PI/2, true);

    /* marble busts on plinths, standing clear of the desks along the front of the room */
    var marble = std(0xe9e7e0, 0.42, 0.06), marble2 = std(0xd9d6cd, 0.45, 0.06);
    var plinthMat = std(0x1b1c22, 0.72, 0.08), plinthCap = std(0x27282f, 0.6, 0.14);
    function bust(x, z, s, ry){
      var bg = new T.Group(); bg.position.set(x, 0, z); bg.rotation.y = ry || 0; bg.scale.setScalar(s || 1);
      var pl = new T.Mesh(new T.BoxGeometry(0.6, 1.02, 0.6), plinthMat);
      pl.position.y = 0.51; pl.castShadow = true; pl.receiveShadow = true; bg.add(pl);
      var cap = new T.Mesh(new T.BoxGeometry(0.7, 0.06, 0.7), plinthCap);
      cap.position.y = 1.05; cap.castShadow = true; bg.add(cap);
      var sh = new T.Mesh(new T.SphereGeometry(0.26, 16, 12), marble);
      sh.scale.set(1, 0.42, 0.62); sh.position.y = 1.2; sh.castShadow = true; bg.add(sh);
      var chest = new T.Mesh(new T.CylinderGeometry(0.17, 0.24, 0.34, 16), marble);
      chest.position.y = 1.32; chest.castShadow = true; bg.add(chest);
      var neck = new T.Mesh(new T.CylinderGeometry(0.065, 0.085, 0.16, 12), marble);
      neck.position.y = 1.53; bg.add(neck);
      var head = new T.Mesh(new T.SphereGeometry(0.145, 18, 14), marble);
      head.scale.set(1, 1.16, 0.96); head.position.y = 1.7; head.castShadow = true; bg.add(head);
      var hair = new T.Mesh(new T.SphereGeometry(0.15, 16, 12), marble2);
      hair.scale.set(1.03, 0.82, 1.03); hair.position.set(0, 1.75, -0.02); bg.add(hair);
      var nose = new T.Mesh(new T.ConeGeometry(0.028, 0.07, 8), marble);
      nose.rotation.x = Math.PI/2; nose.position.set(0, 1.69, 0.135); bg.add(nose);
      g.add(bg); return bg;
    }
    bust(-W/2 + 2.6, D/2 - 1.5, 1.0, 0.5);
    bust(W/2 - 2.6, D/2 - 1.5, 1.0, -0.5);
    bust(-W/2 + 4.4, -D/2 + 1.6, 0.95, 1.4);
    /* one standing figure on a low plinth, centre front, so the room has a focal point */
    (function(){
      var fg = new T.Group(); fg.position.set(W/2 - 4.6, 0, D/2 - 2.2); fg.rotation.y = -0.7; g.add(fg);
      var base = new T.Mesh(new T.BoxGeometry(0.66, 0.22, 0.66), plinthCap);
      base.position.y = 0.11; base.castShadow = true; base.receiveShadow = true; fg.add(base);
      var legs = new T.Mesh(new T.CylinderGeometry(0.1, 0.15, 0.72, 14), marble);
      legs.position.y = 0.58; legs.castShadow = true; fg.add(legs);
      var torso = new T.Mesh(new T.CylinderGeometry(0.15, 0.12, 0.52, 14), marble);
      torso.position.y = 1.18; torso.castShadow = true; fg.add(torso);
      var arms = new T.Mesh(new T.BoxGeometry(0.42, 0.08, 0.1), marble);
      arms.position.y = 1.32; fg.add(arms);
      var hd = new T.Mesh(new T.SphereGeometry(0.11, 16, 12), marble);
      hd.position.y = 1.56; hd.castShadow = true; fg.add(hd);
    })();

    /* each wall group is merged on its own and kept out of the room-wide merge, so hiding a
       wall takes its shelves, window and pictures with it */
    var skipDeco = function(o){ return o.material.transparent === true || o.material.isMeshBasicMaterial; };
    [backG, leftG, rightG].forEach(function(wg){
      mergeStatic(wg, skipDeco);
      wg.traverse(function(o){ if (o.isMesh) o.userData.wall = true; });
    });
    mergeStatic(g, function(o){ return o.userData.wall || skipDeco(o); });
    return {group:g, walls:{back:backG, left:leftG, right:rightG}, W:W, D:D, H:H};
  }
  function setLabel(el, name, on){
    el.className = "lbl" + (on ? " on" : "");
    el.textContent = "";
    var dot = document.createElement("span"); dot.className = "ld";
    el.appendChild(dot);
    el.appendChild(document.createTextNode(name == null ? "" : String(name)));
    el._w = el.offsetWidth || 90;
  }

  /* ---------- build ---------- */
  function build(opt){
    var canvas = opt.canvas;
    if (!T) return null;
    var small = Math.min(window.innerWidth, window.innerHeight) < 560;
    var renderer;
    try {
      renderer = new T.WebGLRenderer({canvas:canvas, antialias:true, alpha:false, powerPreference:"high-performance"});
    } catch(e){ return null; }
    if (!renderer.getContext()) return null;
    var rafId = 0, running = true, disposed = false;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.0 : 1.5));
    if ("outputEncoding" in renderer && T.sRGBEncoding) renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;

    var scene = new T.Scene(); window.__dbg = {renderer:renderer, scene:scene};
    try {
      TEX_MIP = !!(renderer.capabilities && renderer.capabilities.isWebGL2);
      TEX_ANISO = Math.min(4, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 1);
    } catch(e){ TEX_MIP = false; TEX_ANISO = 1; }
    scene.background = new T.Color(0x07070b);
    scene.fog = new T.Fog(0x07070b, 26, 60);
    var camera = new T.PerspectiveCamera(44, 1, 0.1, 160);

    /* GPU-only render target: three cannot re-upload it after a context loss, so it is rebuilt */
    function makeEnv(){
      try {
        var ec = document.createElement("canvas"); ec.width = 64; ec.height = 32;
        var ex = ec.getContext("2d");
        var gr = ex.createLinearGradient(0,0,0,32);
        gr.addColorStop(0,"#14171e"); gr.addColorStop(0.55,"#0c0c11"); gr.addColorStop(1,"#1c080c");
        ex.fillStyle = gr; ex.fillRect(0,0,64,32);
        var envTex = new T.CanvasTexture(ec);
        envTex.mapping = T.EquirectangularReflectionMapping;
        var pmrem = new T.PMREMGenerator(renderer);
        scene.environment = pmrem.fromEquirectangular(envTex).texture;
        envTex.dispose(); pmrem.dispose();
      } catch(e){}
    }
    makeEnv();

    scene.add(new T.HemisphereLight(0x6d7f9c, 0x0b0507, 0.34));
    scene.add(new T.AmbientLight(0xffffff, 0.07));
    var key = new T.DirectionalLight(0xffeedd, 1.0);
    key.position.set(9, 15, 11);
    key.castShadow = true;
    key.shadow.mapSize.set(small ? 768 : 1536, small ? 768 : 1536);
    key.shadow.camera.left = -16; key.shadow.camera.right = 16;
    key.shadow.camera.top = 16; key.shadow.camera.bottom = -16;
    key.shadow.camera.near = 1; key.shadow.camera.far = 50;
    key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02;
    scene.add(key);

    var narrowRoom = (window.innerWidth / Math.max(1, window.innerHeight)) < 0.85;

    /* the floor is not a fixed list of seats: it lays itself out for however many agents
       are at work, so a brand-new task appears on its own with its own desk */
    var agents = opt.agents || [];
    var NSEATS = Math.max(1, Math.min(agents.length, 16));
    /* a phone reads two columns until the floor gets crowded: past eight desks a third
       column keeps the building from turning into a long corridor */
    var COLS = narrowRoom ? (NSEATS <= 8 ? 2 : 3) : (NSEATS <= 12 ? 3 : 4);
    var ROWS = Math.ceil(NSEATS / COLS);
    var xGap = narrowRoom ? 3.4 : (COLS <= 3 ? 5.2 : 4.05);
    var zGap = narrowRoom ? 3.2 : 3.0;
    var SLOTS = (function(){
      var out = [];
      for (var r = 0; r < ROWS; r++){
        var inRow = Math.min(COLS, NSEATS - r * COLS);
        var z = (r - (ROWS - 1) / 2) * zGap;
        var face = (r % 2 === 0) ? Math.PI : 0;
        for (var c2 = 0; c2 < inRow; c2++){
          out.push([(c2 - (inRow - 1) / 2) * xGap, z, face]);
        }
      }
      return out;
    })();
    /* the desk grid decides the room, not the other way round. The walls are sized to the
       desks that actually exist, so at any count the last desk still stands inside the
       building instead of out in the dark past a wall. */
    var DESK_HALF_W = 1.5, DESK_HALF_D = 1.3;
    var halfX = ((COLS - 1) / 2) * xGap + DESK_HALF_W;
    var halfZ = ((ROWS - 1) / 2) * zGap + DESK_HALF_D;
    var ROOM_W = Math.max(18, 2 * (halfX + 1.9));
    var ROOM_D = Math.max(12.4, 2 * (halfZ + 2.3));
    var roomScale = Math.max(ROOM_W / 18, ROOM_D / 12.4);
    var room = buildRoom(scene, narrowRoom, ROOM_W, ROOM_D);
    var floorRows = ROWS;
    /* the key light has to cover the whole building, or the far desks lose their shadows */
    key.shadow.camera.left = -Math.max(16, ROOM_W * 0.62);
    key.shadow.camera.right = Math.max(16, ROOM_W * 0.62);
    key.shadow.camera.top = Math.max(16, ROOM_D * 0.7);
    key.shadow.camera.bottom = -Math.max(16, ROOM_D * 0.7);
    key.shadow.camera.updateProjectionMatrix();
    scene.fog = new T.Fog(0x07070b, 30 * roomScale, 66 * roomScale);
    var desks = [], labelsEl = opt.labels, selectedId = null, introLabels = false;
    var lampPos = [];
    PERSON_KINDS = {}; MAT_BUCKETS = null;
    labelsEl.innerHTML = "";

    var spots = [];
    for (var s = 0; s < 2; s++){
      var sp = new T.SpotLight(0xff5a66, 0, 6, 0.6, 0.9, 1.4);
      sp.position.set(0, 2.6, 0); sp.target.position.set(0, 0.8, 0);
      scene.add(sp); scene.add(sp.target); spots.push(sp);
    }


    var glowT = glowTex(), coneGrad = null;
    for (var i = 0; i < Math.min(agents.length, SLOTS.length); i++){
      var a = agents[i], slot = SLOTS[i];
      var d = makeDesk(i, a);
      d.group.position.set(slot[0], 0, slot[1]);
      d.group.rotation.y = slot[2];
      d.group.userData.agentId = a.id;
      scene.add(d.group);
      d.agent = a;

      var lamp = new T.Group(); lamp.position.set(slot[0], 0, slot[1]); scene.add(lamp);
      var shadeMat = std(0x2a2b31, 0.5, 0.5, {side:T.DoubleSide});
      var shade = new T.Mesh(new T.ConeGeometry(0.3, 0.24, 24, 1, true), shadeMat);
      shade.position.y = 2.02; shade.rotation.x = Math.PI; lamp.add(shade);
      var bulbMat = new T.MeshBasicMaterial({color:0x9a8d7e, toneMapped:false});
      var bulb = new T.Mesh(new T.SphereGeometry(0.1, 14, 10), bulbMat);
      bulb.position.y = 1.94; lamp.add(bulb);
      lampPos.push([slot[0], slot[1]]);
      var halo = new T.Sprite(new T.SpriteMaterial({map:glowT, color:0xffffff, transparent:true, opacity:0, depthWrite:false, blending:T.AdditiveBlending}));
      halo.visible = false;
      halo.scale.set(2.6, 2.6, 1); halo.position.y = 1.88; lamp.add(halo);
      var pool = new T.Mesh(new T.PlaneGeometry(2.2, 2.2), new T.MeshBasicMaterial({map:glowT, color:0xff5566, transparent:true, opacity:0, depthWrite:false, blending:T.AdditiveBlending}));
      pool.rotation.x = -Math.PI/2; pool.position.set(0, d.topY + 0.012, 0); pool.visible = false; lamp.add(pool);
      if (!coneGrad) coneGrad = coneTex();
      var coneH = Math.max(0.9, 1.94 - d.topY);
      var cone = new T.Mesh(new T.ConeGeometry(0.82, coneH, 24, 1, true), new T.MeshBasicMaterial({map:coneGrad, color:0xff97a0, transparent:true, opacity:0.28, depthWrite:false, blending:T.AdditiveBlending, side:T.DoubleSide, toneMapped:false}));
      cone.position.y = 1.94 - coneH/2; cone.scale.set(1.42, 1, 0.44); cone.visible = false; cone.renderOrder = 2; lamp.add(cone);

      var el = document.createElement("div");
      el.setAttribute("data-id", a.id);
      setLabel(el, a.name, a.state === "working");
      el.addEventListener("click", (function(id){ return function(ev){ ev.stopPropagation(); document.dispatchEvent(new CustomEvent("openagent", {detail:id})); }; })(a.id));
      labelsEl.appendChild(el);

      var deskRnd = mulberry(0x9e3779b9 ^ (i * 2654435761));
      desks.push({group:d.group, screens:d.screens, person:d.person, topY:d.topY, agent:a, rnd:deskRnd,
        bulb:bulb, bulbMat:bulbMat, shade:shade, halo:halo, pool:pool, cone:cone, label:el, on:false, phase:i*0.77,
        sA:seedOf(i,1), sB:seedOf(i,2), sC:seedOf(i,3),
        anchor:new T.Vector3(slot[0], 1.42, slot[1] + (slot[2] ? -0.62 : 0.62))});
    }

    /* cords and caps are identical in every lamp: one instanced mesh each */
    if (lampPos.length){
      var lq = new T.Quaternion(), ls = new T.Vector3(1,1,1), lp = new T.Vector3(), lm = new T.Matrix4();
      var lampInst = function(geo, mat, y){
        var im = new T.InstancedMesh(geo, mat, lampPos.length);
        im.castShadow = true; im.receiveShadow = false; im.frustumCulled = false;
        for (var li=0; li<lampPos.length; li++){
          lp.set(lampPos[li][0], y, lampPos[li][1]);
          lm.compose(lp, lq, ls);
          im.setMatrixAt(li, lm);
        }
        scene.add(im);
        return im;
      };
      lampInst(new T.CylinderGeometry(0.02,0.02,0.5,8), std(0x1f2027,0.7,0.4), 2.22);
      lampInst(new T.CylinderGeometry(0.1,0.1,0.035,16), std(0x2a2b33,0.6,0.5), 2.46);
    }

    /* every person in the room shares one instanced mesh per body part */
    var peopleMeshes = [];
    for (var pk in PERSON_KINDS){
      var plist = PERSON_KINDS[pk];
      if (!plist.length || !PGEO[pk]) continue;
      var prg = PROUGH[pk] || [0.88, 0.02];
      var pim = new T.InstancedMesh(PGEO[pk], new T.MeshStandardMaterial({color:0xffffff, roughness:prg[0], metalness:prg[1]}), plist.length);
      pim.castShadow = true; pim.receiveShadow = true; pim.frustumCulled = false;
      pim.instanceMatrix.setUsage(T.DynamicDrawUsage);
      var pcol = new T.Color();
      for (var pj=0; pj<plist.length; pj++) pim.setColorAt(pj, pcol.setHex(plist[pj].color));
      if (pim.instanceColor) pim.instanceColor.needsUpdate = true;
      pim.userData.kind = pk;
      scene.add(pim);
      peopleMeshes.push(pim);
    }
    function updatePeople(){
      for (var i2=0; i2<desks.length; i2++) desks[i2].group.updateMatrixWorld(true);
      for (var k2=0; k2<peopleMeshes.length; k2++){
        var im2 = peopleMeshes[k2], lst2 = PERSON_KINDS[im2.userData.kind];
        for (var j2=0; j2<lst2.length; j2++) im2.setMatrixAt(j2, lst2[j2].node.matrixWorld);
        im2.instanceMatrix.needsUpdate = true;
      }
    }
    updatePeople();

    var dustGeo = new T.BufferGeometry(), N = 180, pos = new Float32Array(N*3);
    for (var k=0;k<N;k++){ pos[k*3]=(Math.random()-0.5)*22; pos[k*3+1]=Math.random()*2.3; pos[k*3+2]=(Math.random()-0.5)*18; }
    dustGeo.setAttribute("position", new T.BufferAttribute(pos,3));
    var dust = new T.Points(dustGeo, new T.PointsMaterial({color:0xffd8c8, size:0.028, transparent:true, opacity:0.3, depthWrite:false, blending:T.AdditiveBlending}));
    scene.add(dust);

    var narrow = (window.innerWidth / Math.max(1, window.innerHeight)) < 0.85;
    /* phone framing: pulled back far enough to hold the whole floor. The walls no longer
       double on a phone, so portrait no longer needs the old deep-room preset. */
    var PHONE = { r: 17.5, pol: 0.98, az: 0.06, fov: 52, ty: 1.15, tx: 0, tz: 0 };
    var extraRows = Math.max(0, (floorRows || 2) - 2);
    var userZoomed = false;
    var az = narrow ? PHONE.az : 0.40, pol = narrow ? PHONE.pol : 1.01, radius = 20;
    /* a full turn, and a pitch that never puts the camera under the floor or inside the ceiling */
    var azMin = -Math.PI, azMax = Math.PI, polMin = 0.26, polMax = 1.30, rMin = 6.0, rMax = Math.max(26, 26 * roomScale);
    var azT = az, polT = pol, rT = radius;
    var target = new T.Vector3(narrow ? PHONE.tx : 0.25, narrow ? PHONE.ty : 1.30, narrow ? PHONE.tz : -0.15), tgtT = target.clone();
    var homeAz = az, homePol = pol, homeR = radius, homeTgt = target.clone();
    var autoSpin = true;
    var pointers = {}, lastX = 0, lastY = 0, pinchStart = 0, rStart = 0, dragged = false, pinched = false, downX = 0, downY = 0, lastTapAt = 0;
    var WALLW = room ? room.W : 18, WALLD = room ? room.D : 12.4, walls = room ? room.walls : null;

    function wrapAz(a){
      while (a > Math.PI) a -= Math.PI*2;
      while (a < -Math.PI) a += Math.PI*2;
      return a;
    }
    function zoomBy(f){
      rT = Math.max(rMin, Math.min(rMax, rT * f)); userZoomed = true;
      autoSpin = false; needsRender = true;
      if (opt.hint) opt.hint.classList.add("gone");
    }
    function applyCamera(){
      camera.position.set(
        target.x + radius*Math.sin(pol)*Math.sin(az),
        target.y + radius*Math.cos(pol),
        target.z + radius*Math.sin(pol)*Math.cos(az));
      camera.lookAt(target);
      /* dollhouse: a wall hides the moment the camera is on its outside, so nothing ever
         stands between the camera and a desk, whichever way the office is turned */
      if (walls){
        var cx = camera.position.x, cz = camera.position.z;
        walls.left.visible = cx > -WALLW/2 + 0.3;
        walls.right.visible = cx < WALLW/2 - 0.3;
        walls.back.visible = cz > -WALLD/2 + 0.3;
      }
    }
    /* the framing is fitted, not guessed: the smallest pull-back that still holds all
       eight corners of the building inside the frame, so a deeper room is never cropped and
       a small one is never left as a speck in the dark */
    var roomBoxPts = (function(){
      var hw = ROOM_W/2, hd = ROOM_D/2, hy = 2.5, out = [];
      for (var sx=-1; sx<=1; sx+=2) for (var sz=-1; sz<=1; sz+=2) for (var sy=0; sy<=1; sy++) out.push(new T.Vector3(sx*hw, sy*hy, sz*hd));
      return out;
    })();
    var _fitV = new T.Vector3();
    function fitRadius(polv, azv){
      var tgt = homeTgt;
      function fits(r){
        camera.position.set(tgt.x + r*Math.sin(polv)*Math.sin(azv), tgt.y + r*Math.cos(polv), tgt.z + r*Math.sin(polv)*Math.cos(azv));
        camera.lookAt(tgt); camera.updateMatrixWorld(true);
        for (var i=0;i<roomBoxPts.length;i++){
          _fitV.copy(roomBoxPts[i]).project(camera);
          if (_fitV.z > 1) return false;
          if (Math.abs(_fitV.x) > 0.95 || Math.abs(_fitV.y) > 0.91) return false;
        }
        return true;
      }
      var lo = 4, hi = 240;
      if (fits(lo)) return lo;
      for (var it=0; it<24; it++){ var mid=(lo+hi)/2; if (fits(mid)) hi = mid; else lo = mid; }
      return hi;
    }

    function onDown(e){
      pointers[e.pointerId] = {x:e.clientX, y:e.clientY};
      try { canvas.setPointerCapture(e.pointerId); } catch(err){}
      var n = Object.keys(pointers).length;
      if (n === 1){ lastX = e.clientX; lastY = e.clientY; downX = e.clientX; downY = e.clientY; dragged = false; pinched = false; }
      if (n === 2){
        var kk = Object.keys(pointers), a1 = pointers[kk[0]], b1 = pointers[kk[1]];
        pinchStart = Math.hypot(a1.x-b1.x, a1.y-b1.y); rStart = rT; pinched = true; dragged = true;
      }
    }
    function onMove(e){
      if (!pointers[e.pointerId]) return;
      pointers[e.pointerId] = {x:e.clientX, y:e.clientY};
      var kk = Object.keys(pointers);
      if (kk.length === 2){
        var a1 = pointers[kk[0]], b1 = pointers[kk[1]];
        var dist = Math.hypot(a1.x-b1.x, a1.y-b1.y);
        if (pinchStart > 0){ rT = Math.max(rMin, Math.min(rMax, rStart*(pinchStart/Math.max(1,dist)))); userZoomed = true; }
        dragged = true;
      } else {
        var dx = e.clientX-lastX, dy = e.clientY-lastY;
        lastX = e.clientX; lastY = e.clientY;
        if (Math.abs(dx)+Math.abs(dy) > 2) dragged = true;
        /* endless turn: the angle wraps instead of stopping at a wall */
        azT = wrapAz(azT - dx*0.0065);
        polT = Math.max(polMin, Math.min(polMax, polT + dy*0.005));
      }
      if (dragged){ autoSpin = false; if (opt.hint) opt.hint.classList.add("gone"); }
    }
    function resetView(){
      userZoomed = false;
      azT = homeAz; polT = homePol; rT = homeR; tgtT.copy(homeTgt); autoSpin = true;
      needsRender = true;
      if (opt.hint) opt.hint.classList.remove("gone");
    }
    function onUp(e){
      var tap = (!pinched && Object.keys(pointers).length === 1 && Math.hypot(e.clientX-downX, e.clientY-downY) < 10);
      var x = e.clientX, y = e.clientY;
      delete pointers[e.pointerId];
      if (Object.keys(pointers).length === 0) pinchStart = 0;
      if (tap){
        /* a second tap on the same spot puts the camera back where it started */
        var now2 = (window.performance && performance.now()) ? performance.now() : Date.now();
        if (now2 - lastTapAt < 320){ lastTapAt = 0; resetView(); return; }
        lastTapAt = now2;
        pick(x, y);
      }
    }
    /* wheel and the on-screen buttons drive the same zoom as a pinch */
    function onWheel(e){
      e.preventDefault();
      var d = e.deltaY;
      if (e.deltaMode === 1) d *= 16; else if (e.deltaMode === 2) d *= 400;
      zoomBy(Math.pow(1.0018, d));
    }
    function onZoomEvt(e){ zoomBy(e.detail > 0 ? 0.8 : 1.25); }
    function onResetEvt(){ resetView(); }
    document.addEventListener("officezoom", onZoomEvt);
    document.addEventListener("officereset", onResetEvt);
    var ray = new T.Raycaster();
    function pick(cx, cy){
      var rect = canvas.getBoundingClientRect();
      ray.setFromCamera({x:((cx-rect.left)/rect.width)*2-1, y:-((cy-rect.top)/rect.height)*2+1}, camera);
      var hits = ray.intersectObjects(desks.map(function(d){ return d.group; }), true);
      if (!hits.length) return;
      var o = hits[0].object;
      while (o && !(o.userData && o.userData.agentId)) o = o.parent;
      if (o && o.userData.agentId) document.dispatchEvent(new CustomEvent("openagent", {detail:o.userData.agentId}));
    }
    canvas.addEventListener("pointerdown", onDown, {passive:true});
    canvas.addEventListener("pointermove", onMove, {passive:true});
    canvas.addEventListener("pointerup", onUp, {passive:true});
    function onCancel(e){
      delete pointers[e.pointerId];
      if (Object.keys(pointers).length === 0) pinchStart = 0;
      pinched = false; dragged = false;
    }
    canvas.addEventListener("pointercancel", onCancel, {passive:true});
    canvas.addEventListener("wheel", onWheel, {passive:false});
    function onCtxLost(e){ e.preventDefault(); running = false; }
    function onCtxRestored(){ if (disposed) return; makeEnv(); renderer.shadowMap.needsUpdate = true; running = true; needsRender = true; rafId = requestAnimationFrame(tick); }
    canvas.addEventListener("webglcontextlost", onCtxLost, false);
    canvas.addEventListener("webglcontextrestored", onCtxRestored, false);

    var lastW = 0, lastH = 0, lastNav = -1;
    function resize(force){
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      /* the framing also depends on the tab bar height, which can change without the canvas resizing */
      var navEl = document.querySelector("nav.tabs");
      var navH = navEl ? Math.round(navEl.getBoundingClientRect().height || 0) : 0;
      if (!force && w === lastW && h === lastH && navH === lastNav) return;
      lastW = w; lastH = h; lastNav = navH;
      /* rotation can flip the device class: reseed the framing from the matching preset */
      var nn = (w / h) < 0.85;
      if (nn !== narrow){
        narrow = nn;
        azT = narrow ? PHONE.az : 0.40; polT = narrow ? PHONE.pol : 1.01; rT = 20; userZoomed = false;
        tgtT.set(narrow ? PHONE.tx : 0.25, narrow ? PHONE.ty : 1.30, narrow ? PHONE.tz : -0.15);
        homeAz = azT; homePol = polT; homeR = rT; homeTgt.copy(tgtT);
      }
      /* device class and pixel ratio can change on rotation or when a window is resized */
      var smallNow = Math.min(w, h) < 560;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, smallNow ? 1.0 : 1.5));
      renderer.setSize(w, h, false);
      /* the stage runs under the floating tab bar now, so its bottom strip is covered. Keep the
         closed framing exactly where it was in the top (h - extra) pixels and let the extra
         strip show more floor below it. */
      var nav = document.querySelector("nav.tabs");
      var extra = 0;
      if (nav){
        var cr = canvas.getBoundingClientRect(), nr = nav.getBoundingClientRect();
        extra = Math.max(0, Math.min(Math.round(nr.height || 0), h - 200));
        labelMaxY = Math.min(h - 30, nr.top - cr.top - 14);
      } else {
        labelMaxY = h - 30;
      }
      var h0 = h - extra;
      camera.aspect = w / h;
      var hfov = 62*Math.PI/180;
      var fov = 2*Math.atan(Math.tan(hfov/2)/Math.max(0.42, w/h0))*180/Math.PI;
      /* tall screens: a narrower vertical fov so the room fills the stage instead of leaving a band */
      /* taller phones: narrow the vertical field slightly so no empty sky shows above the back wall */
      var fov0 = (w/h0 < 0.85)
        ? Math.max(30, Math.min(80, PHONE.fov))
        : Math.max(42, Math.min(72, fov));
      /* same pixels per degree as before: widen the field for the taller canvas */
      camera.fov = 2*Math.atan(Math.tan(fov0*Math.PI/360) * (h/h0)) * 180/Math.PI;
      if (extra > 0.5) camera.setViewOffset(w, h, 0, extra/2, w, h);
      else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      /* refit the home framing for this aspect; a zoom the user set is left alone */
      var fitR = fitRadius(homePol, homeAz);
      if (fitR < 240){ homeR = fitR; if (fitR*1.5 > rMax) rMax = fitR*1.5; if (!userZoomed) rT = fitR; }
      needsRender = true;
    }
    window.addEventListener("resize", resize);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", resize);
    /* fires when a hidden stage becomes visible and on rotation, which window resize misses */
    var ro = null;
    if (window.ResizeObserver){
      ro = new ResizeObserver(function(){ resize(); });
      ro.observe(canvas);
    }

    /* small props stop casting shadows: fewer shadow-pass draws on phones */
    scene.traverse(function(o){
      if (!o.isMesh || !o.geometry) return;
      if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      var r = o.geometry.boundingSphere ? o.geometry.boundingSphere.radius : 1;
      if (r < 0.32) o.castShadow = false;
    });

    var needsRender = true, lastDraw = 0, labelTick = 0, degraded = false, labelMaxY = 1e4, screenIdx = 0;
    var frameSum = 0, frameSamples = 0, v3 = new T.Vector3();

    function drawLabels(){
      var w = canvas.clientWidth, h = canvas.clientHeight, i, k;
      /* every desk is named, so the whole team reads at a glance;
         the working ones stay red and bright, the rest sit back at lower contrast */
      var pts = [];
      for (i=0;i<desks.length;i++){
        var d = desks[i];
        v3.copy(d.anchor).project(camera);
        if (v3.z > 1){ d.label.style.display = "none"; continue; }
        d.label.style.display = "block";
        d._lx = (v3.x*0.5+0.5)*w;
        d._ly = (-v3.y*0.5+0.5)*h;
        d._lw = d.label._w || d.label.offsetWidth || 90;
        pts.push(d);
      }
      /* two desks can line up on a narrow screen: the one further back takes a step
         down so both names stay readable instead of merging into one pill */
      pts.sort(function(a,b){ return a._ly - b._ly; });
      var placed = [];
      for (i=0;i<pts.length;i++){
        var dd = pts[i];
        var half = dd._lw/2 + 5;
        var x = Math.max(half, Math.min(w-half, dd._lx));
        var y = dd._ly;
        for (k=0;k<placed.length;k++){
          var q = placed[k];
          if (Math.abs(x - q.x) < (dd._lw + q.w)/2 + 4 && y - q.y < 27 && q.y - y < 27) y = q.y + 27;
        }
        y = Math.max(18, Math.min(labelMaxY, y));
        dd.label.style.transform = "translate(-50%,-50%) translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
        placed.push({x:x, y:y, w:dd._lw});
      }
    }

    /* stable per-person variation so nobody moves in step */
    function seedOf(i, k){
      var x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
      return x - Math.floor(x);
    }
    /* a smooth 0..1..0 envelope, one pulse per period */
    function env(t, period, dur, ph){
      var p = (t + ph) % period;
      if (p < 0 || p > dur) return 0;
      return Math.sin(Math.PI * (p / dur));
    }

    /* ---------- behaviour ----------
       One small clock per person. A person is always in one of a few states (typing,
       paused, looking, reaching, leaning back, resting); each state lasts a random
       while and the body eases toward that state's pose. Nothing is a metronome, and
       two people never share a rhythm. */
    function mulberry(seed){
      var a = seed >>> 0;
      return function(){
        a = (a + 0x6D2B79F5) >>> 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function pickBehaviour(d, t){
      var r = d.rnd, on = d.on;
      var opts = on
        ? ["type","type","type","pause","look","reach","lean"]
        : ["rest","rest","look","lean","pause"];
      var st = opts[Math.floor(r() * opts.length)];
      d.beh = st;
      d.behFrom = t;
      d.behUntil = t + (st === "type"  ? 3.0 + r() * 4.5
                      : st === "pause" ? 1.0 + r() * 1.8
                      : st === "look"  ? 2.0 + r() * 2.6
                      : st === "reach" ? 1.8 + r() * 1.4
                      : st === "lean"  ? 2.4 + r() * 3.0
                      :                   2.2 + r() * 3.4);
      if (st === "reach") d.reachSide = r() < 0.5 ? -1 : 1;
      if (st === "look")  d.lookTo = r() * 2 - 1;
      if (st === "type")  d.tapRate = 1.5 + r() * 0.9;
    }

    /* slow, incommensurate drift: never repeats on a human timescale */
    function drift(t, ph, k){
      return Math.sin(t * 0.31 * k + ph) * 0.5 + Math.sin(t * 0.53 * k + ph * 1.7) * 0.3 +
             Math.sin(t * 0.87 * k + ph * 2.3) * 0.2;
    }

    function animatePeople(t){
      for (var i = 0; i < desks.length; i++){
        var d = desks[i], P = d.person, ph = d.phase;
        if (!d.beh || t >= d.behUntil) pickBehaviour(d, t);
        var dt = d.lastT == null ? 0.016 : Math.min(0.05, Math.max(0, t - d.lastT));
        d.lastT = t;
        var e = 1 - Math.exp(-dt * 3.2);          /* ease factor, ~0.3 s to settle */
        var beh = d.beh, on = d.on;
        var breathe = Math.sin(t * (2 * Math.PI / 4.6) + ph);   /* one slow breath every 4.6 s */
        var micro = drift(t, ph, 1) * 0.5;

        /* ---- targets ---- */
        var aLx = 0.26, aLe = 0.85, aLz = 0.16;
        var aRx = 0.26, aRe = 0.85, aRz = -0.16;
        var tX = 0, tY = 0, hX = 0.10, hY = 0;
        var lL = 0, kL = 0, lR = 0, kR = 0;

        if (beh === "type"){
          var rate = d.tapRate || 1.8;
          var w1 = Math.sin(t * 2 * Math.PI * rate + ph * 5.1);
          var w2 = Math.sin(t * 2 * Math.PI * rate * 0.97 + ph * 5.1 + 1.9);
          aLx += w1 * 0.012; aLe += w1 * 0.045;
          aRx += w2 * 0.012; aRe += w2 * 0.045;
          hX = 0.13 + micro * 0.02;
        } else if (beh === "pause"){
          aLx = 0.24; aRx = 0.25; aLe = 0.90; aRe = 0.88;
          hX = 0.06; hY = micro * 0.05;
          kR = Math.sin(t * 2 * Math.PI * 1.3 + ph) * 0.012;   /* a slow foot tap */
        } else if (beh === "look"){
          aLx = 0.26; aRx = 0.27; aLe = 0.87; aRe = 0.87;
          hY = (d.lookTo || 0) * 0.30 + micro * 0.04;
          hX = 0.05 + micro * 0.02;
          tY = (d.lookTo || 0) * 0.05;
        } else if (beh === "reach"){
          var side = d.reachSide || 1;
          if (side > 0){ aRx = 0.55; aRe = 0.55; aRz = -0.22; }
          else { aLx = 0.55; aLe = 0.55; aLz = 0.22; }
          hX = 0.11; hY = side * 0.10;
        } else if (beh === "lean"){
          aLx = 0.18; aRx = 0.19; aLe = 0.95; aRe = 0.95;
          tX = -0.055; hX = -0.02; hY = micro * 0.06;
          lL = 0.03; lR = 0.03;
        } else { /* rest */
          aLx = 0.25; aRx = 0.26; aLe = 0.86; aRe = 0.86;
          hX = 0.02 + micro * 0.03; hY = drift(t, ph, 0.6) * 0.12;
        }

        /* breathing rides on top of whatever the person is doing */
        aLx += breathe * 0.008; aRx += breathe * 0.008;
        tX += breathe * 0.004; tY += breathe * 0.003;

        /* ---- ease toward the target, then apply ---- */
        if (!d.pose) d.pose = {aLx:aLx, aLe:aLe, aLz:aLz, aRx:aRx, aRe:aRe, aRz:aRz, tX:0, tY:0, hX:hX, hY:0, lL:0, kL:0, lR:0, kR:0};
        var pz = d.pose;
        pz.aLx += (aLx - pz.aLx) * e; pz.aLe += (aLe - pz.aLe) * e; pz.aLz += (aLz - pz.aLz) * e;
        pz.aRx += (aRx - pz.aRx) * e; pz.aRe += (aRe - pz.aRe) * e; pz.aRz += (aRz - pz.aRz) * e;
        pz.tX += (tX - pz.tX) * e; pz.tY += (tY - pz.tY) * e;
        pz.hX += (hX - pz.hX) * e; pz.hY += (hY - pz.hY) * e;
        pz.lL += (lL - pz.lL) * e; pz.lR += (lR - pz.lR) * e;
        pz.kL += (kL - pz.kL) * e; pz.kR += (kR - pz.kR) * e;

        if (P.armL){
          P.armL.shoulder.rotation.x = pz.aLx;
          P.armL.elbow.rotation.x = pz.aLe;
          P.armL.shoulder.rotation.z = pz.aLz;
          P.armR.shoulder.rotation.x = pz.aRx;
          P.armR.elbow.rotation.x = pz.aRe;
          P.armR.shoulder.rotation.z = pz.aRz;
        }
        if (P.torso){
          P.torso.rotation.x = pz.tX;
          P.torso.rotation.y = pz.tY;
          P.torso.position.y = breathe * 0.004;
        }
        if (P.headG){
          P.headG.rotation.x = pz.hX;
          P.headG.rotation.y = pz.hY;
        }
        if (P.legL){
          P.legL.leg.rotation.x = pz.lL;
          P.legL.knee.rotation.x = pz.kL;
          P.legR.leg.rotation.x = pz.lR;
          P.legR.knee.rotation.x = pz.kR;
        }

        /* screens and lamps */
        for (var s2 = 0; s2 < d.screens.length; s2++){
          d.screens[s2].material.color.setScalar(on ? (1.0 + Math.sin(t * 7 + ph) * 0.04) : (0.46 + Math.sin(t * 1.8 + ph) * 0.03));
        }
        if (on){
          var pulse = 0.82 + Math.sin(t * 2.2 + ph) * 0.18;
          d.halo.material.opacity = 0.5 * pulse;
          d.pool.material.opacity = 0.45 * pulse;
        }
      }
    }

    function tick(){
      if (!running) return;
      rafId = requestAnimationFrame(tick);
      if (document.hidden || !canvas.clientWidth) return;
      var now = (window.performance && performance.now()) ? performance.now() : Date.now();
      if (!needsRender && now-lastDraw < 33) return;
      var gap = now-lastDraw; lastDraw = now;
      if (gap > 0 && gap < 500) { frameSum += gap; frameSamples++; }
      var t = now/1000;
      if (autoSpin){
        /* a slow drift around the framing this device started on, never a full lap */
        var bAz = narrow ? PHONE.az : 0.40, bPol = narrow ? PHONE.pol : 1.01;
        azT = wrapAz(bAz + 0.12*Math.sin(now/11000));
        polT = Math.max(polMin, Math.min(polMax, bPol + 0.02*Math.sin(now/12000)));
      }
      /* ease the short way round, so wrapping at ±180 never spins the long way back */
      var dAz = wrapAz(azT - az);
      az = wrapAz(az + dAz*0.12);
      pol += (polT-pol)*0.12; radius += (rT-radius)*0.12;
      target.lerp(tgtT, 0.1);
      animatePeople(t);
      updatePeople();
      dust.rotation.y = t*0.01;
      applyCamera();
      if (labelTick % 18 === 0 && desks.length){
        screenIdx = (screenIdx + 1) % desks.length;
        var sd = desks[screenIdx];
        if (sd.on && sd.screens) for (var si = 0; si < sd.screens.length; si++) paintScreen(sd.screens[si].userData.screen, sd.agent, sd.on, t);
      }
      if (labelTick % 180 === 0) renderer.shadowMap.needsUpdate = true;
      labelTick++;
      renderer.render(scene, camera);
      needsRender = false;
      if (labelTick % 2 === 0) drawLabels();
      if (!degraded && frameSamples > 90 && frameSum/frameSamples > 42){
        degraded = true; renderer.shadowMap.enabled = false; renderer.setPixelRatio(1); resize(true);
      }
    }

    function onCloseAgent(){ selectedId = null; needsRender = true; }
    function onOpenAgent(e){
      selectedId = e.detail;
      for (var i=0;i<desks.length;i++){
        if (desks[i].agent.id === e.detail){
          var p = desks[i].group.position;
          tgtT.set(p.x*0.7, 1.1, p.z*0.7); rT = Math.min(rT, 9.5); autoSpin = false; needsRender = true;
        }
      }
    }
    document.addEventListener("closeagent", onCloseAgent);
    document.addEventListener("openagent", onOpenAgent);

    function applyStates(list){
      var byId = {}; (list||[]).forEach(function(a){ byId[a.id] = a; });
      var working = [];
      for (var i=0;i<desks.length;i++){
        var d = desks[i], a = byId[d.agent.id] || {id:d.agent.id, name:d.agent.name, state:"unknown"};
        d.agent = a;
        /* the lamp follows the last real activity: on = working, dim = worked before and
           stopped, yellow = no activity signal at all (never pretend "off" means idle) */
        var on = (a.state === "working");
        var hasSignal = (a.last_at != null) || (a.last != null);
        var mode = on ? "on" : ((a.state === "unknown" || !hasSignal) ? "unk" : "idle");
        var brand = DESKCOLS[a.id] || 0xff5566;
        d.on = on; d.lampMode = mode;
        d.bulbMat.color.setHex(mode === "on" ? brand : (mode === "unk" ? 0xffc531 : 0x9a8d7e));
        d.halo.visible = (mode !== "idle"); d.pool.visible = (mode !== "idle"); if (d.cone) d.cone.visible = (mode !== "idle");
        if (mode === "on"){
          d.halo.material.color.setHex(brand); d.pool.material.color.setHex(brand); if (d.cone) d.cone.material.color.setHex(brand);
          d.halo.material.opacity = 0.42; d.pool.material.opacity = 0.38;
          d.shade.material.emissive.setHex(brand);
        } else if (mode === "unk"){
          d.halo.material.color.setHex(0xffc531); d.pool.material.color.setHex(0xffc531); if (d.cone) d.cone.material.color.setHex(0xffc531);
          d.halo.material.opacity = 0.16; d.pool.material.opacity = 0.12;
          if (d.cone) d.cone.material.opacity = 0.08;
          d.shade.material.emissive.setHex(0x2a2208);
        } else {
          d.halo.material.opacity = 0; d.pool.material.opacity = 0;
          d.shade.material.emissive.setHex(0x1a120e);
        }
        setLabel(d.label, a.name, on);
        if (d.label) d.label.className = "lbl" + (mode === "on" ? " on" : (mode === "unk" ? " unk" : ""));
        if (d.screens) for (var sk = 0; sk < d.screens.length; sk++) paintScreen(d.screens[sk].userData.screen, a, on, 0);
        if (on) working.push(d);
      }
      for (var s=0;s<spots.length;s++){
        var dd = working[s];
        if (dd){
          var wp = dd.group.position;
          spots[s].position.set(wp.x, dd.topY + 1.8, wp.z);
          spots[s].target.position.set(wp.x, dd.topY, wp.z);
          spots[s].target.updateMatrixWorld();
          spots[s].intensity = 2.2; spots[s].visible = true;
        } else { spots[s].intensity = 0; spots[s].visible = false; }
      }
      renderer.shadowMap.needsUpdate = true;
      needsRender = true;
    }

    applyCamera(); resize();
    /* compile the spot-lit shader once at build, so a desk starting work never hitches */
    for (var ws = 0; ws < spots.length; ws++) spots[ws].visible = true;
    try { renderer.compile(scene, camera); } catch(e){}
    applyStates(opt.agents || []);
    for (var pi = 0; pi < desks.length; pi++){
      var pd = desks[pi];
      if (pd.screens) for (var pj = 0; pj < pd.screens.length; pj++) paintScreen(pd.screens[pj].userData.screen, pd.agent, pd.on, 0);
    }
    rafId = requestAnimationFrame(tick);

    /* full teardown: the page rebuilds the scene whenever the agent list changes */
    function dispose(){
      if (disposed) return;
      disposed = true; running = false;
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("closeagent", onCloseAgent);
      document.removeEventListener("openagent", onOpenAgent);
      window.removeEventListener("resize", resize);
      if (window.visualViewport) window.visualViewport.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      canvas.removeEventListener("wheel", onWheel);
      document.removeEventListener("officezoom", onZoomEvt);
      document.removeEventListener("officereset", onResetEvt);
      canvas.removeEventListener("webglcontextlost", onCtxLost);
      canvas.removeEventListener("webglcontextrestored", onCtxRestored);
      if (ro && ro.disconnect) ro.disconnect();
      scene.traverse(function(o){
        if (o.geometry && o.geometry.dispose) o.geometry.dispose();
        var m = o.material;
        if (!m) return;
        (Array.isArray(m) ? m : [m]).forEach(function(mm){
          ["map","emissiveMap","alphaMap","lightMap","envMap"].forEach(function(k){
            if (mm[k] && mm[k].dispose) mm[k].dispose();
          });
          if (mm.dispose) mm.dispose();
        });
      });
      try { if (scene.environment && scene.environment.dispose) scene.environment.dispose(); } catch(e){}
      try { renderer.dispose(); } catch(e){}
      try { if (renderer.forceContextLoss) renderer.forceContextLoss(); } catch(e){}
      if (window.__dbg && window.__dbg.renderer === renderer) window.__dbg = null;
    }
    return {update: applyStates, dispose: dispose, resize: resize};
  }

  window.Office3 = {build: build};
})();
