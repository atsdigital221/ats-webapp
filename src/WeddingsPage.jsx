import { useEffect, useRef } from "react";

const WED_CSS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500&family=Jost:wght@300;400;500&display=swap');
.wed *{box-sizing:border-box}.wed html, .wed body{margin:0;padding:0}.wed body{background:#101512;color:#222;font-family:'Jost',system-ui,sans-serif;-webkit-font-smoothing:antialiased}.wed img{max-width:100%}.wed a{text-decoration:none}.wed section{position:relative}.wed .eyebrow{font-family:'Jost';font-size:12px;letter-spacing:.24em;text-transform:uppercase;font-weight:400}.wed .center{text-align:center;display:block}.wed .btn-gold{display:inline-block;background:#B08D3F;color:#fff;font-family:'Jost';font-size:13px;letter-spacing:.08em;text-transform:uppercase;padding:14px 28px;border-radius:2px;transition:.2s}.wed .btn-gold:hover{background:#9a7a33}.wed .db .btn-gold{background:#D8B25A;color:#17120a}.wed .db .btn-gold:hover{background:#e6c374}.wed .switch{position:sticky;top:0;z-index:100;display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#101512;color:#EDE7DA;padding:10px 16px;border-bottom:1px solid rgba(255,255,255,.08)}.wed .switch-label{font-size:11px;letter-spacing:.2em;text-transform:uppercase;opacity:.55;margin-right:2px}.wed .sw-btn{font-family:'Jost',sans-serif;font-size:13.5px;color:#EDE7DA;background:transparent;border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:7px 15px;cursor:pointer;transition:.18s}.wed .sw-btn:hover{border-color:#D8B25A}.wed .sw-btn.active{background:#D8B25A;border-color:#D8B25A;color:#17120a;font-weight:500}.wed .sw-btn:focus-visible{outline:2px solid #D8B25A;outline-offset:2px}.wed .da{background:#FBF8F3;color:#2A2622;--gold:#B08D3F;--green:#0B5137;--line:rgba(42,38,34,.14)}.wed .da .eyebrow{color:var(--gold)}.wed .da h1, .wed .da h2, .wed .da h3{font-family:'Cormorant Garamond',serif;font-weight:500;text-wrap:balance}.wed .a-hero{display:grid;grid-template-columns:1.05fr .95fr;min-height:84vh}.wed .a-hero-text{padding:clamp(40px,6vw,96px);display:flex;flex-direction:column;justify-content:center}.wed .a-hero h1{font-size:clamp(46px,7vw,96px);line-height:.98;margin:14px 0 20px;color:#1d1a16}.wed .a-hero-sub{font-size:17px;line-height:1.7;max-width:34ch;color:#58514a;font-weight:300}.wed .a-cta{display:flex;gap:14px;margin-top:30px;flex-wrap:wrap}.wed .a-cta.center{justify-content:center}.wed .btn-ghost-a{display:inline-block;border:1px solid var(--gold);color:var(--gold);padding:13px 24px;border-radius:2px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;transition:.2s}.wed .btn-ghost-a:hover{background:var(--gold);color:#fff}.wed .btn-ghost-a.light{border-color:rgba(255,255,255,.6);color:#fff}.wed .btn-ghost-a.light:hover{background:#fff;color:#0B5137}.wed .a-hero-img{background-size:cover;background-position:center;min-height:360px}.wed .a-intro{max-width:780px;margin:0 auto;padding:clamp(56px,8vw,110px) 24px;text-align:center}.wed .a-intro p{font-family:'Cormorant Garamond',serif;font-size:clamp(24px,3.4vw,34px);line-height:1.45;color:#3a342e}.wed .a-split{display:grid;grid-template-columns:1fr 1fr;align-items:center}.wed .a-split-img{min-height:460px;background-size:cover;background-position:center}.wed .a-split-text{padding:clamp(32px,5vw,80px)}.wed .a-split-text h2{font-size:clamp(30px,4vw,46px);line-height:1.08;margin:12px 0 18px}.wed .a-split-text p{font-size:16px;line-height:1.75;color:#58514a;font-weight:300;margin:0 0 14px;max-width:46ch}.wed .a-pillars-wrap{padding:clamp(56px,8vw,100px) 24px;max-width:1160px;margin:0 auto;text-align:center}.wed .a-pillars{display:grid;grid-template-columns:repeat(4,1fr);gap:34px;margin-top:40px;text-align:left}.wed .a-pillar{border-top:1px solid var(--gold);padding-top:18px}.wed .a-num{font-family:'Cormorant Garamond';font-size:30px;color:var(--gold)}.wed .a-pillar h3{font-size:24px;margin:6px 0 10px}.wed .a-pillar p{font-size:14.5px;line-height:1.7;color:#58514a;font-weight:300}.wed .a-band{background-size:cover;background-position:center;color:#fff;padding:clamp(70px,10vw,140px) 24px;text-align:center}.wed .a-band-inner{max-width:800px;margin:0 auto}.wed .a-band h2{font-size:clamp(30px,4.4vw,50px);line-height:1.08;margin:0 0 20px}.wed .a-band p{font-size:17px;line-height:1.75;font-weight:300;opacity:.95}.wed .a-services{max-width:860px;margin:0 auto;padding:clamp(56px,8vw,110px) 24px;text-align:center}.wed .a-svc-list{list-style:none;margin:36px 0 0;padding:0;text-align:left}.wed .a-svc-list li{display:flex;align-items:center;gap:20px;padding:22px 4px;border-bottom:1px solid var(--line);font-family:'Cormorant Garamond';font-size:clamp(22px,3vw,30px);color:#2A2622}.wed .a-svc-n{font-size:15px;color:var(--gold);font-family:'Jost';letter-spacing:.12em}.wed .a-grid-gallery{padding:clamp(40px,6vw,80px) 16px;text-align:center}.wed .a-grid-gallery .eyebrow{margin-bottom:26px}.wed .ag-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:200px;grid-auto-flow:dense;gap:12px;max-width:1280px;margin:0 auto}.wed .ag-tile{background-size:cover;background-position:center;border-radius:2px;border:0;padding:0;cursor:pointer;transition:filter .25s,transform .25s;outline:0}.wed .ag-tile:hover{filter:brightness(1.06)}.wed .ag-tile:focus-visible{outline:2px solid #B08D3F;outline-offset:3px}.wed .ag-tile.tall{grid-row:span 2}
@media(max-width:860px){.wed .ag-grid{grid-template-columns:repeat(2,1fr);grid-auto-rows:170px}}
@media(max-width:480px){.wed .ag-grid{grid-template-columns:1fr 1fr;grid-auto-rows:140px}}.wed .a-contact{background:#0B5137;color:#fff;text-align:center;padding:clamp(64px,9vw,120px) 24px}.wed .a-contact .eyebrow.gold{color:#E7C777}.wed .a-contact h2{font-family:'Cormorant Garamond';font-size:clamp(34px,5vw,56px);margin:14px 0 10px}.wed .a-contact p{font-weight:300;opacity:.9;margin:0 0 26px}.wed .a-logo{margin-top:40px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;opacity:.6}.wed .a-form{max-width:720px;margin:30px auto 0;background:#fff;border-radius:14px;padding:clamp(22px,4vw,34px);text-align:left;color:#2A2622;box-shadow:0 18px 50px rgba(0,0,0,.25)}.wed .a-form .hp{display:none!important}.wed .a-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 16px}.wed .a-form label{display:flex;flex-direction:column;font-size:12.5px;font-weight:600;letter-spacing:.02em;color:#5a5048;gap:6px;font-family:'Jost',sans-serif;min-width:0}.wed .a-form label.full{grid-column:1/-1}.wed .a-form input, .wed .a-form textarea{font-family:'Jost',sans-serif;font-size:15px;color:#2A2622;border:1px solid #e3ddd2;border-radius:8px;padding:11px 12px;background:#fdfbf7;outline:0;transition:border .15s;width:100%;min-width:0;max-width:100%;box-sizing:border-box}.wed .a-form input:focus, .wed .a-form textarea:focus{border-color:#B08D3F}.wed .a-form textarea{resize:vertical}.wed .a-form .btn-gold{margin-top:18px;border:0;cursor:pointer}.wed .a-form-msg{margin-top:14px;font-size:14px;font-weight:600}.wed .a-form-msg.ok{color:#0B5137}.wed .a-form-msg.err{color:#B3261E}.wed .a-email-alt{margin-top:20px;font-size:13px;opacity:.9}.wed .a-email-alt a{color:#F0D79A;text-decoration:underline}
@media(max-width:560px){.wed .a-form-grid{grid-template-columns:1fr}.wed .a-form{padding:20px 16px}.wed .a-cta{flex-direction:column;align-items:stretch}.wed .a-cta .btn-gold, .wed .a-cta .btn-ghost-a{width:100%;text-align:center;justify-content:center}
}
@media(max-width:860px){.wed .a-hero, .wed .a-split, .wed .a-pillars, .wed .a-gallery{grid-template-columns:1fr}.wed .a-pillars{grid-template-columns:1fr 1fr}.wed .a-hero-img{order:-1;min-height:300px}.wed .a-split-img{min-height:320px}.wed .a-gal-tall{min-height:380px}}
@media(max-width:480px){.wed .a-pillars{grid-template-columns:1fr}}.wed .db{background:#0E1A14;color:#E7E2D6;--gold:#D8B25A;--muted:#9fb0a4}.wed .db h1, .wed .db h2, .wed .db h3{font-family:'Cormorant Garamond',serif;font-weight:500;text-wrap:balance}.wed .b-eyebrow{font-size:12px;letter-spacing:.26em;text-transform:uppercase;color:var(--gold)}.wed .b-hero{min-height:92vh;background-size:cover;background-position:center;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px 24px;color:#fff}.wed .b-hero-inner{max-width:720px}.wed .b-hero h1{font-size:clamp(44px,8vw,104px);line-height:1;margin:16px 0 20px;color:#F3ECD9}.wed .b-hero p{font-size:17px;line-height:1.7;font-weight:300;color:#E7E2D6;max-width:52ch;margin:0 auto 30px}.wed .b-scroll{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.55)}.wed .b-intro{max-width:800px;margin:0 auto;padding:clamp(64px,9vw,120px) 24px;text-align:center}.wed .b-intro p{font-family:'Cormorant Garamond';font-size:clamp(24px,3.4vw,36px);line-height:1.45;color:#CFC7B4}.wed .b-intro strong{color:var(--gold);font-weight:500}.wed .b-split{display:grid;grid-template-columns:1fr 1fr;align-items:center}.wed .b-split-text{padding:clamp(32px,5vw,80px)}.wed .b-split-text h2{font-size:clamp(30px,4vw,46px);line-height:1.08;margin:12px 0 16px;color:#F3ECD9}.wed .b-split-text p{color:var(--muted);line-height:1.75;font-weight:300;max-width:46ch}.wed .b-split-img{min-height:460px;background-size:cover;background-position:center}.wed .b-pillars{padding:clamp(56px,8vw,110px) 24px;max-width:1160px;margin:0 auto;text-align:center}.wed .b-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:40px;text-align:left}.wed .b-card{border:1px solid rgba(216,178,90,.28);border-radius:4px;padding:26px 22px;background:rgba(255,255,255,.02)}.wed .b-num{font-family:'Cormorant Garamond';font-size:30px;color:var(--gold)}.wed .b-card h3{font-size:23px;margin:8px 0 10px;color:#F3ECD9}.wed .b-card p{color:var(--muted);font-size:14px;line-height:1.7;font-weight:300}.wed .b-band{background-size:cover;background-position:center;text-align:center;padding:clamp(80px,11vw,150px) 24px;color:#fff}.wed .b-band h2{font-size:clamp(30px,4.6vw,52px);margin:0 auto 18px;max-width:16ch}.wed .b-band p{max-width:620px;margin:0 auto;line-height:1.75;font-weight:300;opacity:.92}.wed .b-services{max-width:900px;margin:0 auto;padding:clamp(56px,8vw,110px) 24px;text-align:center}.wed .b-svc{list-style:none;margin:36px 0 0;padding:0}.wed .b-svc li{padding:20px;border-bottom:1px solid rgba(255,255,255,.1);font-family:'Cormorant Garamond';font-size:clamp(22px,3vw,30px);color:#E7E2D6}.wed .b-svc li:first-child{border-top:1px solid rgba(255,255,255,.1)}.wed .b-gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:0 12px 12px}.wed .b-g{min-height:360px;background-size:cover;background-position:center}.wed .b-contact{text-align:center;padding:clamp(70px,10vw,130px) 24px;background:#0a130d}.wed .b-contact h2{font-size:clamp(34px,5vw,58px);margin:12px 0 10px;color:#F3ECD9}.wed .b-contact p{color:var(--muted);font-weight:300;margin:0 0 28px}.wed .b-logo{margin-top:40px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.4)}
@media(max-width:860px){.wed .b-split, .wed .b-grid, .wed .b-gallery{grid-template-columns:1fr}.wed .b-grid{grid-template-columns:1fr 1fr}.wed .b-split-img{order:-1;min-height:320px}.wed .b-g{min-height:300px}}
@media(max-width:480px){.wed .b-grid{grid-template-columns:1fr}}.wed .dc{background:#F6FAF7;color:#0B2E1B;--green:#009245;--green-d:#0B2E1B;--gold:#F0B429;--line:#E3ECE6}.wed .dc h2{font-weight:700;text-wrap:balance}.wed .dc h1{font-family:'Cormorant Garamond',serif;font-weight:600;text-wrap:balance}.wed .c-eyebrow{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--green);font-weight:600}.wed .c-eyebrow.gold{color:#9a6b00}.wed .c-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:30px;align-items:center;padding:clamp(32px,5vw,70px);max-width:1240px;margin:0 auto}.wed .c-badge{display:inline-block;background:#E7F4EC;color:var(--green);font-size:12px;font-weight:600;padding:7px 14px;border-radius:999px}.wed .c-hero h1{font-size:clamp(42px,6.5vw,82px);line-height:1.02;margin:16px 0 16px}.wed .c-hero h1 em{color:var(--green);font-style:italic}.wed .c-hero-text p{font-size:17px;line-height:1.7;color:#43564c;max-width:42ch}.wed .c-cta{display:flex;gap:12px;margin:26px 0 18px;flex-wrap:wrap}.wed .c-cta.center{justify-content:center}.wed .c-btn-green{background:var(--green);color:#fff;border-radius:999px;padding:13px 26px;font-weight:600;font-size:14.5px}.wed .c-btn-light{background:#fff;color:var(--green-d);border:1px solid var(--line);border-radius:999px;padding:13px 26px;font-weight:600;font-size:14.5px}.wed .c-btn-gold{background:var(--gold);color:#1a1200;border-radius:999px;padding:14px 28px;font-weight:700;font-size:14.5px}.wed .c-btn-outline{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.6);border-radius:999px;padding:13px 26px;font-weight:600}.wed .c-tags{display:flex;gap:8px;flex-wrap:wrap}.wed .c-tags span{background:#fff;border:1px solid var(--line);color:#43564c;border-radius:999px;padding:6px 13px;font-size:12.5px;font-weight:500}.wed .c-hero-media{padding:8px}.wed .c-hero-img{border-radius:22px;min-height:460px;background-size:cover;background-position:center;box-shadow:0 24px 60px rgba(11,46,27,.18)}.wed .c-intro{max-width:820px;margin:0 auto;padding:clamp(48px,7vw,90px) 24px;text-align:center}.wed .c-intro p{font-size:clamp(19px,2.6vw,26px);line-height:1.6;color:#2b3b32;font-weight:500}.wed .c-head{text-align:center;margin-bottom:34px}.wed .c-head h2{font-size:clamp(28px,3.6vw,40px);margin:8px 0 0}.wed .c-pillars{max-width:1200px;margin:0 auto;padding:clamp(20px,4vw,44px) 24px}.wed .c-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.wed .c-card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:26px 22px;box-shadow:0 10px 30px rgba(11,46,27,.05)}.wed .c-ico{width:46px;height:46px;border-radius:12px;background:#E7F4EC;color:var(--green);display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:14px}.wed .c-card h3{font-size:19px;margin:0 0 8px;font-weight:700}.wed .c-card p{font-size:14px;line-height:1.65;color:#51645a}.wed .c-feature{display:grid;grid-template-columns:1fr 1fr;align-items:center;max-width:1240px;margin:clamp(40px,6vw,80px) auto;border-radius:24px;overflow:hidden;background:#fff;border:1px solid var(--line)}.wed .c-feature-img{min-height:420px;background-size:cover;background-position:center}.wed .c-feature-text{padding:clamp(28px,4vw,56px)}.wed .c-feature-text h2{font-size:clamp(28px,3.6vw,42px);margin:10px 0 14px}.wed .c-feature-text p{color:#51645a;line-height:1.75;margin:0 0 12px;max-width:46ch}.wed .c-lead{color:var(--green)!important;font-weight:700;font-size:18px}.wed .c-services{max-width:1000px;margin:0 auto;padding:clamp(40px,6vw,80px) 24px}.wed .c-chips{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}.wed .c-chip{display:inline-flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:12px 20px;font-weight:600;font-size:15px;color:#213229}.wed .c-dot{width:9px;height:9px;border-radius:50%;background:var(--gold)}.wed .c-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:0 16px}.wed .c-strip-img{min-height:220px;border-radius:14px;background-size:cover;background-position:center}.wed .c-contact{padding:clamp(40px,6vw,90px) 24px}.wed .c-contact-card{max-width:900px;margin:0 auto;background:linear-gradient(135deg,#0B2E1B,#009245);color:#fff;border-radius:26px;padding:clamp(40px,6vw,72px);text-align:center}.wed .c-contact-card h2{font-size:clamp(30px,4.4vw,48px);margin:12px 0 10px;color:#fff}.wed .c-contact-card p{opacity:.9;margin:0 0 26px}
@media(max-width:860px){.wed .c-hero, .wed .c-grid, .wed .c-feature, .wed .c-strip{grid-template-columns:1fr}.wed .c-grid{grid-template-columns:1fr 1fr}.wed .c-strip{grid-template-columns:1fr 1fr}.wed .c-hero-img{min-height:340px}.wed .c-feature-img{min-height:280px}}
@media(max-width:480px){.wed .c-grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.wed *{scroll-behavior:auto}}.wed .nav{position:sticky;top:0;z-index:120;background:#fff;border-bottom:1px solid #e9e4d8;box-shadow:0 4px 18px rgba(11,46,27,.06)}.wed .nav-in{max-width:1280px;margin:0 auto;display:flex;align-items:center;gap:14px;padding:11px 20px;position:relative}.wed .nav-logo{display:flex;align-items:center}.wed .nav-logo img{height:40px;width:auto;display:block}.wed .nav-links{display:flex;align-items:center;gap:4px;margin-left:10px;flex:1}.wed .nav-item{position:relative}.wed .nav-top{font-family:'Jost',sans-serif;font-size:14.5px;font-weight:600;color:#0B2E1B;background:none;border:0;cursor:pointer;padding:10px 12px;border-radius:8px;display:inline-flex;align-items:center;gap:5px}.wed .nav-top i{font-style:normal;font-size:11px;opacity:.7}.wed .nav-top:hover{color:#009245;background:#f3f8f4}.wed .nav-drop{position:absolute;top:100%;left:0;min-width:240px;background:#fff;border:1px solid #e9e4d8;border-radius:12px;box-shadow:0 18px 40px rgba(11,46,27,.14);padding:8px;display:none;flex-direction:column;gap:2px}.wed .nav-item:hover .nav-drop{display:flex}.wed .nav-drop a{font-family:'Jost',sans-serif;font-size:14px;color:#2A3B30;text-decoration:none;padding:9px 12px;border-radius:8px;white-space:nowrap}.wed .nav-drop a:hover{background:#f3f8f4;color:#009245}.wed .nav-help{font-family:'Jost',sans-serif;font-size:14.5px;font-weight:600;color:#0B2E1B;text-decoration:none;padding:10px 12px;margin-left:auto}.wed .nav-help:hover{color:#009245}.wed .nav-cta{font-family:'Jost',sans-serif;font-size:14px;font-weight:700;color:#fff;background:#009245;text-decoration:none;padding:10px 18px;border-radius:999px;white-space:nowrap}.wed .nav-cta:hover{background:#0b7a3f}.wed .nav-burger{display:none;flex-direction:column;gap:5px;background:none;border:0;cursor:pointer;padding:8px;margin-left:auto}.wed .nav-burger span{width:24px;height:2px;background:#0B2E1B;display:block;border-radius:2px}
@media(max-width:860px){.wed .nav-burger{display:flex}.wed .nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;border-bottom:1px solid #e9e4d8;flex-direction:column;align-items:stretch;gap:0;padding:8px 14px 16px;box-shadow:0 18px 40px rgba(11,46,27,.12);margin-left:0}.wed .nav-links.open{display:flex}.wed .nav-item{position:static}.wed .nav-top{width:100%;text-align:left;justify-content:space-between}.wed .nav-drop{position:static;display:flex;box-shadow:none;border:0;padding:0 0 8px 12px;min-width:0}.wed .nav-help{margin-left:0;padding-left:12px}.wed .nav-cta{margin-top:10px;text-align:center}
}.wed .lb{position:fixed;inset:0;z-index:200;background:rgba(10,15,11,.94);display:none;align-items:center;justify-content:center}.wed .lb.open{display:flex}.wed .lb-img{max-width:92vw;max-height:88vh;object-fit:contain;border-radius:3px;box-shadow:0 20px 60px rgba(0,0,0,.5)}.wed .lb-btn{position:absolute;top:50%;transform:translateY(-50%);width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.35);color:#fff;font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.2s}.wed .lb-btn:hover{background:rgba(255,255,255,.16);border-color:#D8B25A}.wed .lb-prev{left:18px}.wed .lb-next{right:18px}.wed .lb-close{position:absolute;top:18px;right:20px;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.35);color:#fff;font-size:24px;cursor:pointer;transition:.2s}.wed .lb-close:hover{background:rgba(255,255,255,.16)}.wed .lb-count{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);color:rgba(255,255,255,.8);font-family:'Jost',sans-serif;font-size:13px;letter-spacing:.12em}
@media(max-width:480px){.wed .lb-btn{width:44px;height:44px;font-size:22px}.wed .lb-prev{left:8px}.wed .lb-next{right:8px}}
`;

const WED_HTML = `
  <section class="design da" id="design-a">
    <header class="a-hero">
      <div class="a-hero-text">
        <span class="eyebrow">Africa Tourism Solutions</span>
        <h1>Destination<br>Weddings</h1>
        <p class="a-hero-sub">A special place for a joyful celebration. Imagine celebrating your love in Africa — by the ocean, surrounded by nature, or in a setting that reflects your story.</p>
        <div class="a-cta">
          <a class="btn-gold" href="#a-plan">Start planning</a>
          <a class="btn-ghost-a" href="mailto:sales@africatourismsolutions.com?cc=infos@africatourismsolutions.com&amp;subject=Wedding%20enquiry%20-%20Destination%20Weddings">Contact us</a>
        </div>
      </div>
      <div class="a-hero-img" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/heroV.jpg)"></div>
    </header>

    <section class="a-intro">
      <p>Your love deserves a special celebration, one that meets your highest expectations. At Africa Tourism Solutions, we help you turn your wedding plans into a meaningful and singular moment.</p>
    </section>

    <section class="a-split">
      <div class="a-split-img" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/deco1.jpg)"></div>
      <div class="a-split-text">
        <span class="eyebrow">Your day, thoughtfully planned</span>
        <h2>Every couple has a different vision of their wedding</h2>
        <p>Whether you are dreaming of an intimate ceremony or a larger celebration with family and friends, we are here to help you bring it to life.</p>
        <p>From choosing the right venue to coordinating the details, we work with trusted local partners to create a celebration that reflects your style, traditions and wishes.</p>
      </div>
    </section>

    <section class="a-pillars-wrap">
      <span class="eyebrow center">Let us plan your wedding</span>
      <div class="a-pillars">
        <div class="a-pillar">
          <span class="a-num">01</span>
          <h3>Venue</h3>
          <p>We help you choose beautiful places to bring your loved ones together for this special occasion.</p>
        </div>
        <div class="a-pillar">
          <span class="a-num">02</span>
          <h3>Vendors</h3>
          <p>A selection of the best vendors to ensure you have a seamless celebration.</p>
        </div>
        <div class="a-pillar">
          <span class="a-num">03</span>
          <h3>Travel & accommodation</h3>
          <p>We organize and coordinate accommodation, airport transfers and local transportation for your guests.</p>
        </div>
        <div class="a-pillar">
          <span class="a-num">04</span>
          <h3>Photography</h3>
          <p>We capture the moments that matter the most and create lasting memories.</p>
        </div></div>
    </section>

    <section class="a-band" style="background-image:linear-gradient(rgba(16,32,24,.55),rgba(16,32,24,.55)),url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/deco2.jpg)">
      <div class="a-band-inner">
        <h2>A journey shared with the people who matter most</h2>
        <p>With our experience in travel and event coordination, we help make the entire stay enjoyable — from welcoming your guests to organising activities before or after the wedding. We’ve got your back, so you can spend more time enjoying every moment and less time worrying about logistics.</p>
      </div>
    </section>

    <section class="a-services">
      <span class="eyebrow center">Our wedding services</span>
      <ul class="a-svc-list">
          <li><span class="a-svc-n">01</span><span>Wedding planning & coordination</span></li>
          <li><span class="a-svc-n">02</span><span>Venue selection</span></li>
          <li><span class="a-svc-n">03</span><span>Décor & celebration</span></li>
          <li><span class="a-svc-n">04</span><span>Experiences & activities</span></li>
          <li><span class="a-svc-n">05</span><span>Photo & videography</span></li></ul>
    </section>

    <section class="a-grid-gallery">
      <span class="eyebrow center">Moments &amp; details</span>
      <div class="ag-grid"><button type="button" class="ag-tile" data-i="0" aria-label="Open photo 1" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g01.jpg)"></button><button type="button" class="ag-tile tall" data-i="1" aria-label="Open photo 2" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g14.jpg)"></button><button type="button" class="ag-tile" data-i="2" aria-label="Open photo 3" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g06.jpg)"></button><button type="button" class="ag-tile" data-i="3" aria-label="Open photo 4" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g02.jpg)"></button><button type="button" class="ag-tile" data-i="4" aria-label="Open photo 5" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g08.jpg)"></button><button type="button" class="ag-tile tall" data-i="5" aria-label="Open photo 6" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g15.jpg)"></button><button type="button" class="ag-tile" data-i="6" aria-label="Open photo 7" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g03.jpg)"></button><button type="button" class="ag-tile" data-i="7" aria-label="Open photo 8" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g09.jpg)"></button><button type="button" class="ag-tile" data-i="8" aria-label="Open photo 9" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g17.jpg)"></button><button type="button" class="ag-tile" data-i="9" aria-label="Open photo 10" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g04.jpg)"></button><button type="button" class="ag-tile tall" data-i="10" aria-label="Open photo 11" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g16.jpg)"></button><button type="button" class="ag-tile" data-i="11" aria-label="Open photo 12" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g10.jpg)"></button><button type="button" class="ag-tile" data-i="12" aria-label="Open photo 13" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g05.jpg)"></button><button type="button" class="ag-tile" data-i="13" aria-label="Open photo 14" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g18.jpg)"></button><button type="button" class="ag-tile" data-i="14" aria-label="Open photo 15" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g11.jpg)"></button><button type="button" class="ag-tile" data-i="15" aria-label="Open photo 16" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g12.jpg)"></button><button type="button" class="ag-tile" data-i="16" aria-label="Open photo 17" style="background-image:url(https://vnhupxlvexlkgxhntdrs.supabase.co/storage/v1/object/public/tour-photos/site/weddings/g13.jpg)"></button></div>
    </section>

    <footer class="a-contact" id="a-contact">
      <span class="eyebrow center gold">Let’s bring your wedding plans to life</span>
      <h2>Tell us about your dream wedding</h2>
      <p>And let’s create a celebration that feels just right for you.</p>
      <form id="a-plan" class="a-form" novalidate>
        <input type="hidden" name="access_key" value="050f6709-6ca3-40c2-a2a5-d38b33da8142">
        <input type="hidden" name="subject" value="Wedding enquiry — Destination Weddings (website)">
        <input type="hidden" name="from_name" value="ATS Wedding Page">
        <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off">
        <div class="a-form-grid">
          <label>Full name<input name="name" required></label>
          <label>Email<input type="email" name="email" required></label>
          <label>Phone / WhatsApp<input type="tel" name="phone" inputmode="tel" autocomplete="tel" placeholder="+221 …"></label>
          <label>Wedding date<input type="date" name="wedding_date"></label>
          <label>Number of guests<input type="number" min="1" name="guests"></label>
          <label>Location / region<input name="location" placeholder="Dakar, Saly, Saloum…"></label>
          <label class="full">Estimated budget (optional)<input name="budget" placeholder="e.g. 5,000,000 XOF / €8,000"></label>
          <label class="full">Tell us about your dream wedding<textarea name="message" rows="4"></textarea></label>
        </div>
        <button type="submit" class="btn-gold" id="wsubmit">Send my request</button>
        <div class="a-form-msg" id="wmsg"></div>
      </form>
      <div class="a-email-alt">Prefer email? <a href="mailto:sales@africatourismsolutions.com?cc=infos@africatourismsolutions.com&amp;subject=Wedding%20enquiry%20-%20Destination%20Weddings">Contact us directly</a></div>
      <div class="a-logo">ats · Africa Tourism Solutions</div>
    </footer>
  </section>
  <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo viewer">
    <button class="lb-close" id="lbClose" aria-label="Close">&times;</button>
    <button class="lb-btn lb-prev" id="lbPrev" aria-label="Previous">&#8249;</button>
    <img class="lb-img" id="lbImg" alt="Wedding photo">
    <button class="lb-btn lb-next" id="lbNext" aria-label="Next">&#8250;</button>
    <div class="lb-count" id="lbCount"></div>
  </div>`;

export default function WeddingsPage() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cleanups = [];

    // ---- lightbox ----
    const tiles = Array.prototype.slice.call(root.querySelectorAll(".ag-tile"));
    const urls = tiles.map((t) => {
      const bg = t.style.backgroundImage || getComputedStyle(t).backgroundImage;
      return bg.replace(/^url\(['"]?/, "").replace(/['"]?\)$/, "");
    });
    const lb = root.querySelector("#lb");
    const img = root.querySelector("#lbImg");
    const cnt = root.querySelector("#lbCount");
    let i = 0;
    const render = () => { img.src = urls[i]; cnt.textContent = (i + 1) + " / " + urls.length; };
    const open = (n) => { i = n; render(); lb.classList.add("open"); document.body.style.overflow = "hidden"; };
    const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; img.src = ""; };
    const go = (d) => { i = (i + d + urls.length) % urls.length; render(); };
    tiles.forEach((t, n) => { const h = () => open(n); t.addEventListener("click", h); cleanups.push(() => t.removeEventListener("click", h)); });
    const qc = (s) => root.querySelector(s);
    const onClose = () => close();
    const onPrev = (e) => { e.stopPropagation(); go(-1); };
    const onNext = (e) => { e.stopPropagation(); go(1); };
    qc("#lbClose").addEventListener("click", onClose);
    qc("#lbPrev").addEventListener("click", onPrev);
    qc("#lbNext").addEventListener("click", onNext);
    const onBack = (e) => { if (e.target === lb) close(); };
    lb.addEventListener("click", onBack);
    const onKey = (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    document.addEventListener("keydown", onKey);
    let sx = null;
    const onTS = (e) => { sx = e.touches[0].clientX; };
    const onTE = (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); sx = null; };
    lb.addEventListener("touchstart", onTS, { passive: true });
    lb.addEventListener("touchend", onTE, { passive: true });
    cleanups.push(() => {
      qc("#lbClose").removeEventListener("click", onClose);
      qc("#lbPrev").removeEventListener("click", onPrev);
      qc("#lbNext").removeEventListener("click", onNext);
      lb.removeEventListener("click", onBack);
      document.removeEventListener("keydown", onKey);
      lb.removeEventListener("touchstart", onTS);
      lb.removeEventListener("touchend", onTE);
      document.body.style.overflow = "";
    });

    // ---- enquiry form ----
    const f = root.querySelector("#a-plan");
    if (f) {
      const msg = root.querySelector("#wmsg");
      const btn = root.querySelector("#wsubmit");
      const ph = f.querySelector('input[name="phone"]');
      if (ph) {
        const onPh = () => { const v = ph.value; const plus = v.trim().charAt(0) === "+"; ph.value = (plus ? "+" : "") + v.replace(/[^0-9]/g, ""); };
        ph.addEventListener("input", onPh);
        cleanups.push(() => ph.removeEventListener("input", onPh));
      }
      const dt = f.querySelector('input[name="wedding_date"]');
      const _n = new Date();
      const today = _n.getFullYear() + "-" + String(_n.getMonth() + 1).padStart(2, "0") + "-" + String(_n.getDate()).padStart(2, "0");
      if (dt) dt.min = today;
      const onSubmit = (e) => {
        e.preventDefault();
        if (f.botcheck && f.botcheck.checked) return;
        msg.className = "a-form-msg";
        msg.textContent = "";
        const ni = f.querySelector('input[name="name"]');
        const ei = f.querySelector('input[name="email"]');
        const nm = ((ni && ni.value) || "").trim();
        const em = ((ei && ei.value) || "").trim();
        if (!nm) { msg.className = "a-form-msg err"; msg.textContent = "Please enter your name."; if (ni) ni.focus(); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { msg.className = "a-form-msg err"; msg.textContent = "Please enter a valid email address."; if (ei) ei.focus(); return; }
        if (dt && dt.value && dt.value < today) { msg.className = "a-form-msg err"; msg.textContent = "Please choose a future wedding date."; dt.focus(); return; }
        btn.disabled = true;
        const old = btn.textContent;
        btn.textContent = "Sending\u2026";
        const data = Object.fromEntries(new FormData(f).entries());
        fetch("https://vnhupxlvexlkgxhntdrs.supabase.co/functions/v1/wedding-enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        })
          .then((r) => r.json())
          .then((j) => {
            if (j.success) { f.reset(); msg.className = "a-form-msg ok"; msg.textContent = "Thank you! Your request has been sent \u2014 our team will reply within 24h."; }
            else { msg.className = "a-form-msg err"; msg.textContent = "Something went wrong. Please email sales@africatourismsolutions.com."; }
          })
          .catch(() => { msg.className = "a-form-msg err"; msg.textContent = "Network error. Please email sales@africatourismsolutions.com."; })
          .finally(() => { btn.disabled = false; btn.textContent = old; });
      };
      f.addEventListener("submit", onSubmit);
      cleanups.push(() => f.removeEventListener("submit", onSubmit));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <style>{WED_CSS}</style>
      <div className="wed" ref={ref} dangerouslySetInnerHTML={{ __html: WED_HTML }} />
    </>
  );
}
