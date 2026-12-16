// Independent travel illustration. Locations are laid out for readability, not to scale.
function atlas(){
 const ridge=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')"><path fill="#b3c9bb" d="M0 25 20 9 29 14 43 -6 55 7 60 4 87 25Z"/><path fill="#759f95" d="M26 25 43 -6 42 19 61 4 53 25Z"/><path fill="#fffdf5" d="M34 7 43 -6 54 6 45 3 42 7 39 4Z"/></g>';
 const grove=(x,y,n)=>Array.from({length:n},(_,i)=>'<use href="#fir" transform="translate('+(x+13*i)+' '+(y+Math.sin(i*4)*7)+') scale('+(1+Math.sin(i)*.25)+')"/>').join('');
 const palace=(x,y,k,roof='#db9b48')=>'<g transform="translate('+x+' '+y+') scale('+k+')" fill="'+roof+'"><path fill="#cdae85" d="M-45 0H45L40-8H-40Z"/><path fill="#a94936" d="M-37-8H37V-27H-37Z"/><path stroke="#f2c679" stroke-width="2" d="M-33-9V-25M-22-9V-25M-11-9V-25M0-9V-25M11-9V-25M22-9V-25M33-9V-25"/><path fill="#306268" d="M-40-25H40V-33H-40Z"/><path d="M-49-35Q-38-30-20-44H20Q38-30 49-35L42-27H-42Z"/><path fill="#944730" d="M-27-41H27V-48H-27Z"/><path d="M-39-52Q-26-48-14-62H14Q26-48 39-52L32-45H-32Z"/><path stroke="#fff1c4" fill="none" stroke-width="2" d="M-44-32Q0-29 44-32M-36-49H36M-16-62H16"/><path fill="#f2e9d2" d="M-13 0H13L8-9H-8Z"/></g>';
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-400 -400 1550 1520" width="3100" height="3040">
 <defs>
 <pattern id="bricks" width="82" height="59" patternUnits="userSpaceOnUse" patternTransform="rotate(-3)"><rect width="82" height="59" fill="#ebe8dc"/><path fill="none" stroke="#f6f3e9" stroke-width="2.6" d="M0 0V59H82V0H0M29 59V0M53 31V0M0 19H29M29 31H82M67 31V59M0 47H29"/></pattern>
 <pattern id="waves" width="20" height="8" patternUnits="userSpaceOnUse"><rect width="20" height="8" fill="#a5ccce"/><path d="M3 4H14" stroke="#cfe5dc" stroke-width="1.3"/></pattern>
 <g id="fir"><path stroke="#9f7954" stroke-width="1.8" d="M0 0v7"/><path fill="#56857a" d="M-6 2 -2-6H-5L0-17 5-6H2L6 2Z"/><path fill="#f8f7ec" d="M-4-9 0-17 4-9 0-11Z"/></g>
 <g id="tower"><path fill="#93654a" d="M-12 0 -10-23H10L12 0Z"/><path fill="#c39564" d="M-12 0 -10-23H3L4 0Z"/><path stroke="#e7d3a6" stroke-dasharray="4 2" stroke-width="5" d="M-12-23H12"/><path fill="#573e34" d="M-7-11V-17H-4V-11ZM-1-11V-17H2V-11ZM5-11V-17H8V-11Z"/></g>
 <path id="rings" d="M200 246H503Q555 246 555 294V516Q555 564 506 564H210Q160 564 160 520V285Q160 246 200 246ZM103 183H589Q622 183 622 218L637 537Q640 620 521 620H160Q87 620 87 548V227Q87 183 103 183ZM-120 447H890M-120 454H890M346 115V732M180 177 496 670M467 205V680M-10 337H689M114 498H736M233 278V670M136 385H699M383 423 856 117M-24 671 200 490M10 123 294 329M36 173 281 221"/>
 </defs>
 <rect x="-400" y="-400" width="1550" height="1520" fill="url(#bricks)"/>
 <path fill="#d3dfce" d="M-400 513Q-112 282 28 237T316 76Q444 3 715 117T1150 16V-400H-400Z"/>
 <path fill="#c3d6c4" d="M-400 280Q22 17 193 52T418-22Q467-45 641 40T1150-12V-400H-400Z"/>
 <path d="M-150 373Q-3 225 109 284T277 352Q302 394 236 422T73 464Q-12 512 139 690L350 740 897 661M418 293Q514 349 585 304T851 326M616 256Q565 346 611 404T931 431" stroke="#b7d6d6" fill="none" stroke-width="10"/>
 <use href="#rings" stroke="#ded9c6" fill="none" stroke-width="8"/><use href="#rings" stroke="#fffdf4" fill="none" stroke-width="5"/>
 <g fill="#cadbc2"><path d="M-30 72Q54 50 124 98L101 225H-18Z"/><path d="M113 60H238V136H103Z"/><rect x="359" y="57" width="89" height="108" rx="13"/><rect x="305" y="299" width="85" height="32" rx="9"/><rect x="388" y="543" width="99" height="71" rx="8"/><rect x="560" y="365" width="49" height="69" rx="6"/><rect x="113" y="327" width="42" height="74" rx="6"/><path d="M230 249Q318 292 299 344L268 420 240 413Q285 345 222 295Z"/></g>
 <path fill="url(#waves)" d="M639 87Q652 78 671 83T702 79Q723 84 704 98T679 107Q660 100 648 104T639 87Z"/>
 <path fill="url(#waves)" d="M15 161Q20 117 66 116Q103 130 92 182Q86 203 43 207Q0 197 15 161M113 113Q148 108 137 81Q170 69 162 96L210 116 189 127Q127 129 113 113M194 253Q206 231 218 242L270 284Q288 294 282 317Q257 321 256 301L208 269Z M283 329Q307 348 287 369L290 424L257 427Q261 408 274 391L266 347Z"/>
 <g fill="#d4b498"><rect x="308" y="350" width="75" height="79"/><rect x="320" y="451" width="50" height="37"/></g><rect x="305" y="347" width="81" height="85" stroke="#9ec6ca" stroke-width="4" fill="none"/>
 <g fill="#818e81" font-size="16" font-family="serif" letter-spacing="5"><text x="15" y="316">海淀</text><text x="185" y="414">西城</text><text x="446" y="420">东城</text><text x="654" y="379">朝阳</text><text x="116" y="580">丰台</text></g>
 <g fill="#8a9e92" font-size="10" font-family="sans-serif" letter-spacing="3"><text x="24" y="465">长安街</text><text x="500" y="459">东长安街</text><text x="556" y="612">南三环</text><text x="265" y="96">北四环</text><text x="547" y="191">北三环</text><text x="118" y="504">广安门</text></g>
 ${ridge(-16,59,1.2)}${ridge(33,50,.7)}${ridge(408,46,1.4)}${ridge(629,44,1.3)}${ridge(687,57,1.1)}
 ${grove(26,226,5)}${grove(87,87,3)}${grove(163,322,3)}${grove(100,400,4)}${grove(551,389,5)}${grove(561,547,4)}${grove(527,82,3)}${grove(661,72,5)}${grove(360,610,3)}${grove(276,571,3)}
 <g fill="none" stroke-linecap="round"><path d="M492 49Q510 26 533 32T580 20Q607-23 651 27T710 14" stroke="#946345" stroke-width="10"/><path d="M492 46Q510 23 533 29T580 17Q607-26 651 24T710 11" stroke="#d4ad7a" stroke-width="6" stroke-dasharray="4 2"/></g>
 <use href="#tower" x="517" y="35"/><use href="#tower" x="604" y="3"/><use href="#tower" x="675" y="40"/>
 ${palace(345,381,.83)}${palace(346,222,.69,'#416e73')}${palace(344,451,.44)}${palace(50,147,.68,'#426f6d')}${palace(496,254,.62)}${palace(345,319,.4,'#537c73')}
 <g transform="translate(421,561)"><path stroke="#ae5241" d="M-22-3H22M-18-16H18M-13-28H13" stroke-width="12"/><path fill="#325f75" d="M-32-9Q-6-14 0-21Q6-14 32-9L26-6H-26ZM-26-22Q-9-24 0-32Q9-24 26-22L22-19H-22ZM-20-34Q-6-37 0-47Q6-37 20-34L16-31H-16Z"/><circle cy="-48" r="3.5" fill="#d6a65a"/><path fill="#fffbef" d="M-27 0H27L32 6H-32Z"/></g>
 <g transform="translate(183,91)" fill="#b09b7d" stroke="#faf6e8" stroke-width="1.6"><path d="M-34 0V-19H-21V-12H-14V-29H14V-14H20V-19H34V0H7V-11Q0-21-7-11V0Z"/><path d="M-36-21H-18M-15-30H15M18-21H36M-24-17V0M23-17V0"/></g>
 <g transform="translate(398,103)" fill="#ba7254" stroke="#ffede2" stroke-width="1.7"><path d="M-32-22Q0-30 32-22L25-3Q0 4-25-3Z"/><ellipse cy="-22" rx="30" ry="5"/><path fill="none" d="M-30-16L9-2 23-18-9-2-20-20-5-2 31-22M-27-6 2-17 25-3"/></g>
 <g fill="#57868a" font-family="sans-serif" font-size="33"><text x="670" y="146">✈</text><text x="427" y="667">✈</text></g>
 <g transform="translate(44 545)" fill="#6d8b80"><text y="-33" x="-4" font-size="13">N</text><path d="M0-26 10 9 0 3-10 9Z"/><path d="M0-23 0 2-8 7Z" fill="#fffdf6"/></g>
 </svg>`.replaceAll(' href=', ' xlink:href=')
}
