'use strict';
/* ===== Modelos: cada registro do app nasce de um destes formulários ===== */
const PRIO=[['alta','Alta'],['media','Média'],['baixa','Baixa']],STATUS=[['fazer','A fazer'],['andamento','Em andamento'],['concluido','Concluído']];
const lab=(o,v)=>(o.find(x=>x[0]===v)||[])[1]||'';
const S=a=>a.map(x=>[x,x]);
const catsOf=k=>Store.all('cats').filter(c=>c.kind===k).sort((a,b)=>num(a.o)-num(b.o)||String(a.name).localeCompare(b.name));
const catN=id=>{const c=Store.raw.cats[id];return c&&!c.del?c.name:'Sem categoria'};
const pick=(c,f='name',none='Nenhum')=>()=>[['',none],...Store.all(c).map(r=>[r.id,r[f]]).sort((a,b)=>String(a[1]).localeCompare(b[1]))];
/* Tipo do cartão: crédito tem fatura; VR só tem o dia em que cai */
const cKind=c=>c?.kind||(/\b(vr|va)\b|vale|refei/i.test(c?.name||'')?'vr':'cred');
const isVR=r=>r.type==='r'?r.acc==='vr':r.card==='vr'||(!!r.card&&!!Store.raw.cards[r.card]?.name&&cKind(Store.raw.cards[r.card])==='vr');
const vrCards=()=>Store.all('cards').filter(c=>cKind(c)==='vr');
const vrOn=(ym,day)=>{const l=+addD(ymAdd(ym,1)+'-01',-1).slice(8);return ym+'-'+p2(Math.min(l,num(day)))};
const vrNext=c=>{if(!num(c?.day))return'';const y=today().slice(0,7),d=vrOn(y,c.day);return d>=today()?d:vrOn(ymAdd(y,1),c.day)};
/* Parcelas: divide em centavos, e as primeiras ficam com a sobra */
const isParc=r=>r.type!=='r'&&!!r.part&&(!!r.inst||r.nat!=='f');
const parcs=v=>{const n=clamp(Math.round(num(v._n)),2,72),k=clamp(Math.round(num(v._k)),1,n),x=typeof v.value==='number'?v.value:parseMoney(v.value),c=Math.round(x*100);return{n,k,vals:Array.from({length:n},(_,i)=>v._vt==='p'?x:(Math.floor(c/n)+(i<c%n?1:0))/100)}};
const parcTxt=v=>{const{n,k,vals}=parcs(v);if(!(vals[0]>0)||!isD(v.date))return'Preencha o valor e a data para ver as parcelas.';const l=vals.slice(k-1);return`${k>1?`Parcelas ${k} a ${n}`:pl(n,'parcela','parcelas')} de ${brl(l[0])}${l.at(-1)!==l[0]?' (as últimas de '+brl(l.at(-1))+')':''}, de ${fD(v.date)} a ${fD(addM(v.date,n-k))}. ${k>1?'Falta pagar':'Total'} ${brl(sumBy(l,x=>x))}.`};
const nm=(c,id,f='name')=>Store.get(c,id)?.[f]||'';
const AREAS={Carreira:['Crescimento profissional','Criação Publicitária e Produção','Novas ferramentas','Cursos e especializações'],Financeiro:['Reserva financeira','Investimentos','Construção de patrimônio','Organização de despesas','Metas de renda'],Pessoal:['Experiências','Viagens','Desenvolvimento pessoal','Novos projetos'],'Saúde':['Atividade física e frequência','Alimentação','Bem-estar','Consistência nos hábitos'],Espiritual:['Leitura bíblica','Oração','Devocional','Atividades da igreja']};
const HOR=[['curto','Curto prazo'],['medio','Médio prazo'],['longo','Longo prazo']];
const STAGE=[['briefing','Briefing'],['criacao','Criação'],['aprovacao','Aprovação'],['producao','Produção'],['entregue','Entregue']];
const PSTAT=[['rascunho','Rascunho'],['enviada','Enviada'],['negociacao','Em negociação'],['aceita','Aceita'],['recusada','Recusada']];
const CSTAT=[['prospect','Em prospecção'],['ativo','Ativo'],['pausado','Pausado'],['encerrado','Encerrado']];
const TSTAT=[['ideia','Ideia'],['planejando','Planejando'],['confirmada','Confirmada'],['concluida','Concluída']];
const JT=['Diário','Gratidão','Reflexão do dia','Aprendizado','Conquista','Momento importante','Planejamento do futuro'];
const BANC=[['','Bancada a definir'],['sim','Com bancada'],['nao','Sem bancada']],RST=[['agendada','Agendada'],['gravada','Gravada'],['cancelada','Cancelada']];
const recActs=r=>r.acts?.length?r.acts:r.brand?[{n:r.brand,p:'',b:''}]:[];
const recDone=r=>r.status?r.status==='gravada':r.date<today();
const RESP=S(['Samuel','Vitória','Os dois']);
const LEVEL=['Ainda não comecei','Iniciante','Básico','Intermediário','Avançado','Domínio'];
const lvls=LEVEL.map((l,i)=>[String(i),`${i} · ${l}`]);
const REP=o=>[{k:'_every',l:'Repetir',t:'select',h:1,opts:o,nw:1},{k:'_rep',l:'Quantas vezes no total',t:'number',h:1,def:1,min:1,max:60,nw:1}];
const REPW=[['','Não repete'],['d','Todo dia'],['w','Toda semana'],['m','Todo mês']],REPM=[['','Não repete'],['m','Todo mês (ou parcelado)']];
const done=r=>({...r,doneAt:r.status==='concluido'?(r.doneAt||today()):''});
const endT=r=>r.time&&r.end&&r.end<=r.time?['end','O fim precisa ser depois do início.']:null;

