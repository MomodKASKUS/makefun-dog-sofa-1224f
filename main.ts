// A golden retriever sits proudly in the middle of an exploded sofa,
// wearing an expression of complete innocence while cushion fluff
// covers the room, the rug, and the top of its own head.
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
const r = rnd(122401);
const fluff = (n, cx, cy, spread, maxR) => Array.from({ length: n }, () => {
  const a = r() * Math.PI * 2, d = Math.pow(r(), 0.6) * spread;
  const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.55;
  const rad = 8 + r() * maxR, tone = ["#ffffff", "#fff6e8", "#f3e9d7", "#ffe9c9"][Math.floor(r() * 4)];
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" fill="${tone}"/><circle cx="${(x - rad * 0.35).toFixed(1)}" cy="${(y - rad * 0.3).toFixed(1)}" r="${(rad * 0.55).toFixed(1)}" fill="#ffffff" opacity="0.85"/>`;
}).join("");
const feathers = (n) => Array.from({ length: n }, () => {
  const x = 90 + r() * 844, y = 120 + r() * 620, rot = Math.floor(r() * 360), s = 0.6 + r();
  return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${rot}) scale(${s.toFixed(2)})"><path d="M0 -26 C14 -10 14 14 0 30 C-14 14 -14 -10 0 -26Z" fill="#fffdf6" stroke="#e8dcc4" stroke-width="2"/><path d="M0 -22 L0 28" stroke="#e0d0ae" stroke-width="2"/></g>`;
}).join("");
const pawPrints = [[250, 880], [330, 915], [700, 900], [790, 865], [620, 935]].map(([x, y]) =>
  `<g fill="#c99a63" opacity="0.55"><ellipse cx="${x}" cy="${y}" rx="17" ry="13"/><circle cx="${x - 20}" cy="${y - 15}" r="7"/><circle cx="${x - 7}" cy="${y - 21}" r="7"/><circle cx="${x + 7}" cy="${y - 21}" r="7"/><circle cx="${x + 20}" cy="${y - 15}" r="7"/></g>`).join("");

export const description = "A proud golden retriever sits upright amid the exploded remains of a sofa, cushion fluff everywhere including on its head, looking sideways with theatrical innocence as if nothing happened.";

