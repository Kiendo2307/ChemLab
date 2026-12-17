function drawActivity({kind:k,model}){
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const label=(x,y,t)=>`<text x="${x}" y="${y}" fill="#daf8ff" font-weight="600" font-size="22" text-anchor="middle">${t}</text>`
 const change=done&&({silver:['#bfe1ed','.75s'],pink:['#bfe1ed','.45s'],starch:['#fffdf2','.45s']})[k]
 const tintAnimation=color=>change?`<animate attributeName="fill" values="${change[0]};${change[0]};${color}" keyTimes="0;0.4;1" dur="${k==='silver'?2:1.2}s" fill="freeze"/>`:''
 const cup=(x,y,color,content='',scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">
 <ellipse cy="219" rx="126" ry="17" fill="#244f7328"/>
 <path d="M-125 0H112V200Q112 223 0 223T-112 200V22Z" fill="url(#cupGlass)" stroke="#afe1f8" stroke-width="3"/>
 ${color?`<path d="M-107 80H107V200Q107 217 0 217T-107 200Z" fill="${color}">${tintAnimation(color)}</path><ellipse cy="80" rx="107" ry="12" fill="${color}" stroke="white" stroke-width="2">${tintAnimation(color)}</ellipse>`:''}
 ${content}
 <ellipse rx="113" ry="13" fill="#ffffff26" stroke="#bfeaff" stroke-width="3"/>
 <path d="M-96 21V195M98 18V192" stroke="#ffffff9a" stroke-width="8" stroke-linecap="round"/>
 ${many(8,i=>`<path d="M-77 ${40+i*20}h${i%2?15:30}" stroke="#fff" stroke-width="3"/>`)}
 </g>`
 const grains=(color,n=42)=>many(n,i=>`<circle cx="${i*37%120-60}" cy="${188+i*11%21}" r="4" fill="${color}"/>`)
 const bead=(x,y,s)=>`<circle cx="${x}" cy="${y}" r="${s==='H'?36:51}" fill="url(#atom${s})" stroke="#638999" stroke-width="1.5"/><text x="${x}" y="${y+10}" text-anchor="middle" fill="${s==='H'?'#28445a':'white'}" font-size="30" font-weight="bold">${s}</text>`
 const water='#a7d8e997'
 let diagram='',status=done?'Sau thao tác':'Ban đầu'
 if(model){
   const bent=k==='water',dx=done?(bent?99:138):215,cy=bent?202:253,y=done&&bent?279:253
   diagram=(done?`<path d="M${400-dx} ${y}L400 ${cy}L${400+dx} ${y}" fill="none" stroke="#7c96ac" stroke-width="13"/>`:'')+bead(400,cy,bent?'O':'C')+[-1,1].map(d=>`<g>${done?`<animateTransform attributeName="transform" type="translate" from="${d*(215-dx)} ${253-y}" to="0 0" dur=".65s"/>`:''}${bead(400+d*dx,y,bent?'H':'O')}</g>`).join('')+label(400,407,done?L[7]:L[3]+'   +   '+L[4])
 }else if(k==='filter'){
   diagram=done?cup(400,300,water,'',.65)+`<path d="M265 102H535L411 231V280H389V231Z" fill="white" stroke="#7098af" stroke-width="4"/><path d="M320 150H480L400 223Z" fill="#cd9b54"/><circle cx="400" cy="285" r="6" fill="#4798da"><animate attributeName="cy" from="285" to="350" dur=".52s" repeatCount="7"/></circle>`+label(600,173,'Cát')+label(580,394,'Nước lọc'):cup(400,186,water,grains('#be8545',100))+label(400,140,L[3])
 }else if(k==='rate'){
   diagram=[0,1].map(j=>{
    const bubbles=done?many(j?42:10,i=>`<circle cx="${i*47%156-78}" cy="185" r="${3+i%5}" stroke="white" fill="#ffffff99"><animate attributeName="cy" values="185;77" dur="${.7+i%5*.12}s" begin="${i%11*.08}s" repeatCount="4"/><animate attributeName="opacity" values="0;1;0" dur="${.7+i%5*.12}s" begin="${i%11*.08}s" repeatCount="4" fill="freeze"/></circle>`):''
    const solid=j?grains('white'):'<path d="M-47 202L-32 163L9 158L40 185L34 204Z" fill="white"/>'
    return cup(230+j*340,190,water,(done?solid+bubbles:'') )+label(230+j*340,140,j?'CaCO₃ dạng bột':'CaCO₃ dạng viên')
   }).join('')+label(400,471,done?'Tốc độ thoát CO₂ ban đầu':'Hai cốc HCl loãng')
 }else{
   let fill=water,inside='',above=''
   if(k==='oil'||k==='pink'||k==='starch'){
     const tint=k==='oil'?'#f4c34a':k==='starch'?'#9d541e':'#97bfd3'
     if(k==='starch')fill=done?'#342770':'#fffdf2df'
     if(k==='pink'&&done)fill='#ec58a4'
     if(k==='oil'&&done)inside='<g opacity="0"><animate attributeName="opacity" begin=".45s" from="0" to="1" dur=".65s" fill="freeze"/><path d="M-107 60H107V80Q0 104 -107 80Z" fill="#efbf42"/><ellipse cy="60" rx="107" ry="12" fill="#ffda65"/></g>'
     above=`<g transform="translate(400 146) rotate(32)"><path d="M-5 0L-15 -44V-117H15V-44L5 0Z" fill="url(#cupGlass)" stroke="#bceaff" stroke-width="3"/><path d="M-2 -4L-11 -43V-81H11V-43L2 -4Z" fill="${tint}"/><rect x="-22" y="-156" width="44" height="63" rx="14" fill="#214b65"/></g><circle cx="400" cy="158" r="7" fill="${tint}">${done?'<animate attributeName="cy" from="158" to="283" dur=".48s" repeatCount="3"/>':''}</circle>`
   }else if(k==='litmus'||k==='silver'){
     const silver=k==='silver'
     if(silver&&done)fill='#48b9ef'
     inside=`<g transform="translate(0 ${done?0:-125})">${done?'<animateTransform attributeName="transform" type="translate" from="0 -125" to="0 0" dur=".7s" additive="sum"/>':''}
     <path stroke="#546a82" stroke-width="9" d="M-4 -57L83 -120L4 -39"/>
     ${silver?`<path stroke="#b86033" stroke-width="10" fill="none" d="M0 -52V100q-86 11 0 23t0 23t0 23"/>${done?'<g opacity="0"><animate attributeName="opacity" begin=".75s" from="0" to="1" dur="1.6s" fill="freeze"/>'+many(75,i=>`<rect x="${Math.sin(i*.28)*42-5}" y="${94+i}" width="10" height="9" fill="${i%2?'#9cabb5':'#eef6ff'}"/>`)+'</g>':''}`:`<rect x="-20" y="-53" width="40" height="220" fill="#9871c8"/>${done?'<rect x="-20" y="80" width="40" height="87" fill="#dc4060" opacity="0"><animate attributeName="opacity" begin=".64s" from="0" to="1" dur=".35s" fill="freeze"/></rect>':''}`}</g>`
   }else{
     above=`<g transform="translate(400 130) rotate(-16)"><rect width="195" height="14" fill="#7490a9" rx="7"/><ellipse rx="49" ry="18" fill="#97aab8"/>${done?'':'<ellipse cy="-9" rx="43" ry="15" fill="white"/>'}</g>`
     if(done)inside=`<g>${grains('white')}<animateTransform attributeName="transform" type="translate" from="0 -265" to="0 0" dur="1.2s"/><animate attributeName="opacity" values="1;1;0" dur="2.2s" fill="freeze"/></g>`
     if(k!=='salt'){
       const high=k==='hot',h=done?(high?165:55):105
       status=done?(high?'Nhiệt độ tăng':'Nhiệt độ giảm'):'Nhiệt độ ban đầu'
       above+=`<rect x="180" y="138" width="23" height="205" rx="12" fill="white" stroke="#80a5b5" stroke-width="3"/><path d="M191 337v-${h}" stroke="#e75548" stroke-width="10"/><circle cx="191" cy="342" r="18" fill="#e75548"/>`
     }
   }
   diagram=cup(400,203,fill,inside)+above+label(400,472,L[3]+'  ·  '+L[4])
 }
 scene.innerHTML=`<svg class="lab" viewBox="0 0 800 500" role="img" aria-label="${done?L[9]:L[2]}">
 <defs><linearGradient id="cupGlass"><stop stop-color="#97bacc"/><stop offset=".18" stop-color="white" stop-opacity=".65"/><stop offset=".8" stop-color="#eefbff" stop-opacity=".5"/><stop offset="1" stop-color="#81aec5"/></linearGradient>
 ${['H','O','C'].map((s,i)=>`<radialGradient id="atom${s}" cx=".32" cy=".25" r=".76"><stop stop-color="${['white','#ff9898','#8092a4'][i]}"/><stop offset="1" stop-color="${['#d3e6ef','#bc1835','#182d45'][i]}"/></radialGradient>`).join('')}
 </defs>
 ${labBackdrop(k)}${diagram}</svg>
 <div class="tools"><b>${ico(model?'atom':'eye')}${status}</b><button title="Làm lại" onclick="reset()">${ico('rotate-ccw')}</button><button title="Phóng to / Thu nhỏ" onclick="document.body.classList.toggle('zoom')">${ico('maximize')}</button></div>`
}