const F={
tasks:{n:'Tarefa',nv:'Nova tarefa',f:[
 {k:'title',l:'O que precisa ser feito?',req:1},
 {k:'date',l:'Vencimento',t:'date',h:1},{k:'time',l:'Horário',t:'time',h:1},
 {k:'prio',l:'Prioridade',t:'select',opts:PRIO,def:'media',h:1},{k:'status',l:'Status',t:'select',opts:STATUS,def:'fazer',h:1},
 {k:'cat',l:'Categoria',t:'select',opts:()=>catsOf('geral').map(c=>[c.id,c.name]),def:'c-pessoal'},
 {k:'client',l:'Cliente da DIZER',t:'select',opts:pick('clients'),h:1,if:r=>r.cat==='c-dizer'},{k:'project',l:'Projeto',t:'select',opts:pick('projects'),h:1,if:r=>r.cat==='c-dizer'},
 ...REP(REPW),{k:'notes',l:'Observações',t:'area'}],fix:done},
events:{n:'Compromisso',nv:'Novo compromisso',f:[
 {k:'title',l:'Título',req:1},{k:'date',l:'Data',t:'date',req:1,def:today},
 {k:'time',l:'Início',t:'time',h:1},{k:'end',l:'Fim',t:'time',h:1},
 {k:'cat',l:'Categoria',t:'select',opts:()=>catsOf('geral').map(c=>[c.id,c.name]),def:'c-pessoal',h:1},{k:'client',l:'Cliente',t:'select',opts:pick('clients'),h:1,if:r=>r.cat==='c-dizer'},
 {k:'place',l:'Local ou link',h:0},{k:'star',l:'Destacar como importante',t:'check'},...REP(REPW),
 {k:'notes',l:'Observações, pauta ou decisões',t:'area'}],check:endT},
cats:{n:'Categoria',nv:'Nova categoria',f:[{k:'name',l:'Nome',req:1},{k:'kind',l:'Usar em',t:'select',opts:[['geral','Tarefas e compromissos'],['gasto','Gastos do financeiro']],def:'geral'}]},
goals:{n:'Meta',nv:'Nova meta',nk:'name',f:[
 {k:'name',l:'Nome da meta',req:1},{k:'desc',l:'Descrição: por que isso importa?',t:'area'},
 {k:'area',l:'Área',t:'select',opts:S(Object.keys(AREAS)),def:'Carreira',h:1},{k:'focus',l:'Categoria',t:'select',opts:r=>[['','Geral'],...S(AREAS[r.area]||[])],h:1},
 {k:'hor',l:'Horizonte',t:'select',opts:HOR,def:'curto',h:1},{k:'due',l:'Prazo',t:'date',h:1},
 {k:'prio',l:'Prioridade',t:'select',opts:PRIO,def:'media',h:1},{k:'status',l:'Status',t:'select',opts:[['fazer','A começar'],['andamento','Em andamento'],['pausado','Pausada'],['concluido','Concluída']],def:'andamento',h:1},
 {k:'steps',l:'Etapas para conclusão',t:'steps'},{k:'prog',l:'Progresso',t:'range',def:0}],fix:(r,old)=>{r=done(r);if(r.status==='concluido')r.prog=old?.status==='concluido'&&r.prog<100?r.prog:100;else if(r.prog>=100){r.status='concluido';r=done(r)}if(r.prog<100&&r.status==='concluido'){r.status='andamento';r.doneAt=''}return r}},
tx:{n:'Lançamento',nv:'Novo lançamento',nk:'desc',f:[
 {k:'type',l:'Tipo',t:'select',opts:[['d','Despesa'],['r','Receita']],def:'d',h:1},{k:'value',l:'Valor',t:'money',req:1,h:1},
 {k:'desc',l:'Descrição',req:1},{k:'date',l:'Data',t:'date',req:1,def:today,h:1},
 {k:'cat',l:'Categoria',t:'select',opts:()=>catsOf('gasto').map(c=>[c.id,c.name]),def:'g-11',h:1,if:r=>r.type!=='r'},
 {k:'src',l:'Origem',t:'select',opts:S(['Estágio','DIZER','Freela','Família','Rendimentos','Outros']),h:1,if:r=>r.type==='r'&&r.acc!=='vr'},{k:'acc',l:'Entrou em',t:'select',opts:[['','Conta ou dinheiro'],['vr','VR (recarga)']],h:1,if:r=>r.type==='r'},
 {k:'nat',l:'Natureza',t:'select',opts:[['v','Variável'],['f','Fixa']],def:'v',h:1},{k:'card',l:'Pago com',t:'select',get:r=>isVR(r)?'vr':r.card,opts:()=>{const[a,...l]=pick('cards','name','Conta, Pix ou dinheiro')();return[a,['vr','VR (vale-refeição)'],...l.filter(x=>cKind(Store.get('cards',x[0]))!=='vr')]},h:1,if:r=>r.type!=='r'},
 {k:'_every',l:'Parcelar ou repetir',t:'select',nw:1,opts:v=>[['','Uma vez, à vista'],...(v.type!=='r'&&v.card!=='vr'?[['p','Parcelado']]:[]),['m','Repete todo mês']]},
 {k:'_rep',l:'Quantas vezes no total',t:'number',def:12,min:1,max:60,nw:1,if:v=>v._every==='m'},
 {k:'_n',l:'Número de parcelas',t:'number',def:2,min:2,max:72,nw:1,h:1,if:v=>v._every==='p'},{k:'_vt',l:'O valor informado é',t:'select',opts:[['t','O total da compra'],['p','De cada parcela']],def:'t',nw:1,h:1,if:v=>v._every==='p'},
 {k:'_k',l:'Começar pela parcela',t:'number',def:1,min:1,max:72,nw:1,if:v=>v._every==='p',hint:'Já pagou algumas? Informe o número da próxima e, em Data, quando ela vence.'},
 {k:'_pre',t:'pre',txt:parcTxt,nw:1,if:v=>v._every==='p'},
 {k:'notes',l:'Observações',t:'area'}],check:r=>r.value<=0?['value','Informe um valor maior que zero.']:null},
cards:{n:'Cartão',nv:'Novo cartão',nk:'name',f:[{k:'kind',l:'Tipo',t:'select',get:cKind,opts:[['cred','Cartão de crédito'],['vr','VR (vale-refeição)']],def:'cred'},{k:'name',l:'Apelido do cartão',req:1,hint:'Só um nome para reconhecer. Não registre o número do cartão.'},{k:'day',l:'Cai no dia',t:'number',min:1,max:31,req:1,h:1,if:v=>v.kind==='vr'},{k:'amt',l:'Valor da recarga',t:'money',h:1,if:v=>v.kind==='vr'},{k:'limit',l:'Limite',t:'money',if:v=>v.kind!=='vr'},{k:'close',l:'Dia do fechamento',t:'number',min:1,max:28,def:1,req:1,h:1,if:v=>v.kind!=='vr'},{k:'due',l:'Dia do vencimento',t:'number',min:1,max:28,def:10,req:1,h:1,if:v=>v.kind!=='vr'}]},
fgoals:{n:'Objetivo',nv:'Novo objetivo financeiro',nk:'name',f:[{k:'kind',l:'Tipo',t:'select',opts:[['meta','Meta de economia'],['reserva','Reserva de emergência']],def:'meta'},{k:'name',l:'Nome',req:1},{k:'target',l:'Valor a alcançar',t:'money',req:1,h:1},{k:'saved',l:'Já guardado',t:'money',h:1},{k:'due',l:'Prazo',t:'date'}],check:r=>r.target<=0?['target','Informe quanto você quer alcançar.']:null},
invests:{n:'Investimento',nv:'Novo investimento',nk:'name',f:[{k:'name',l:'Nome',req:1},{k:'type',l:'Tipo',t:'select',opts:S(['Renda fixa','Tesouro Direto','Fundos','Ações','FIIs','ETFs','Previdência','Cripto','Outro']),h:1},{k:'inst',l:'Instituição',h:1},{k:'put',l:'Total investido',t:'money',h:1},{k:'now',l:'Valor atual',t:'money',h:1},{k:'at',l:'Atualizado em',t:'date',def:today},{k:'notes',l:'Observações',t:'area'}]},
recs:{n:'Gravação',nv:'Nova gravação',f:[{k:'title',l:'Programa',req:1,list:()=>Store.all('recs').map(r=>r.title)},{k:'date',l:'Data',t:'date',def:today,req:1,h:1},{k:'status',l:'Situação',t:'select',opts:RST,def:'agendada',h:1},{k:'time',l:'Início',t:'time',h:1},{k:'end',l:'Fim',t:'time',h:1},{k:'acts',l:'Clientes e bancada',t:'acts'},{k:'place',l:'Estúdio ou local'},...REP(REPW),{k:'steps',l:'O que preparar',t:'steps'},{k:'notes',l:'Observações da gravação',t:'area'},{k:'role',l:'O que eu fiz'},{k:'learn',l:'O que aprendi',t:'area'},{k:'star',l:'Gravação marcante',t:'check'}],check:endT},
courses:{n:'Curso',nv:'Novo curso',nk:'name',f:[{k:'name',l:'Curso',req:1},{k:'inst',l:'Instituição',h:1},{k:'hours',l:'Carga horária',t:'number',min:0,h:1},{k:'status',l:'Status',t:'select',opts:[['quero','Quero fazer'],['andamento','Em andamento'],['concluido','Concluído']],def:'andamento',h:1},{k:'date',l:'Conclusão ou previsão',t:'date',h:1},{k:'link',l:'Link do certificado',t:'url'},{k:'notes',l:'Principais aprendizados',t:'area'}]},
skills:{n:'Competência',nv:'Nova competência',nk:'name',f:[{k:'name',l:'Competência',req:1},{k:'next',l:'Está no meu próximo nível (quero desenvolver)',t:'check'},{k:'lvl',l:'Nível atual',t:'select',opts:lvls,def:'1',h:1},{k:'goal',l:'Nível que quero alcançar',t:'select',opts:lvls,def:'4',h:1},{k:'how',l:'Como vou desenvolver ou onde usei',t:'area'}]},
feedback:{n:'Feedback',nv:'Novo feedback',nk:'text',f:[{k:'from',l:'De quem',req:1,h:1},{k:'date',l:'Data',t:'date',def:today,h:1},{k:'type',l:'Tipo',t:'select',opts:S(['Reconhecimento','Ponto a melhorar','Orientação'])},{k:'text',l:'O que foi dito',t:'area',req:1},{k:'act',l:'O que vou fazer com isso',t:'area'}]},
wins:{n:'Conquista',nv:'Nova conquista',f:[{k:'title',l:'O que você conquistou?',req:1},{k:'date',l:'Data',t:'date',def:today,req:1,h:1},{k:'area',l:'Área',t:'select',opts:S(['Carreira','DIZER','Estudos','Financeiro','Pessoal','Saúde','Espiritual']),h:1},{k:'desc',l:'Detalhes',t:'area'}]},
plan:{n:'Passo de carreira',nv:'Novo passo de carreira',f:[{k:'title',l:'Onde quero chegar neste passo?',req:1},{k:'when',l:'Quando',t:'date',h:1},{k:'status',l:'Status',t:'select',opts:STATUS,def:'fazer',h:1},{k:'desc',l:'O que precisa acontecer antes',t:'area'}]},
portfolio:{n:'Projeto do portfólio',nv:'Novo projeto do portfólio',f:[{k:'title',l:'Projeto',req:1},{k:'type',l:'Tipo',t:'select',opts:S(['Campanha','Direção de arte','Identidade visual','Audiovisual','Social media','Acadêmico','Outro']),h:1},{k:'date',l:'Data',t:'date',h:1},{k:'role',l:'Meu papel'},{k:'desc',l:'Contexto, ideia e resultado',t:'area'},{k:'link',l:'Link',t:'url'}]},
clients:{n:'Cliente',nv:'Novo cliente',nk:'name',f:[{k:'name',l:'Cliente',req:1},{k:'status',l:'Status',t:'select',opts:CSTAT,def:'ativo',h:1},{k:'seg',l:'Segmento',h:1},{k:'contact',l:'Pessoa de contato',h:1},{k:'phone',l:'Telefone ou e-mail',h:1},{k:'fee',l:'Valor mensal',t:'money',h:1},{k:'start',l:'Cliente desde',t:'date',h:1},{k:'notes',l:'Observações',t:'area'}]},
projects:{n:'Projeto',nv:'Novo projeto',nk:'name',f:[{k:'name',l:'Projeto',req:1},{k:'client',l:'Cliente',t:'select',opts:pick('clients'),h:1},{k:'stage',l:'Etapa',t:'select',opts:STAGE,def:'briefing',h:1},{k:'due',l:'Entrega',t:'date',h:1},{k:'resp',l:'Responsável',t:'select',opts:RESP,def:'Samuel',h:1},{k:'steps',l:'Entregáveis',t:'steps'},{k:'prog',l:'Andamento',t:'range',def:0},{k:'desc',l:'Briefing e observações',t:'area'}],fix:r=>{if(r.stage==='entregue'){r.prog=100;r.doneAt=r.doneAt||today()}else r.doneAt='';return r}},
proposals:{n:'Proposta',nv:'Nova proposta',f:[{k:'title',l:'Proposta',req:1},{k:'client',l:'Cliente',t:'select',opts:pick('clients'),h:1},{k:'value',l:'Valor',t:'money',h:1},{k:'status',l:'Status',t:'select',opts:PSTAT,def:'rascunho',h:1},{k:'sent',l:'Enviada em',t:'date',h:1},{k:'until',l:'Válida até',t:'date',h:1},{k:'link',l:'Link da apresentação',t:'url',h:1},{k:'notes',l:'Escopo e negociação',t:'area'}]},
drev:{n:'Receita da DIZER',nv:'Nova receita da DIZER',nk:'desc',f:[{k:'desc',l:'Descrição',req:1},{k:'client',l:'Cliente',t:'select',opts:pick('clients'),h:1},{k:'value',l:'Valor',t:'money',req:1,h:1},{k:'due',l:'Vencimento',t:'date',req:1,def:today,h:1},{k:'paid',l:'Recebido em',t:'date',h:1,hint:'Deixe vazio enquanto não receber.'},...REP([['','Não repete'],['m','Todo mês']])],check:r=>r.value<=0?['value','Informe um valor maior que zero.']:null},
subjects:{n:'Disciplina',nv:'Nova disciplina',nk:'name',f:[{k:'name',l:'Disciplina',req:1},{k:'prof',l:'Professor(a)',h:1},{k:'sem',l:'Período',def:'4º período',h:1},{k:'when',l:'Dia e horário',h:1},{k:'room',l:'Sala',h:1},{k:'total',l:'Total de aulas no semestre',t:'number',min:0,h:1,hint:'Usado para calcular o limite de faltas.'},{k:'link',l:'Link do material',t:'url',h:1},{k:'notes',l:'Critério de avaliação e anotações',t:'area'}]},
absences:{n:'Falta',nv:'Registrar falta',nk:'why',f:[{k:'subject',l:'Disciplina',t:'select',opts:pick('subjects','name','Escolha a disciplina'),req:1},{k:'date',l:'Data',t:'date',def:today,req:1,h:1},{k:'n',l:'Quantas aulas',t:'number',min:1,max:12,def:1,req:1,h:1},{k:'why',l:'Motivo'}]},
exams:{n:'Prova ou trabalho',nv:'Nova prova ou trabalho',f:[{k:'title',l:'Título',req:1},{k:'type',l:'Tipo',t:'select',opts:S(['Prova','Trabalho','Apresentação','Atividade']),h:1},{k:'subject',l:'Disciplina',t:'select',opts:pick('subjects','name','Sem disciplina'),h:1},{k:'date',l:'Data ou entrega',t:'date',req:1,h:1},{k:'time',l:'Horário',t:'time',h:1},{k:'status',l:'Status',t:'select',opts:STATUS,def:'fazer',h:1},{k:'weight',l:'Peso',t:'number',min:0,step:.1,def:1,h:1},{k:'grade',l:'Nota',t:'number',min:0,max:10,step:.1,h:1},{k:'steps',l:'Partes do trabalho ou conteúdos',t:'steps'},{k:'notes',l:'Orientações',t:'area'}],fix:done},
sessions:{n:'Sessão de estudo',nv:'Planejar sessão de estudo',f:[{k:'title',l:'O que vou estudar',req:1},{k:'subject',l:'Disciplina',t:'select',opts:pick('subjects','name','Sem disciplina'),h:1},{k:'min',l:'Duração em minutos',t:'number',min:5,max:600,def:50,h:1},{k:'date',l:'Data',t:'date',def:today,req:1,h:1},{k:'time',l:'Horário',t:'time',h:1},{k:'done',l:'Já estudei',t:'check'},{k:'notes',l:'Resumo ou dúvidas',t:'area'}]},
habits:{n:'Hábito',nv:'Novo hábito',nk:'name',f:[{k:'name',l:'Hábito',req:1},{k:'days',l:'Dias da semana',t:'days',def:[0,1,2,3,4,5,6]}],check:r=>r.days.length?null:['days','Escolha pelo menos um dia.'],fix:r=>({...r,start:r.start||today()})},
trips:{n:'Viagem',nv:'Nova viagem',nk:'name',f:[{k:'name',l:'Nome da viagem',req:1},{k:'dest',l:'Destino',req:1},{k:'start',l:'Ida',t:'date',h:1},{k:'end',l:'Volta',t:'date',h:1},{k:'budget',l:'Orçamento',t:'money',h:1},{k:'status',l:'Status',t:'select',opts:TSTAT,def:'planejando',h:1},{k:'notes',l:'Observações',t:'area'}],check:r=>r.start&&r.end&&r.end<r.start?['end','A volta precisa ser depois da ida.']:null},
wishes:{n:'Destino dos sonhos',nv:'Novo destino dos sonhos',nk:'place',f:[{k:'place',l:'Lugar',req:1},{k:'type',l:'Tipo',t:'select',opts:S(['Nacional','Internacional']),h:1},{k:'prio',l:'Vontade de ir',t:'select',opts:PRIO,def:'media',h:1},{k:'cost',l:'Custo estimado',t:'money',h:1},{k:'when',l:'Quando gostaria',h:1},{k:'why',l:'O que quero viver lá',t:'area'},{k:'been',l:'Já visitei',t:'check'}]},
journal:{n:'Registro',nv:'Novo registro',f:[{k:'type',l:'Tipo',t:'select',opts:S(JT),h:1},{k:'date',l:'Data',t:'date',def:today,req:1,h:1},{k:'title',l:'Título'},{k:'text',l:'Escreva livremente',t:'area',big:1,req:1}]},
letters:{n:'Carta',nv:'Carta para o meu futuro',f:[{k:'title',l:'Título ou destinatário',def:'Para o Samuel do futuro',req:1},{k:'open',l:'Abrir a partir de',t:'date',req:1,def:()=>addM(today(),12),hint:'Até lá a carta fica lacrada no app.'},{k:'text',l:'Sua mensagem',t:'area',big:1,req:1}],check:r=>r.open<=today()?['open','Escolha uma data futura.']:null,fix:r=>({...r,wrote:r.wrote||today()})}
};
/* Itens dentro de uma viagem */
const SUB={
tickets:{n:'Passagem',nv:'Nova passagem',nk:'name',f:[{k:'name',l:'Trecho',req:1,hint:'Ex.: São Paulo → João Pessoa'},{k:'date',l:'Data',t:'date',h:1},{k:'time',l:'Horário',t:'time',h:1},{k:'co',l:'Companhia',h:1},{k:'code',l:'Localizador',h:1},{k:'value',l:'Valor',t:'money',h:1},{k:'ok',l:'Comprada',t:'check',h:1}]},
stays:{n:'Hospedagem',nv:'Nova hospedagem',nk:'name',f:[{k:'name',l:'Hospedagem',req:1},{k:'date',l:'Check-in',t:'date',h:1},{k:'out',l:'Check-out',t:'date',h:1},{k:'addr',l:'Endereço'},{k:'value',l:'Valor',t:'money',h:1},{k:'ok',l:'Reservada',t:'check',h:1},{k:'link',l:'Link da reserva',t:'url'}]},
days:{n:'Item do roteiro',nv:'Novo item do roteiro',nk:'name',f:[{k:'name',l:'O que fazer',req:1},{k:'date',l:'Dia',t:'date',h:1},{k:'time',l:'Horário',t:'time',h:1},{k:'text',l:'Detalhes',t:'area'}]},
spend:{n:'Gasto',nv:'Novo gasto da viagem',nk:'name',f:[{k:'name',l:'Descrição',req:1},{k:'value',l:'Valor',t:'money',req:1,h:1},{k:'date',l:'Data',t:'date',def:today,h:1},{k:'cat',l:'Categoria',t:'select',opts:S(['Alimentação','Transporte','Passeios','Compras','Outros'])}]}
};
const nameOf=(c,r)=>String(r[F[c]?.nk||'title']||r.title||r.name||r.type||'Sem título');
/* Onde cada coisa mora (busca e links) */
const HOME={tasks:['planejamento'],events:['planejamento'],goals:['metas'],tx:['financeiro','lanc'],cards:['financeiro','cartoes'],fgoals:['financeiro','objetivos'],invests:['financeiro','invest'],recs:['carreira','recs'],courses:['carreira','courses'],skills:['carreira','skills'],feedback:['carreira','feedback'],wins:['carreira','wins'],plan:['carreira','plan'],portfolio:['carreira','portfolio'],clients:['dizer','clients'],projects:['dizer','projects'],proposals:['dizer','proposals'],drev:['dizer','drev'],subjects:['estudos','subjects'],absences:['estudos','absences'],exams:['estudos','exams'],sessions:['estudos','sessions'],habits:['habitos'],trips:['viagens'],wishes:['viagens','wishes'],journal:['diario'],letters:['diario','letters']};

