function atomBanner(){
 const orbit=(angle,color)=>`<g transform="rotate(${angle})">
 <ellipse rx="177" ry="57" stroke="${color}" stroke-width="5" filter="url(#aura)" opacity=".8"/>
 <ellipse rx="177" ry="57" stroke="${color}" stroke-width="1.6"/>
 <circle cx="177" r="17" fill="${color}" filter="url(#aura)"/>
 <circle cx="177" r="7" fill="white" stroke="${color}" stroke-width="3"/></g>`
 return `<svg class="bannerArt" aria-hidden="true" viewBox="0 0 600 290" fill="none">
 <defs><filter id="aura" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5"/></filter>
 ${['#03aeb0','#3468ee'].map((c,i)=>`<radialGradient id="nucleus${i}" cx=".32" cy=".21" r=".79"><stop stop-color="#fff"/><stop offset=".25" stop-color="${i?'#7bd8ff':'#7afff8'}"/><stop offset=".67" stop-color="${c}"/><stop offset=".9" stop-color="#063e78"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('')}</defs>
 <g transform="translate(298 145)">
 ${[125,155,209,236].map((r,i)=>`<circle r="${r}" stroke="#65efff" opacity=".25" stroke-dasharray="${i%2?'2 8':'100 34 6 12'}"/>`).join('')}
 ${Array.from({length:66},(_,i)=>`<circle cx="${i*147%577-285}" cy="${i*179%270-135}" r="${i%3*.5+.6}" fill="#8deeff" opacity="${.25+i%6*.1}"/>`).join('')}
 <g class="atomicCore">
 ${orbit(-16,'#66fff3')}${orbit(43,'#65adff')}${orbit(-65,'#44ebff')}
 <circle r="51" fill="#24faff" opacity=".38" filter="url(#aura)"/>
 ${[[-19,-19],[15,-22],[30,9],[-12,23],[-32,7],[14,20],[0,-4]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="21" fill="url(#nucleus${i%2})"/>`).join('')}</g></g></svg>`
}
function preview(j){
 const palette=['#42baff','#95e9f5','#ffa367','#51ebbc','#50daff','#ffc260','#a696ff','#41def6','#b293ff','#ff9966','#6ec7ff','#75edb4','#c693ff','#ff7ebb','#ad97fc','#66caff']
 const tone=palette[j],ref='preview'+j,paint='url(#'+ref+')'
 const count=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const ball=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${ref}shine)"/>`
 const cup=(color,contents='',x=0)=>`<g transform="translate(${x} 0)">
 <path d="M-56 -35Q-45 -30 -45 -19V46C-45 62 45 62 45 46V-35Z" fill="url(#${ref}glass)" stroke="#c7efff" stroke-width="1.6"/>
 <path d="M-42 6H42V45Q42 60 0 55Q-42 55 -42 45Z" fill="${color}" opacity=".76"/>
 <ellipse cy="6" rx="42" ry="7" fill="${color}" stroke="#fff" stroke-opacity=".7"/>
 ${contents}
 <path stroke="#efffff" stroke-width="3" opacity=".8" d="M-38 -24V41M39 -24V42"/>
 ${count(6,i=>`<path stroke="#fff" d="M-29 ${i*11-19}h${i%2?7:13}"/>`)}
 <ellipse cy="-35" rx="45" ry="8" stroke="#cbf1ff" stroke-width="2" fill="#c0f2ff18"/></g>`
 const solids=count(25,i=>`<rect x="${i*17%60-30}" y="${i*13%22+24}" width="6" height="6" fill="white" opacity=".72" transform="rotate(${i*17} ${i*17%60-27} ${i*13%22+27})"/>`)
 const bubbles=count(16,i=>ball(i*31%54-27,34-i*7%72,i%4+1.5,'#ffffff44'))
 const drip=`<g transform="translate(7 -17) rotate(32)"><path d="M-3 0L-9 -17V-66H9V-17L3 0Z" fill="url(#${ref}glass)" stroke="white"/><path d="M0 -2L-6 -20V-36H6V-20Z" fill="${tone}"/></g>${ball(6,-8,4,tone)}`
 let art=cup(paint,solids)+drip
 if(j===2||j===15)art=cup('#43adef',`<g transform="rotate(17)"><rect x="-6" y="-68" width="12" height="109" rx="4" fill="${j===2?'#acc1d3':'#cf7945'}"/><rect x="-7" y="7" width="14" height="35" fill="${j===2?'#d06c3b':'silver'}"/></g>`)
 if(j===3||j===11)art=cup('#76e5fc88',bubbles)
 if(j===4)art=cup('#a7e9ff77',solids)+count(7,i=>`<rect width="8" height="8" rx="1" x="${i*11%28-14}" y="${-i*9-7}" fill="white" transform="rotate(15)"/>`)
 if(j===5)art=cup('#4cbde6',`<path d="M-42 -14H42V6Q0 19 -42 6Z" fill="${paint}"/><ellipse cy="-14" rx="42" ry="7" fill="#ffe299"/>`)+ball(1,-42,9,tone)
 if(j===6)art=`<g transform="translate(0 28) scale(.63)">${cup('#b0eaff77')}</g><path d="M-55 -54H55L5 -6V19H-5V-6Z" stroke="#c3eaff" fill="url(#${ref}glass)" stroke-width="2"/><path d="M-39 -41H39L0 -7Z" fill="#e4bd89"/><ellipse cy="-54" rx="55" ry="7" fill="#a9c3fa66" stroke="white"/>${ball(0,25,4,tone)}`
 if(j===7||j===8){
  const y=j===7?-14:0,h=j===7?27:0
  art=`<path d="M-60 ${h}L0 ${y}L60 ${h}" stroke="#88b5d2" stroke-width="10"/>${ball(0,y,32,j===7?'#ed4c62':'#4f6080')}${[-60,60].map(x=>ball(x,h,j===7?20:26,j===7?'#ebf7ff':'#f44960')).join('')}`
 }
 if(j===9||j===10)art=cup('#71cff690',`<g transform="rotate(12)"><rect x="-7" y="-68" width="14" height="103" rx="7" stroke="white" fill="#e0faff99"/><rect x="-4" y="${j===9?-49:0}" width="8" height="${j===9?82:33}" fill="${tone}"/>${ball(0,32,11,tone)}</g>`)
 if(j===12)art=cup('#79cffa77','<rect x="-8" y="-62" width="18" height="100" fill="#a78bfa"/><rect x="-8" y="7" width="18" height="31" fill="#fa4966"/>')
 if(j===13||j===14)art=cup(paint)+drip
 return `<div class="thumbnail" style="--tone:${tone}" aria-hidden="true"><svg viewBox="-160 -78 320 156" fill="none">
 <defs>
 <linearGradient id="${ref}" x2=".3" y2="1"><stop stop-color="${tone}"/><stop offset="1" stop-color="${j===5?'#e97809':j===13?'#ab1966':j===14?'#372484':'#1462ae'}"/></linearGradient>
 <linearGradient id="${ref}glass"><stop stop-color="#a8edff88"/><stop offset=".23" stop-color="#bbffff20"/><stop offset=".74" stop-color="#7ddfff15"/><stop offset="1" stop-color="#ccfaff88"/></linearGradient>
 <radialGradient id="${ref}shine" cx=".32" cy=".2" r=".82"><stop stop-color="white"/><stop offset=".42" stop-color="#ffffff00"/><stop offset=".88" stop-color="#06193888"/><stop offset="1" stop-color="#a2e2ff77"/></radialGradient>
 </defs>
 <g stroke="${tone}"><ellipse cy="55" rx="93" ry="13" opacity=".52"/><ellipse cy="55" rx="117" ry="19" opacity=".35" stroke-dasharray="38 9 2 7"/></g>
 ${art}</svg></div>`
}

