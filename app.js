(() => {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const cfg=window.KINGDOM_CONFIG||{};
 const menu=$('#menuToggle'),nav=$('#mainNav');
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
 $$('#mainNav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
 let toastTimer;function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
 const names={mapa:['MAPA DO REINO','Um mapa para imaginar sua próxima expedição pelo reino.'],picareta:['PICARETA','Ferramenta essencial para quem gosta de explorar e construir.'],pocao:['POÇÃO','Uma poção misteriosa para sua próxima aventura.'],encantamento:['LIVRO DE ENCANTAMENTO','Conhecimento antigo guardado entre páginas.'],bau:['BAÚ MISTERIOSO','Uma surpresa esperando para ser descoberta.'],cristal:['CRISTAL RARO','Um item brilhante para completar sua coleção.']};
 function chooseItem(id){const v=names[id]||names.mapa;$('#itemDetail').innerHTML='<b>'+v[0]+'</b><span>'+v[1]+'</span>';$('#modalDetail').innerHTML='<b>'+v[0]+'</b><p>'+v[1]+'</p>';$$('[data-item]').forEach(b=>b.classList.toggle('selected',b.dataset.item===id));$$('.market-item').forEach(b=>b.classList.toggle('active',b.dataset.item===id))}
 $$('[data-item]').forEach(b=>b.addEventListener('click',()=>chooseItem(b.dataset.item)));
 const modal=$('#marketModal');function openModal(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';chooseItem('mapa');$('.modal-close').focus()}
 function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
 $('#openMarket')?.addEventListener('click',openModal);$('#openInventory')?.addEventListener('click',openModal);
 $$('[data-close]').forEach(b=>b.addEventListener('click',closeModal));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeModal()});
 async function joinServer(){const address=String(cfg.serverAddress||'').trim();if(!address){toast('ENDEREÇO DO SERVIDOR AINDA NÃO CONFIGURADO');return}try{await navigator.clipboard.writeText(address);toast('IP COPIADO: '+address)}catch(_){toast('IP DO SERVIDOR: '+address)}}
 $$('[data-action="join"]').forEach(b=>b.addEventListener('click',joinServer));
 const state=$('#serverState'),address=String(cfg.serverAddress||'').trim();
 if(address){state.textContent='● VERIFICANDO SERVIDOR';fetch('https://api.mcsrvstat.us/3/'+encodeURIComponent(address)).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{state.textContent=d.online?'● ONLINE · '+(d.players?.online??0)+' JOGADORES':'● OFFLINE';}).catch(()=>{state.textContent='● STATUS INDISPONÍVEL'})}
 else state.textContent='● CONFIGURAÇÃO PENDENTE';
 const form=$('#applicationForm'),status=$('#formStatus'),submit=$('#submitButton');
 function message(t,k){status.textContent=t;status.className='form-status '+(k||'')}
 form?.addEventListener('submit',async e=>{e.preventDefault();message('','');if(!form.reportValidity()){message('Confira os campos obrigatórios.','error');return}
 const url=String(cfg.supabaseUrl||'').replace(/\/$/,''),key=String(cfg.supabaseAnonKey||'');
 if(!url||!key){message('Inscrições indisponíveis: a equipe ainda precisa conectar o banco de dados.','error');return}
 const nick=form.elements.playerName.value.trim(),about=form.elements.about.value.trim();
 if(!/^[A-Za-z0-9_]{3,16}$/.test(nick)){message('Nick inválido. Use de 3 a 16 letras, números ou _.','error');form.elements.playerName.focus();return}
 if(!about||about.length>400){message('Conte um pouco sobre você (até 400 caracteres).','error');return}
 const payload={minecraft_nick:nick,discord:form.elements.discord.value.trim()||null,about,status:'pending',rules_accepted:form.elements.rulesAccepted.checked};
 submit.disabled=true;submit.textContent='ENVIANDO...';
 try{const r=await fetch(url+'/rest/v1/'+encodeURIComponent(cfg.applicationsTable||'applications'),{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(payload)});if(!r.ok){let d={};try{d=await r.json()}catch(_){}throw Error(d.message||d.details||'O banco recusou a inscrição. Confira a configuração do Supabase.')}
 form.reset();message('INSCRIÇÃO ENVIADA! Sua solicitação está pendente de análise.','success')
 }catch(err){message(err.message||'Não foi possível enviar. Tente novamente.','error')}
 finally{submit.disabled=false;submit.innerHTML='ENVIAR INSCRIÇÃO <span>→</span>'}
 });
})();