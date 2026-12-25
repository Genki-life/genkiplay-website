// Original desk crew. Every illustration uses the same character parts.
const ink='#211e2c', line='stroke="'+ink+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
function picture(viewBox,body,cls=''){
  return '<svg class="'+cls+'" aria-hidden="true" viewBox="'+viewBox+'" fill="none" xmlns="http://www.w3.org/2000/svg"><g '+line+'>'+body+'</g></svg>';
}
function at(x,y,s,body,rot=0){return '<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+s+')">'+body+'</g>'}
const spark=(x,y,s=1,fill='#fff475')=>at(x,y,s,'<path fill="'+fill+'" d="M0-24Q3-3 19 0Q3 4 0 24Q-3 4-19 0Q-3-3 0-24Z"/>');
function pet(type=0,face='smile',color='#ff8140',hands=true){
 const cat=type===0,rabbit=type===1,dog=type===2;
 const fur=['#ffaa48','#fffaf0','#b99afa','#9be3bf'][type];
 const ears=cat?`<path fill="${fur}" d="M-91-8L-91-84Q-92-100-77-94L-30-67Q-1-74 29-67L76-94Q92-101 91-83L91-7"/>
 <path fill="#ff8985" stroke="none" d="M-79-38V-79L-45-58M78-38V-79L46-58"/>`:rabbit?`<path fill="${fur}" d="M-62-39Q-103-169-53-163Q-17-164-18-51M11-58Q25-191 68-157Q97-133 54-36"/><path stroke="#ffc4ba" stroke-width="15" d="M-51-130l10 54M49-128L34-80"/>`:dog?'<path fill="#7956c1" d="M-34-60Q-90-110-117-27T-70 15M33-60Q92-109 119-27T70 15"/>':`<g fill="${fur}"><circle cx="-53" cy="-54" r="33"/><circle cx="53" cy="-54" r="33"/></g>`;
 const arm=(side)=>`<g transform="scale(${side} 1)"><g class="wave"><path d="M49 91Q106 85 144-38" stroke-width="46"/><path d="M49 91Q106 85 144-38" stroke="${fur}" stroke-width="38"/>
 <path fill="${fur}" d="M125-29Q111-40 114-53Q116-61 128-55Q124-79 138-73Q143-94 154-77Q168-85 168-65Q181-62 169-39L162-30"/><path d="M137-69l1 5m15-9-1 6m13 4-3 5" stroke-width="3"/>
 <g stroke="none" fill="#ff8176"><ellipse cx="146" cy="-45" rx="10" ry="8"/><circle cx="134" cy="-57" r="3"/><circle cx="146" cy="-61" r="3"/><circle cx="158" cy="-54" r="3"/></g>
 ${cat?'<path d="M112 3l18 6-24 4M104 28l15 4-23 7" fill="#e36b28" stroke="none"/>':''}
 <path d="M57 136L50 76L84 42L125 76L90 119Z" fill="${color}"/><path d="M80 51l36 32" stroke-width="3"/></g></g>`;
 const eyes=face==='happy'||face==='calm'?'<path stroke-width="6.8" d="'+(face==='happy'?'M-55-4q13-17 25 0M30-4q13-17 25 0':'M-54-4q12 12 23 0M31-4q12 12 23 0')+'"/>':[-1,1].map(i=>at(i*41,-4,1,`<ellipse fill="white" rx="${face==='oops'?21:13}" ry="${face==='oops'?23:17}"/><ellipse cx="4" cy="-2" rx="6" ry="10" fill="${ink}"/>`)).join('');
 const glasses=cat?`<g stroke-width="5.5"><circle cx="-43" cy="-3" r="33"/><circle cx="43" cy="-3" r="33"/><path d="M-10-6Q0-12 10-6M-76-10l-20-6M76-10l20-6"/></g><path d="M-66-10q4-11 13-14M20-10q4-11 13-14" stroke="#fff5dd" stroke-width="5"/>`:'';
 return `<g>${hands?arm(1)+arm(-1):''}
 <path fill="${color}" d="M-80 158L-70 84Q-63 50-29 49H30Q67 52 71 89L81 158Z"/><path fill="white" d="M-47 60l20 32L0 69l27 23L47 60"/><path fill="#ef5657" d="M-15 81L0 68l15 13-8 11 13 48-20 15-20-15 13-48Z"/><path d="M-5 93H6"/>
 <g class="head">${ears}
 <path fill="${fur}" d="M-94-20Q-74-69 0-69Q73-69 94-20Q130 65 0 65Q-128 65-94-20Z"/>
 ${cat?'<path fill="#ffaa48" stroke="none" d="M-89-9V-37L-54-61L-28-65Q0-71 28-65L54-61 89-37V-9Z"/><path stroke="#dc681f" stroke-width="11" d="M-20-59l4 12M0-61v19M20-59l-4 12M-96 0l10 5M96 0L86 5"/>':''}
 <path fill="#fff6dd" stroke="none" d="M-55 35Q-40 22-22 20Q0-1 22 20Q42 22 55 35Q48 61 0 63Q-47 62-55 35"/>
 <g fill="#ff8d80" stroke="none"><ellipse cx="-68" cy="24" rx="13" ry="7"/><ellipse cx="68" cy="24" rx="13" ry="7"/></g>
 ${eyes}${glasses}
 <path d="M-5 14h10l-5 4Z" fill="${ink}"/>
 ${face==='oops'?'<ellipse cy="36" rx="10" ry="12" fill="#663741"/>':face==='happy'?'<path fill="#642d39" d="M-19 26q19 6 38 0Q16 54 0 54T-19 26Z"/><path d="M-11 46Q0 35 11 46Q0 57-11 46" fill="#ff8b83" stroke="none"/>':'<path d="M-19 29q11 11 19-3q10 13 19 3"/>'}
 ${cat?'<path d="M-82 14l-25-2M-80 26l-25 7M82 14l25-2M80 26l25 7" stroke-width="3.5"/>':''}</g></g>`;
}
const laptop=`<path d="M-90 8l-19-94q-2-11 9-11H80q11 0 13 12L110 9" fill="#8588b6"/>
<path d="M-81 8l-19-94q-2-11 10-11H92q11 0 13 12L122 9" fill="#cacdf0"/>
<path stroke="none" fill="#eeedff" d="M-86-92h66l-59 49ZM-75-26l76-66h16L-73-12Z"/>
<rect x="-98" y="5" width="266" height="12" rx="6" fill="#8787ae"/>
<g transform="translate(14 -43) rotate(-10)" fill="#cbf779"><path d="M0-13Q17-27 15-8Q35-3 16 6Q22 23 3 16Q-11 29-12 11Q-33 7-17-5Q-24-23-6-13Q-3-22 0-13Z" stroke-width="3"/><path d="M-6-3v2M5-4v2M-5 6q7 5 13-2" stroke-width="2.8" fill="none"/></g>`;
const mug=`<path d="M25-47Q64-52 48-22Q41-9 24-10" stroke-width="14"/><path d="M25-47Q64-52 48-22Q41-9 24-10" stroke="#fff4da" stroke-width="7"/><path d="M-32-57h65l-5 47q-2 10-14 10h-28q-12 0-14-10Z" fill="#fff4da"/><path d="M-32-57q32 6 65 0" /><path d="M-10-37v4m19-4v4m-20 10q11 10 21 0" stroke-width="4"/><path class="steam" stroke="white" stroke-width="6" d="M-9-75q-10-10 0-20t0-18M8-72q-6-6 3-16"/>`;
function office(){
 let city='';
 for(let i=0;i<8;i++){let y=[192,142,210,166,189,110,179,213][i];city+=at(67*i,y,1,'<path d="M0 190V0H74V190" fill="'+(i%2?'#a1b5ee':'#94abe3')+'"/><path d="M15 11v100M36 11v100M57 11v100" stroke-width="9" stroke="#dfe4fa" stroke-linecap="butt" stroke-dasharray="15 11"/>')}
 return picture('0 0 620 458',`
 <path fill="#beb0f6" stroke="none" d="M157-10H630V394L94 354Z"/>
 <g transform="translate(163 -15)"><path fill="#97d9ff" d="M0 0H510V306H0Z"/>
 <g stroke="none" fill="#fffbe9"><path d="M0 93Q9 77 32 80Q51 34 93 70Q126 64 138 94Q171 94 175 108H0M276 124Q285 100 311 110Q320 89 343 95Q378 36 418 89Q469 82 480 124Z"/>${city}</g>
 <path fill="#ffeeda" d="M-12 0H2V309H-12ZM220 0H235V306H220ZM417 0H432V306H417Z"/>
 <path d="M-19 300H480V318H-19Z" fill="#fff7e1"/><path d="M-10 318H480V330H-10Z" fill="#a09ace"/>
 <path stroke="white" stroke-width="14" opacity=".45" d="M85 47l-61 88M119 26l-70 103M396 11l-53 78"/>
 <g fill="#ffecc6"><path d="M-19 0H490v45H-19Z"/><path d="M-19 0H490v27H-19Z"/></g>
 <path d="M24 45v44" stroke-width="3"/><circle cx="24" cy="93" r="5" fill="#fff"/>
 </g>
 ${at(65,79,.88,'<circle cx="4" cy="5" r="39" fill="#686296"/><circle r="39" fill="#fffbea"/><path d="M0-30v4M0 30v-4M30 0h-4M-30 0h4M-18-12L0 0L8-21"/><circle r="3" fill="#ff6565"/>',-11)}
 ${at(64,217,.8,'<path d="M-21-29h54v60h-54Z" fill="#fff295"/><path d="M-11-8h28M-11 2h18" stroke-width="3"/><path d="M-7-37h26v15H-7Z" fill="#f99590" stroke-width="2"/>',-12)}
 <path fill="#7e71bf" d="M179 370V226Q179 178 242 178H388Q448 178 448 235V370Z"/>
 <path d="M188 366Q91 348 76 314Q58 262 30 295Q12 322 65 360L165 398" fill="#ffaa48"/>
 <path stroke="#df6d23" d="M62 310l-24 14M78 332l-15 17M103 350l-11 15" stroke-width="11"/>
 ${at(310,212,1.14,pet(0,'happy','#fffbe7'),-5)}
 <g transform="translate(564 294)"><path d="M1 21Q-12-44-56-73M-4 15Q-9-92 17-136M5 22Q16-54 68-79"/>
 <path fill="#ace777" d="M-32-48Q-16-96-71-92Q-72-46-32-48ZM9-97Q-19-128 28-167Q48-117 9-97Z"/>
 <path fill="#64c198" d="M-6-20Q-59-19-61-59Q-24-62-6-20ZM20-33Q23-95 78-92Q72-42 20-33Z"/>
 <path fill="#fd886f" d="M-38 5H40L26 78H-24Z"/><rect x="-44" y="0" width="89" height="18" rx="6" fill="#ffac86"/></g>
 <path fill="#ffbf73" d="M-9 461L28 359Q30 353 40 353H650V466H-9Z" stroke="none"/>
 <path d="M-9 461L28 359Q30 353 40 353H639"/><path d="M12 438h620v31H4Z" fill="#f89358"/>
 <path d="M47 415h88m-62-13h29m325-23h78m32 35h57M83 372h41" stroke="#e69854" stroke-width="4"/>
 <ellipse cx="299" cy="405" rx="164" ry="11" fill="#e69555" stroke="none"/>
 ${at(266,390,1.18,laptop)}
 ${at(479,404,.99,mug)}
 ${at(562,390,.81,'<path d="M-25-7h77v17h-77Z" fill="#fefcf2"/><path d="M-29-11h77v7h-77Z" fill="#acb0ff"/><path d="M-13-23h80v11h-80Z" fill="#fff491"/>',-4)}
 ${spark(80,157,.79)}${spark(433,87,.8,'#fcff8c')}${spark(518,218,.62,'white')}${spark(158,264,.54,'white')}
 <path d="M129 120l-20-9m31-7-9-23M488 85l19-15m-4 34 24-6" stroke-width="6"/>
 `,'office');
}
function envelope(x,y,s,r){return at(x,y,s,'<rect width="74" height="51" x="-37" y="-25" rx="6" fill="#fff9e1"/><path d="M-34-21L0 6L34-21M-32 19l17-16M32 19L15 3"/>',r)}
function tile(i){
 let body=[
 at(190,145,.93,pet(0,'happy','#fff6e7'))+at(180,220,.82,laptop)+spark(79,63,.75)+spark(277,36,.7),
 '<path d="M-10 63l101-26M-3 79l56-14M310 165l98-19" stroke="white" stroke-width="7"/>'+envelope(314,58,.92,22)+at(198,142,.91,pet(2,'oops','#bbff66',false),-18)+envelope(68,136,1.07,-19)+spark(136,37,.62),
 '<circle r="103" cx="190" cy="151" fill="#fff5af" stroke="none"/><path d="M-6 170q60-46 165 0t237-13V230H0Z" fill="#8dc9b2" stroke="none"/>'+at(191,154,.76,pet(1,'calm','#ae94fc',false),4)+spark(82,89,.75,'#fffed8')+spark(278,56,.67)+spark(307,98,.5,'white')+'<path d="M62 158q-54-29-15-44q26-4 15 44M321 147q-7-49 31-48q12 29-31 48" fill="#50b797"/>',
 at(109,151,.8,pet(0,'eyes','#fff8e3',false),13)+at(270,151,.8,pet(3,'happy','#fc8c9e',false),-13)+spark(192,65,.9,'#fff680')+'<path d="M173 33l-12-16m27 9-1-16m18 19 11-13" stroke-width="5"/>'
 ];
 return picture('0 0 380 207',body[i],'tileArt');
}
function avatar(i){return picture('0 0 230 186',at(115,i===1?125:109,i===1?.71:.89,pet(i,['happy','calm','oops','eyes'][i],['#fffad1','#fca37c','#aef797','#feaed0'][i],false),[7,-7,-10,7][i])+spark(i===3?208:22,31,.58)+spark(i===3?35:199,18,.35,'white'))}
function teamArt(){return picture('0 0 580 365',`<g stroke="#b6a4fa" stroke-width="2" stroke-dasharray="6 11"><ellipse cx="284" cy="194" rx="281" ry="128" transform="rotate(-16 284 194)"/><ellipse cx="290" cy="186" rx="243" ry="171"/></g>
${at(167,183,1.17,pet(0,'happy','#fff7de',false),10)}
${at(408,184,1.16,pet(3,'happy','#ff9cab',false),-10)}
<path d="M212 285q52-8 51-114q10-29 26 1q16-40 26 2q4 98 55 111" stroke-width="39" stroke="${ink}"/><path d="M212 285q52-8 51-114q10-29 20 1" stroke-width="30" stroke="#ffaa48"/><path d="M299 172q8-38 16 2q4 98 55 111" stroke-width="30" stroke="#9be3bf"/>
${spark(288,95,1.43)}${spark(41,208,.91,'#e9eaff')}${spark(519,62,1,'#c0fa50')}${spark(87,64,.78,'white')}${spark(560,229,.64)}
<path d="M246 112l-12-9m93 4 16-15M274 54l-4-13m36 15 9-15" stroke="#fcffa7" stroke-width="6"/>`)}

function freezeScene(){
 return picture('0 0 380 226',
 '<g class="worker">'+at(179,113,1,pet(0,'eyes','#fff8e3',false))+'</g>'+
 '<g class="stretch">'+at(187,111,.96,pet(0,'happy','#fff8e3'),-3)+spark(66,34,.78)+spark(285,49,.76)+'</g>'+
 '<g class="boss">'+at(319,64,.64,pet(2,'eyes','#fffbee',false),-25)+
 '<path d="M273 31l-13-14m6 29-20-4" stroke-width="6"/></g>'+
 '<path d="M-120 190H500V410H-120Z" fill="#ffbf73"/>'+at(174,204,.56,laptop)+at(50,211,.74,mug),'freezeScene')
}