// Shared by the classic apparatus and the newer activities.
function labBackdrop(kind='classic'){
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const platform=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/176} 1)">
 <ellipse rx="176" ry="28" cy="6" fill="#041328" stroke="#24698a" stroke-width="2"/>
 <ellipse rx="176" ry="28" fill="#103953" stroke="#28879e" stroke-width="2"/>
 <ellipse rx="161" ry="23" fill="#0a243b" stroke="#43efd9" stroke-width="3" filter="url(#benchGlow)"/>
 <ellipse rx="161" ry="23" fill="#102a42" stroke="#72fff3" stroke-width="1.6"/>
 <ellipse rx="145" ry="19" stroke="#39bdbf" stroke-dasharray="2 8" stroke-width="2" fill="none"/>
 <ellipse class="benchLight" rx="173" ry="27" fill="none" stroke="#49ffeb" stroke-width="2" stroke-dasharray="45 18 4 18 4 91"/>
 </g>`
 const stage=kind==='rate'?platform(230,410,152)+platform(570,410,152):platform(400,kind==='classic'?443:kind==='filter'?(done?442:408):kind==='water'||kind==='carbon'?341:421,kind==='classic'?164:187)
 return `<defs>
 <radialGradient id="chamber" cy="66%" r="67%"><stop stop-color="#256680"/><stop offset=".61" stop-color="#113652"/><stop offset="1" stop-color="#0a1b34"/></radialGradient>
 <linearGradient id="bench" x2="0" y2="1"><stop stop-color="#1f516a"/><stop offset=".38" stop-color="#12304b"/><stop offset="1" stop-color="#09182e"/></linearGradient>
 <pattern id="wallGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 40V0H40" stroke="#63cbff" stroke-opacity=".2" fill="none"/><circle r="1.6" fill="#65eaff" opacity=".45"/></pattern>
 <filter id="benchGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
 <g id="labTrim" fill="none" stroke="#52d6ed">
 <path d="M0 83H76L107 114H174L211 151V299L183 327H0M0 99H69L99 129H151M0 308H154L192 270V216" opacity=".28"/>
 <path d="M0 83H76L107 114H174L211 151V299L183 327H0" stroke-dasharray="12 106" class="benchLight" stroke-width="2"/>
 <path d="M29 145V262M38 168V234" stroke-width="3" opacity=".65"/>
 <path d="M80 188L113 169L146 188V226L113 245L80 226ZM146 188L179 169M113 245V283M80 188L47 169" opacity=".26" stroke-width="2"/>
 ${[[113,169],[146,226],[113,245],[80,188],[151,129],[192,216]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#4deeea" opacity=".56"/>`).join('')}
 </g></defs>
 <g aria-hidden="true">
 <rect width="800" height="500" fill="url(#chamber)"/>
 <rect width="800" height="376" fill="url(#wallGrid)"/>
 <use href="#labTrim"/><use href="#labTrim" transform="translate(800 0) scale(-1 1)"/>
 <rect y="376" width="800" height="124" fill="url(#bench)"/>
 <path d="M0 376H800M0 382H800" stroke="#5acfe5" opacity=".65"/>
 <path d="M0 399H800M0 429H800M0 474H800${repeat(19,i=>'M'+(40*i+40)+' 376L'+(400+(i-9)*92)+' 500')}" stroke="#64defa" opacity=".16"/>
 <path d="M0 369H224M576 369H800" stroke="#28ffef" stroke-width="6" filter="url(#benchGlow)"/>
 <path d="M0 369H224M576 369H800" stroke="#75f9f2" stroke-width="2"/>
 ${stage}</g>`
}
