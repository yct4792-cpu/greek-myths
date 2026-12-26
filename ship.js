// The opening picture: Odysseus tied to the mast while the Sirens sing, drawn like a black-figure vase.
const SHIP=wide=>{
 const G='#1a120e',C='#d9682f',R='#8a1c3c',W='#fbeee4';
 let o='';
 // sea: rows of running waves
 const wave=(y,s,f)=>{let d=`M-900 ${y+200}V${y}`;for(let x=-900;x<1440;x+=s)d+=`c${s*.2} ${-s*.5} ${s*.75} ${-s*.55} ${s*.8} ${-s*.12}c${s*.02} ${s*.16} ${-s*.2} ${s*.2} ${-s*.24} ${s*.06}c${-s*.02} ${s*.16} ${s*.24} ${s*.2} ${s*.44} ${s*.06}`;return `<path d="${d}V${y+200}z" fill="${f}"/>`};
 // rowers
 let row='',oars='';
 for(let i=0;i<8;i++){if(i==4)continue;const x=468+i*56;
  row+=`<g transform="translate(${x} 352)"><path d="M-15 40C-17 14-8 2 4 2c11 0 15 10 15 22v16z" fill="${G}"/><circle cx="8" cy="-10" r="11.5" fill="${G}"/><path d="M14-6l8 3-7 5zM-4-14c-2-12 14-14 20-6-8-1-12 2-14 8z" fill="${G}"/><path d="M-3-13c6-4 12-5 19-4" stroke="${R}" stroke-width="3.5" fill="none"/><path d="M2 14c10 8 20 10 30 6" stroke="${C}" stroke-width="1.8" fill="none"/></g>`;
  oars+=`<path d="M${x+30} 374L${x-34} 478" stroke="${G}" stroke-width="6"/><path d="M${x-28} 462l-16 28 10 5 14-30z" fill="${G}"/>`}
 const siren=(x,y,s,f=1)=>`<g transform="translate(${x} ${y}) scale(${s*f} ${s})"><path d="M-70 26C-40-6-6-20 26-14c16 3 24 14 22 28-3 20-26 32-54 30-22-2-34-10-46-10l-34 12 8-14-20 2z" fill="${G}"/><path d="M-52 18C-34 0-8-8 16-4M-46 28C-28 14-6 6 16 8M-34 36C-20 26-4 20 14 20" stroke="${W}" stroke-width="3" fill="none"/><path d="M22-6C20-26 24-40 38-46c16-6 30 4 28 20-1 8 4 10 2 13l-6 2c0 10-8 12-16 10l-4 8z" fill="${G}"/><path d="M22-24C16-52 40-66 60-50c-12-2-18 4-20 14-3 10-8 14-18 12z" fill="${G}"/><path d="M27-38c8-8 18-12 30-10" stroke="${R}" stroke-width="4" fill="none"/><circle cx="55" cy="-28" r="2.6" fill="${C}"/><path d="M-4 42v24M12 42v24M-12 68h16M4 68h16" stroke="${G}" stroke-width="5" stroke-linecap="round"/></g>`;
 o+=`<circle cx="1130" cy="132" r="74" fill="${W}" opacity=".92"/><path d="M1130 34V10M1130 254v-24M1032 132h-24M1252 132h-24M1061 63l-17-17M1216 218l-17-17M1199 63l17-17M1044 218l17-17" stroke="${W}" stroke-width="9" opacity=".92"/>`;
 // rocks and sirens
 o+=`<path d="M1010 520c10-90 40-100 58-170 8-34 40-30 60-10 30 30 60 6 88 50 26 40 60 60 74 130z" fill="${G}"/><path d="M1080 372c-14 40-28 60-36 110M1150 366c4 40 22 70 24 120M1214 416c8 24 24 40 30 70" stroke="${C}" stroke-width="3" fill="none"/>`;
 o+=siren(1128,276,1,-1)+siren(872,24,.8,-1);
 // sail and mast
 o+=`<path d="M690 60h12v316h-12z" fill="${G}"/><path d="M500 84C560 74 830 74 892 84c14 60 14 116-2 164-60-26-330-26-388 0-16-50-16-106-2-164z" fill="${W}"/><path d="M500 84C560 74 830 74 892 84l4 24C830 96 560 96 497 108zM502 248c58-26 328-26 388 0l5-20c-70-26-330-26-398 0z" fill="${R}"/><path d="M590 98v132M640 95v128M752 95v128M802 98v132" stroke="${G}" stroke-width="2.2" opacity=".55"/><path d="M484 78h424v10H484z" fill="${G}"/><path d="M696 62L372 330M696 62l330 262" stroke="${G}" stroke-width="3" fill="none"/>`;
 // Odysseus at the mast
 o+=`<g><path d="M672 378c-4-50 0-86 6-106 8-14 32-14 40 0 6 20 10 56 6 106z" fill="${G}"/><circle cx="700" cy="244" r="17" fill="${G}"/><path d="M712 246l12 5-10 6zM700 262c12 4 22 0 22 0l-10 16zM682 240c0-22 30-26 38-10-12 0-16 6-18 14z" fill="${G}"/><path d="M684 236c10-9 22-11 34-7" stroke="${R}" stroke-width="5" fill="none"/><circle cx="709" cy="243" r="2.6" fill="${C}"/><path d="M672 298l52 8M671 314l53 8M671 332l54 6M672 350l54 4" stroke="${W}" stroke-width="5"/></g>`;
 o+=row;
 // hull
 o+=`<path d="M300 236c-22 6-34 28-24 50 4-14 14-20 26-18-18 26-20 60 8 104l22 30c8 44 40 64 90 64h500c50 0 82-20 104-58l66-10-52-18c0-24 6-40 16-54l-40 4c-10 24-28 38-60 40-120 10-420 14-560 2-54-6-92-54-96-136z" fill="${G}"/><path d="M372 404c200 18 430 18 616-2" stroke="${C}" stroke-width="4" fill="none"/><path d="M420 440c180 10 380 10 540 0" stroke="${W}" stroke-width="5" stroke-dasharray="5 13" fill="none"/>`;
 o+=`<path d="M962 424c14-18 46-18 60 0-14 16-46 16-60 0z" fill="${W}"/><circle cx="992" cy="423" r="9" fill="${G}"/><path d="M956 408c18-18 50-20 74-4" stroke="${W}" stroke-width="4" fill="none"/>`;
 // helmsman
 o+=`<g><path d="M352 380c-8-46 2-72 22-72s32 28 26 72z" fill="${G}"/><circle cx="384" cy="290" r="15" fill="${G}"/><path d="M394 292l11 5-9 5zM366 288c0-20 26-24 34-10-10 0-14 6-16 12z" fill="${G}"/><path d="M384 336l-56 60M330 392L296 486" stroke="${G}" stroke-width="8"/><path d="M368 284c8-8 18-10 30-6" stroke="${R}" stroke-width="4" fill="none"/></g>`;
 o+=wave(478,74,G)+oars;
 // dolphins
 const dol=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 30C14 4 46-8 76 4c12 0 22 6 28 14-10 0-18 2-24 6C62 14 34 16 16 34L4 50C6 40 4 34 0 30zM44-2l18-16 2 20z" fill="${G}"/>`;
 o+=(wide?dol(60,436,1.1)+dol(-230,446,.8):dol(110,372,1.3)+dol(214,418,.9));
 return `<svg viewBox="${wide?"-330 -180 1630 720":"0 0 1400 540"}" preserveAspectRatio="${wide?"xMaxYMax":"xMidYMax"} slice" role="img" aria-label="Odysseus tied to the mast of his ship while the Sirens sing">${o}</svg>`;
};