export const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
<defs>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e3c3"/><stop offset="1" stop-color="#eecfa8"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a4a"/><stop offset="1" stop-color="#8a5a33"/></linearGradient>
<radialGradient id="sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffd166"/></radialGradient>
<linearGradient id="sofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7f8f"/><stop offset="1" stop-color="#35606f"/></linearGradient>
<linearGradient id="fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2b95e"/><stop offset="1" stop-color="#d98e35"/></linearGradient>
</defs>
<rect width="1024" height="700" fill="url(#wall)"/>
<rect y="700" width="1024" height="324" fill="url(#floor)"/>
${[0,1,2,3,4,5].map(i=>`<path d="M0 ${745+i*48} H1024" stroke="#7a4e2a" stroke-width="4" opacity="0.5"/>`).join("")}
${[120,360,640,880].map(x=>`<path d="M${x} 700 L${x-70} 1024" stroke="#7a4e2a" stroke-width="4" opacity="0.35"/>`).join("")}
<!-- window with afternoon light -->
<g><rect x="66" y="70" width="250" height="330" rx="14" fill="#bfe6f2" stroke="#8a5a33" stroke-width="14"/>
<circle cx="245" cy="145" r="42" fill="url(#sun)"/>
<path d="M66 330 Q150 270 225 325 T316 320 V400 H66Z" fill="#8fbf7f"/>
<path d="M191 70 V400 M66 235 H316" stroke="#8a5a33" stroke-width="10"/>
<path d="M66 70 h52 v330 h-30 q-22-165 -22-330Z" fill="#c65d4e" opacity="0.92"/>
<path d="M316 70 h-52 v330 h30 q22-165 22-330Z" fill="#c65d4e" opacity="0.92"/></g>
<polygon points="316,400 700,760 520,820 180,470" fill="#fff2b8" opacity="0.28"/>
<!-- crooked picture, knocked askew by the explosion -->
<g transform="rotate(-9 800 190)"><rect x="700" y="95" width="205" height="165" rx="8" fill="#fff8ea" stroke="#7a4e2a" stroke-width="12"/>
<circle cx="765" cy="155" r="26" fill="#ffd166"/><path d="M715 245 Q770 175 820 225 T895 215 V250 H715Z" fill="#7fb069"/>
<path d="M835 140 q14-16 28 0 q-14 8-28 0Z" fill="#4f7f8f"/></g>
<!-- floor lamp, shade tilted -->
<g><path d="M945 690 V360" stroke="#5b4632" stroke-width="12"/><ellipse cx="945" cy="700" rx="52" ry="14" fill="#5b4632"/>
<g transform="rotate(16 945 315)"><polygon points="885,360 1005,360 972,262 918,262" fill="#f4a261"/><polygon points="885,360 1005,360 995,332 895,332" fill="#e76f51"/></g>
<circle cx="945" cy="345" r="20" fill="#ffe9a8"/></g>
<!-- rug -->
<ellipse cx="512" cy="855" rx="455" ry="140" fill="#a63d40"/>
<ellipse cx="512" cy="855" rx="395" ry="112" fill="#c65d4e"/>
<ellipse cx="512" cy="855" rx="320" ry="84" fill="#e9c46a" opacity="0.55"/>
<!-- the sofa: back, arms, torn cushions -->
<g>
<rect x="150" y="430" width="724" height="250" rx="58" fill="url(#sofa)"/>
<rect x="185" y="455" width="300" height="190" rx="42" fill="#5d8d9d"/>
<rect x="540" y="455" width="300" height="190" rx="42" fill="#5d8d9d"/>
<path d="M250 500 q60 45 20 105 M760 490 q-55 60 -10 120" stroke="#2f5563" stroke-width="9" fill="none" stroke-linecap="round"/>
<!-- gaping tear in the left back cushion -->
<path d="M255 520 L330 565 L275 600 L355 640 L270 665 L300 590 L225 600 L285 555Z" fill="#264653"/>
<path d="M255 520 L330 565 L275 600 L355 640" fill="none" stroke="#17323d" stroke-width="7" stroke-linejoin="round"/>
<rect x="120" y="545" width="130" height="235" rx="52" fill="#416f7e"/>
<rect x="774" y="545" width="130" height="235" rx="52" fill="#416f7e"/>
<rect x="215" y="640" width="285" height="105" rx="34" fill="#6b9dab" transform="rotate(-5 357 692)"/>
<rect x="525" y="640" width="285" height="105" rx="34" fill="#6b9dab" transform="rotate(4 667 692)"/>
<!-- split seam on right seat cushion -->
<path d="M585 675 q80-28 165 5 q-70 38-165-5Z" fill="#264653"/>
<rect x="185" y="770" width="34" height="55" fill="#5b4632"/><rect x="805" y="770" width="34" height="55" fill="#5b4632"/>
</g>
<!-- one cushion launched onto the floor, one on the lamp side -->
<g transform="rotate(-18 215 845)"><rect x="120" y="790" width="195" height="110" rx="36" fill="#e9c46a"/><path d="M150 815 q65 40 135 5" stroke="#c79a3b" stroke-width="7" fill="none"/><circle cx="217" cy="845" r="10" fill="#c79a3b"/></g>
<g transform="rotate(24 845 800)"><rect x="765" y="750" width="165" height="98" rx="32" fill="#e76f51"/><path d="M790 775 q55 35 115 4" stroke="#b44a32" stroke-width="7" fill="none"/></g>
<!-- stuffing bursting from the tear and seam -->
${fluff(26, 300, 590, 120, 30)}
${fluff(20, 665, 678, 105, 26)}
${fluff(30, 512, 800, 330, 24)}
${feathers(26)}
<!-- THE DOG: chest out, chin up, innocence at maximum -->
<g>
<ellipse cx="512" cy="838" rx="205" ry="34" fill="#000000" opacity="0.18"/>
<!-- tail wagging behind, blur arcs -->
<path d="M655 770 Q790 720 805 610 Q745 700 640 715Z" fill="#e8a84c"/>
<path d="M800 585 q45 55 12 125 M845 565 q55 75 15 165" stroke="#d98e35" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.55"/>
<!-- haunches and body -->
<ellipse cx="405" cy="760" rx="105" ry="92" fill="url(#fur)"/>
<ellipse cx="620" cy="760" rx="105" ry="92" fill="url(#fur)"/>
<path d="M512 455 C410 455 372 575 385 705 C395 805 450 845 512 845 C574 845 629 805 639 705 C652 575 614 455 512 455Z" fill="url(#fur)"/>
<path d="M512 540 C455 540 430 635 442 725 C450 795 478 830 512 830 C546 830 574 795 582 725 C594 635 569 540 512 540Z" fill="#ffe3b3"/>
${[0,1,2,3,4].map(i=>`<path d="M${468+i*22} 600 q10 55 -4 105" stroke="#f0c078" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.8"/>`).join("")}
<!-- front legs planted like a statue -->
<path d="M438 680 h58 v140 q0 26-29 26 q-29 0-29-26Z" fill="#eaa64e"/>
<path d="M528 680 h58 v140 q0 26-29 26 q-29 0-29-26Z" fill="#eaa64e"/>
<ellipse cx="467" cy="848" rx="46" ry="24" fill="#f6c26b"/><ellipse cx="557" cy="848" rx="46" ry="24" fill="#f6c26b"/>
<path d="M448 838 v18 M467 834 v20 M486 838 v18 M538 838 v18 M557 834 v20 M576 838 v18" stroke="#c47f2e" stroke-width="6" stroke-linecap="round"/>
<!-- a suspicious scrap of sofa fabric under one paw -->
<path d="M505 862 l70-14 22 30-58 20-42-12Z" fill="#4f7f8f"/><path d="M520 862 l48-8" stroke="#264653" stroke-width="5"/>
<!-- ears -->
<path d="M408 330 C350 345 338 450 378 515 C405 558 452 540 458 480 C463 420 445 318 408 330Z" fill="#c97e2c"/>
<path d="M616 330 C674 345 686 450 646 515 C619 558 572 540 566 480 C561 420 579 318 616 330Z" fill="#c97e2c"/>
<path d="M405 365 C375 390 372 465 395 505 M619 365 C649 390 652 465 629 505" stroke="#a8641f" stroke-width="8" fill="none" stroke-linecap="round"/>
<!-- head held high -->
<ellipse cx="512" cy="395" rx="138" ry="128" fill="url(#fur)"/>
<path d="M430 300 q82-52 164 0 q-30-58-82-58 q-52 0-82 58Z" fill="#f6c26b"/>
<!-- muzzle -->
<ellipse cx="512" cy="462" rx="76" ry="58" fill="#ffe3b3"/>
<ellipse cx="512" cy="432" rx="34" ry="25" fill="#3a2a22"/>
<ellipse cx="500" cy="423" rx="11" ry="7" fill="#ffffff" opacity="0.75"/>
<path d="M512 457 v18 M512 475 q-28 24-58 8 M512 475 q28 24 58 8" stroke="#8a5a33" stroke-width="7" fill="none" stroke-linecap="round"/>
<!-- tongue lolling, unbothered -->
<path d="M488 492 q24 52 48 0 q-4 44-24 44 q-20 0-24-44Z" fill="#ef7d9b"/>
<path d="M512 500 v30" stroke="#d95d7f" stroke-width="5" stroke-linecap="round"/>
<!-- eyes glancing sideways, brows raised in innocence -->
<ellipse cx="455" cy="385" rx="21" ry="24" fill="#ffffff"/><ellipse cx="569" cy="385" rx="21" ry="24" fill="#ffffff"/>
<circle cx="446" cy="388" r="12" fill="#3a2a22"/><circle cx="560" cy="388" r="12" fill="#3a2a22"/>
<circle cx="442" cy="383" r="4" fill="#ffffff"/><circle cx="556" cy="383" r="4" fill="#ffffff"/>
<path d="M425 338 q32-20 62-6 M537 332 q30-14 62 6" stroke="#a8641f" stroke-width="10" fill="none" stroke-linecap="round"/>
<ellipse cx="415" cy="445" rx="26" ry="15" fill="#f2a65a" opacity="0.65"/><ellipse cx="609" cy="445" rx="26" ry="15" fill="#f2a65a" opacity="0.65"/>
<!-- collar with tag -->
<path d="M432 505 q80 42 160 0 l-8 34 q-72 34-144 0Z" fill="#c0392b"/>
<circle cx="512" cy="552" r="19" fill="#f4d35e" stroke="#c79a3b" stroke-width="5"/>
<path d="M512 540 l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#c79a3b"/>
<!-- fluff perched on its head like a tiny hat -->
${fluff(9, 512, 252, 62, 24)}
</g>
${fluff(16, 180, 905, 120, 20)}
${fluff(16, 855, 905, 120, 20)}
${pawPrints}
<!-- chew toy, untouched, the perfect alibi -->
<g transform="rotate(-14 150 955)"><rect x="105" y="940" width="90" height="30" rx="15" fill="#e76f51"/><circle cx="105" cy="940" r="20" fill="#e76f51"/><circle cx="105" cy="970" r="20" fill="#e76f51"/><circle cx="195" cy="940" r="20" fill="#e76f51"/><circle cx="195" cy="970" r="20" fill="#e76f51"/></g>
<!-- revision detail: springs sprung, torn fabric ribbons, dust in the sunbeam -->
<g fill="none" stroke="#9aa5ad" stroke-width="7" stroke-linecap="round">
<path d="M300 640 q-26-18 0-34 q26-16 0-34 q-24-16-2-32"/>
<path d="M668 700 q24-20 0-36 q-24-15 0-33 q22-16 2-32"/>
<path d="M205 745 q-22-16 0-30 q22-14 0-30"/></g>
<g><path d="M330 585 q70 18 92 78 l-34 12 q-16-48-72-62Z" fill="#416f7e"/>
<path d="M585 688 q62-6 104 30 l-26 24 q-34-28-84-30Z" fill="#416f7e"/>
<path d="M250 650 q-44 40-40 92 l36 4 q0-46 30-76Z" fill="#5d8d9d"/></g>
${Array.from({length:22},()=>{const x=250+r()*560,y=380+r()*420;return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2.5+r()*4).toFixed(1)}" fill="#fff6d8" opacity="0.8"/>`;}).join("")}
${fluff(12, 512, 905, 260, 17)}
<!-- chew marks on the armrest, and a paw smudge on the wall -->
<path d="M150 600 q18 14 8 34 M178 592 q18 16 8 38 M206 590 q16 16 6 36" stroke="#2f5563" stroke-width="7" fill="none" stroke-linecap="round"/>
<g fill="#d9c39a" opacity="0.65" transform="translate(512 150) rotate(-14)"><ellipse cx="0" cy="10" rx="26" ry="20"/><circle cx="-32" cy="-14" r="10"/><circle cx="-11" cy="-24" r="10"/><circle cx="11" cy="-24" r="10"/><circle cx="32" cy="-14" r="10"/></g>
<!-- a second toy, a ball, rolled into the corner untouched -->
<circle cx="922" cy="952" r="38" fill="#2a9d8f"/><path d="M890 928 q32 26 64 4 M896 972 q28-22 54-6" stroke="#f4d35e" stroke-width="9" fill="none"/>
</svg>`;

console.log(svg.length);