/* Exemplos opcionais, sempre marcados. Nunca incluem dados financeiros. */
function examples(){const t=today(),x=(c,o)=>Store.put(c,{...o,ex:1},true);
 x('tasks',{title:'Revisar roteiro da gravação',date:t,time:'10:00',prio:'alta',cat:'c-trabalho',status:'fazer'});
 x('tasks',{title:'Separar referências para o moodboard',date:addD(t,1),prio:'media',cat:'c-dizer',status:'andamento'});
 x('tasks',{title:'Organizar a mesa de estudos',date:t,prio:'baixa',cat:'c-pessoal',status:'concluido',doneAt:t});
 x('events',{title:'Reunião de alinhamento',date:t,time:'15:00',end:'16:00',cat:'c-trabalho'});
 x('events',{title:'Culto de domingo',date:addD(wkStart(t),6),time:'18:00',cat:'c-fe',star:true});
 x('goals',{name:'Montar meu portfólio de direção de arte',desc:'Reunir os melhores projetos em um só lugar.',area:'Carreira',focus:'Criação Publicitária e Produção',hor:'medio',due:addM(t,4),prio:'alta',status:'andamento',prog:33,steps:[{t:'Escolher seis projetos',d:1},{t:'Escrever o contexto de cada um',d:0},{t:'Publicar on-line',d:0}]});
 const w=wkStart(t);x('recs',{title:'Programa Exemplo A',date:addD(w,1),time:'13:00',end:'17:00',place:'Estúdio 1',status:'agendada',acts:[{n:'Cliente Exemplo',p:'',b:'sim'},{n:'Outro Cliente',p:'',b:'nao'}]});
 x('recs',{title:'Programa Exemplo B',date:addD(w,3),time:'09:30',end:'12:00',status:'agendada',acts:[{n:'Cliente Exemplo',p:'',b:''}]});
 x('skills',{name:'Motion design',next:true,lvl:'2',goal:'4',how:'Um estudo curto por semana.'});
 const c=x('clients',{name:'Cliente Exemplo',status:'ativo',seg:'Cafeteria'});
 x('projects',{name:'Identidade visual',client:c.id,stage:'criacao',due:addD(t,12),resp:'Samuel',prog:50,steps:[{t:'Moodboard',d:1},{t:'Logo',d:0}]});
 const s=x('subjects',{name:'Disciplina Exemplo',sem:'4º período',total:40});
 x('exams',{title:'Entrega do trabalho final',type:'Trabalho',subject:s.id,date:addD(t,9),status:'andamento',weight:1});
 x('wins',{title:'Organizei minha vida em um só lugar',date:t,area:'Pessoal'});
 x('wishes',{place:'Lisboa',type:'Internacional',prio:'alta',why:'Arquitetura, design e pastéis de nata.'});Store.onchange()}
const exs=()=>COLLS.flatMap(c=>Object.values(Store.raw[c]).filter(r=>r.ex&&!r.del).map(r=>[c,r.id]));
