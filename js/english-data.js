'use strict';
/* ===== Curso de inglês: primeira parte. Conteúdo próprio do app.
   #  id | título | objetivo      *  explicação (`exemplo` pode ser ouvido)
   v  inglês=português            s  frase=tradução
   q  pergunta ; certa ; errada ; errada ; por quê      d  fala=tradução ===== */
const EN_LV=[
 {id:'a1',n:'Básico',cefr:'A1',d:'Apresentar-se, falar da rotina e pedir o que precisa.'},
 {id:'a2',n:'Elementar',cefr:'A2',d:'Contar o que fez, planejar e viajar.'},
 {id:'b1',n:'Intermediário',cefr:'B1',d:'Dar opinião, contar histórias e falar com naturalidade.'},
 {id:'pro',n:'Trabalho',cefr:'B1+',d:'Reuniões, e-mails, publicidade e produção de TV.'}];
const EN_TXT={a1:`
# a1-1 | Primeiros contatos | Cumprimentar, dizer seu nome e de onde você é
* Em inglês o sujeito quase nunca some. Em português dá para dizer "sou Samuel"; em inglês é \`I am Samuel.\`
* O verbo to be significa ser e estar: \`I am\`, \`you are\`. Na fala, encurta: \`I'm\`, \`you're\`.
* Para perguntar, o verbo vem antes: \`Are you from Brazil?\` Para negar, use not: \`I'm not tired.\`
* \`Good evening\` é cumprimento de quem chega à noite. \`Good night\` é despedida.
v hello=olá | good morning=bom dia | good night=boa noite (despedida) | name=nome | friend=amigo | nice to meet you=prazer em conhecer você | thank you=obrigado | please=por favor | sorry=desculpe | see you later=até mais tarde
s My name is Samuel.=Meu nome é Samuel. | I am from Brazil.=Eu sou do Brasil. | Where are you from?=De onde você é? | How are you today?=Como você está hoje? | I'm fine, thank you.=Estou bem, obrigado. | This is my friend Ana.=Esta é minha amiga Ana. | You are very kind.=Você é muito gentil.
q ___ from São Paulo. ; I'm ; I ; Am ; A frase precisa de sujeito e verbo: I + am.
q ___ you a student? ; Are ; Is ; Am ; Com you, o verbo é sempre are.
q Você está indo dormir. O que diz? ; Good night. ; Good evening. ; Good morning. ; Good night é despedida; good evening é para quem chega.
q Qual é a forma negativa? ; I'm not tired. ; I no tired. ; I don't tired. ; Com to be, basta colocar not depois do verbo.
q Nice to meet you! ; Nice to meet you too! ; I'm from Brazil. ; You're welcome. ; Too quer dizer também.
d Hi! I'm Emma. What's your name?=Oi! Eu sou a Emma. Qual é o seu nome?
d Hi, Emma. I'm Samuel. Nice to meet you.=Oi, Emma. Eu sou o Samuel. Prazer em conhecer você.
d Nice to meet you too. Are you from here?=O prazer é meu. Você é daqui?
d No, I'm not. I'm from Brazil.=Não. Eu sou do Brasil.
# a1-2 | Família e pessoas | Falar de outras pessoas com he, she e they
* \`He is\` para homem, \`she is\` para mulher, \`it is\` para coisas, \`they are\` para mais de um.
* Os possessivos seguem o dono: \`his car\` é o carro dele, \`her car\` é o carro dela.
* Para dizer de quem é algo, use apóstrofo e s: \`Ana's brother\` é o irmão da Ana.
* Profissão no singular pede a ou an: \`She is a doctor.\` \`He is an engineer.\`
v mother=mãe | father=pai | brother=irmão | sister=irmã | parents=pais (pai e mãe) | children=filhos | husband=marido | wife=esposa | young=jovem | tall=alto
s She is my sister.=Ela é minha irmã. | His brother is tall.=O irmão dele é alto. | They are my parents.=Eles são meus pais. | Her name is Julia.=O nome dela é Julia. | My father is a teacher.=Meu pai é professor. | Is he your husband?=Ele é seu marido? | Ana's mother is not here.=A mãe da Ana não está aqui.
q She ___ my cousin. ; is ; are ; am ; He, she e it usam is.
q O carro dela ; her car ; his car ; she car ; Her indica que a dona é mulher.
q My father is ___ engineer. ; an ; a ; the ; Antes de som de vogal, use an.
q They ___ at home. ; aren't ; isn't ; amn't ; They usa are, então a negativa é aren't.
q Parents significa ; pai e mãe ; parentes ; padrinhos ; É um falso cognato: parentes em inglês são relatives.
d Who is she?=Quem é ela?
d She's my sister, Laura. She's a designer.=É minha irmã, Laura. Ela é designer.
d And are they your parents?=E eles são seus pais?
d Yes, they are. My father is very funny.=São, sim. Meu pai é muito engraçado.
# a1-3 | Números, horas e dias | Dizer a hora, a data e quanto custa
* Para horas, use it is: \`It's three o'clock.\` \`It's half past two.\` é duas e meia.
* Use at para horas, on para dias e in para meses: \`at 7\`, \`on Monday\`, \`in July\`.
* AM vai da meia-noite ao meio-dia, e PM do meio-dia à meia-noite.
* Dias e meses começam sempre com letra maiúscula: \`Monday\`, \`January\`.
v today=hoje | tomorrow=amanhã | yesterday=ontem | week=semana | month=mês | Monday=segunda-feira | Wednesday=quarta-feira | Saturday=sábado | twelve=doze | twenty=vinte
s What time is it?=Que horas são? | It's half past seven.=São sete e meia. | The class is on Monday.=A aula é na segunda. | My birthday is in July.=Meu aniversário é em julho. | How much is it?=Quanto custa? | The meeting is at ten.=A reunião é às dez. | See you on Saturday.=Até sábado.
q The movie is ___ 8 pm. ; at ; on ; in ; Horários pedem at.
q My exam is ___ Friday. ; on ; at ; in ; Dias da semana pedem on.
q 2:30 ; half past two ; two and half ; half two hours ; Half past two é meia hora depois das duas.
q We travel ___ July. ; in ; on ; at ; Meses pedem in.
q Qual está escrito certo? ; Tuesday ; tuesday ; Tusday ; Dias da semana levam maiúscula.
d Excuse me, what time is it?=Com licença, que horas são?
d It's a quarter past nine.=São nove e quinze.
d Oh no! My class is at nine.=Ah, não! Minha aula é às nove.
d Don't worry. Today is Saturday!=Não se preocupe. Hoje é sábado!
# a1-4 | Minha rotina | Falar do que você faz todo dia
* O presente simples fala de hábitos: \`I work in the morning.\`
* Com he, she e it, o verbo ganha s: \`She works here.\` \`He goes home at six.\`
* Para perguntar e negar, use do ou does: \`Do you work here?\` \`He doesn't like coffee.\`
* Com does, o verbo principal perde o s: \`Does she work here?\`
v wake up=acordar | get up=levantar-se | work=trabalhar | study=estudar | read=ler | sleep=dormir | always=sempre | never=nunca | usually=geralmente | early=cedo
s I wake up at six.=Eu acordo às seis. | She works at a TV station.=Ela trabalha em uma emissora de TV. | We study at night.=Nós estudamos à noite. | He doesn't drink coffee.=Ele não toma café. | Do you work on Saturdays?=Você trabalha aos sábados? | I usually read before bed.=Eu geralmente leio antes de dormir. | They never arrive late.=Eles nunca chegam atrasados.
q He ___ in an agency. ; works ; work ; working ; Com he, o verbo ganha s.
q ___ she speak English? ; Does ; Do ; Is ; Perguntas com she usam does.
q I ___ like mornings. ; don't ; doesn't ; not ; Com I, a negativa é don't.
q Does he ___ early? ; get up ; gets up ; getting up ; Depois de does, o verbo volta à forma simples.
q Onde vai always? ; I always study at night. ; Always I study at night. ; I study always at night. ; Advérbios de frequência vêm antes do verbo principal.
d What do you do in the morning?=O que você faz de manhã?
d I get up early and go to work.=Eu me levanto cedo e vou para o trabalho.
d Do you study too?=Você também estuda?
d Yes, I study advertising at night.=Sim, eu estudo publicidade à noite.
# a1-5 | Comida e restaurante | Pedir, agradecer e pagar a conta
* Para pedir com educação, use \`I'd like\` em vez de I want: \`I'd like a coffee, please.\`
* Coisas que se contam usam a ou an: \`an apple\`. O que não se conta usa some: \`some water\`.
* Em perguntas e negativas, some vira any: \`Do you have any juice?\`
* \`Can I have the check, please?\` é como se pede a conta nos Estados Unidos.
v water=água | bread=pão | chicken=frango | rice=arroz | beans=feijão | breakfast=café da manhã | lunch=almoço | dinner=jantar | hungry=com fome | check=conta (restaurante)
s I'd like some water, please.=Eu gostaria de água, por favor. | Can I see the menu?=Posso ver o cardápio? | We don't have any milk.=Nós não temos leite. | I'm hungry.=Estou com fome. | The chicken is delicious.=O frango está delicioso. | Can we have the check, please?=Pode trazer a conta, por favor? | I eat fruit for breakfast.=Eu como fruta no café da manhã.
q I'd like ___ orange juice. ; some ; a ; many ; Suco não se conta, então usa some.
q Do you have ___ bread? ; any ; a ; many ; Em perguntas, some costuma virar any.
q O pedido mais educado é ; I'd like a sandwich, please. ; I want a sandwich. ; Give me a sandwich. ; I'd like equivale a eu gostaria.
q She eats ___ apple every day. ; an ; a ; some ; Apple começa com som de vogal.
q Estou com fome. ; I'm hungry. ; I have hungry. ; I'm with hungry. ; Fome, sede e frio usam to be em inglês.
d Good evening. Are you ready to order?=Boa noite. Vocês já querem pedir?
d Yes. I'd like the chicken with rice, please.=Sim. Eu gostaria do frango com arroz, por favor.
d Anything to drink?=Algo para beber?
d Just some water, thank you.=Só água, obrigado.
# a1-6 | Casa e cidade | Dizer onde as coisas estão
* Existe ou há: \`There is a bank here.\` No plural: \`There are two banks.\`
* In é dentro, on é sobre, under é embaixo, next to é ao lado.
* Para pedir direção: \`Where is the subway station?\` \`How do I get to the museum?\`
* \`Turn left\` é vire à esquerda, \`turn right\` à direita, \`go straight\` siga reto.
v house=casa | kitchen=cozinha | bedroom=quarto | street=rua | subway=metrô | near=perto | far=longe | left=esquerda | right=direita | next to=ao lado de
s There is a park near my house.=Há um parque perto da minha casa. | There are two bedrooms.=Há dois quartos. | The keys are on the table.=As chaves estão sobre a mesa. | Turn left at the corner.=Vire à esquerda na esquina. | Is there a pharmacy near here?=Há uma farmácia aqui perto? | The bank is next to the church.=O banco fica ao lado da igreja. | It isn't far from here.=Não é longe daqui.
q ___ three chairs in the kitchen. ; There are ; There is ; They are ; Three chairs é plural.
q The book is ___ the table. ; on ; in ; at ; On indica sobre uma superfície.
q ___ a subway station here? ; Is there ; There is ; Has ; Na pergunta, is vem antes de there.
q Vire à direita. ; Turn right. ; Go straight. ; Turn left. ; Right é direita e left é esquerda.
q Tem um café aqui. ; There is a café here. ; Have a café here. ; It has a café here. ; No sentido de existir, use there is, nunca have.
d Excuse me, how do I get to the subway?=Com licença, como chego ao metrô?
d Go straight and turn left at the bank.=Siga reto e vire à esquerda no banco.
d Is it far?=É longe?
d No, it's five minutes from here.=Não, fica a cinco minutos daqui.
`,a2:`
# a2-1 | Agora mesmo | Dizer o que está acontecendo
* Use to be + verbo com ing: \`I am working now.\` \`They are waiting.\`
* Rotina é presente simples: \`I work here.\` Agora é contínuo: \`I'm working from home today.\`
* Também vale para planos marcados: \`We're meeting Ana tomorrow.\`
* Verbos de estado não levam ing: diga \`I know\`, \`I like\`, \`I want\`.
v now=agora | right now=agora mesmo | wait=esperar | wear=vestir, usar | rain=chover | look for=procurar | listen to=ouvir | busy=ocupado | still=ainda | outside=lá fora
s I'm working from home today.=Estou trabalhando de casa hoje. | What are you doing?=O que você está fazendo? | It's raining outside.=Está chovendo lá fora. | She is looking for her phone.=Ela está procurando o celular dela. | They aren't listening to me.=Eles não estão me ouvindo. | We're having lunch now.=Estamos almoçando agora. | He is wearing a black shirt.=Ele está usando uma camisa preta.
q Look! It ___. ; is raining ; rains ; raining ; Look mostra que está acontecendo agora.
q I ___ what you mean. ; know ; am knowing ; knowing ; Know é verbo de estado e não leva ing.
q She ___ coffee every day. ; drinks ; is drinking ; drink ; Every day indica rotina: presente simples.
q What ___ you doing? ; are ; do ; is ; O contínuo sempre usa to be.
q We ___ Ana tomorrow at 5. ; are meeting ; meets ; meeting ; Um plano já marcado pode usar o contínuo.
d Hey, are you busy?=Ei, você está ocupado?
d A little. I'm finishing a presentation.=Um pouco. Estou terminando uma apresentação.
d Okay. I'm waiting for you downstairs.=Certo. Estou esperando você lá embaixo.
d Great. I'm coming!=Ótimo. Já estou indo!
# a2-2 | Ontem foi assim | Falar do passado com was, were e verbos regulares
* O passado de to be é was ou were: \`I was tired.\` \`They were late.\`
* Verbos regulares ganham ed para todas as pessoas: \`I worked\`, \`she worked\`.
* Ago fica depois do tempo: \`two days ago\` é há dois dias.
* O ed soa como t em \`watched\`, como d em \`played\` e como id em \`wanted\`.
v last week=semana passada | last night=ontem à noite | ago=atrás (tempo) | watch=assistir | call=ligar, telefonar | finish=terminar | start=começar | talk=conversar | tired=cansado | late=atrasado
s I was at work yesterday.=Eu estava no trabalho ontem. | We watched a movie last night.=Nós assistimos a um filme ontem à noite. | She called me two days ago.=Ela me ligou há dois dias. | They were very tired.=Eles estavam muito cansados. | Was the class good?=A aula foi boa? | He finished the project last week.=Ele terminou o projeto na semana passada. | It wasn't easy.=Não foi fácil.
q They ___ at the party. ; were ; was ; are ; They usa were no passado.
q I ___ to my boss yesterday. ; talked ; talk ; talking ; Yesterday pede passado.
q Há três anos ; three years ago ; ago three years ; three years behind ; Ago vem depois do tempo.
q ___ you at home last night? ; Were ; Was ; Did ; Com to be, a pergunta usa were, sem did.
q She ___ the video in 2020. ; started ; start ; starts ; O verbo regular recebe ed.
d How was your weekend?=Como foi seu fim de semana?
d It was great! I visited my family.=Foi ótimo! Visitei minha família.
d Were your cousins there?=Seus primos estavam lá?
d Yes, and we cooked together.=Sim, e nós cozinhamos juntos.
# a2-3 | Verbos irregulares | Contar o que você fez e perguntar com did
* Muitos verbos comuns mudam no passado: go vira \`went\`, have vira \`had\`, see vira \`saw\`.
* Perguntas usam did e o verbo volta ao normal: \`Did you go?\`
* Negativas usam didn't: \`I didn't see it.\` Não diga didn't saw.
* Decore em pares: \`buy, bought\`, \`make, made\`, \`take, took\`, \`come, came\`.
v went=foi (ir) | had=teve | saw=viu | bought=comprou | made=fez, criou | took=pegou, levou | came=veio | said=disse | wrote=escreveu | forgot=esqueceu
s I went to the beach last summer.=Eu fui à praia no verão passado. | Did you see the message?=Você viu a mensagem? | She bought a new camera.=Ela comprou uma câmera nova. | We didn't have time.=Nós não tivemos tempo. | He forgot my name.=Ele esqueceu meu nome. | What did you say?=O que você disse? | They came by car.=Eles vieram de carro.
q Did you ___ the email? ; write ; wrote ; written ; Depois de did, o verbo volta à forma simples.
q I ___ to the gym yesterday. ; went ; go ; goed ; Went é o passado de go.
q He ___ the news. ; didn't see ; didn't saw ; not saw ; Didn't já marca o passado.
q O passado de buy é ; bought ; buyed ; brought ; Brought é o passado de bring, trazer.
q Where ___ you go? ; did ; were ; do ; Perguntas no passado simples usam did.
d Did you go to the concert?=Você foi ao show?
d Yes, I did. I took some amazing photos.=Fui. Tirei umas fotos incríveis.
d Did Ana come with you?=A Ana foi com você?
d No, she didn't. She had to work.=Não. Ela teve que trabalhar.
# a2-4 | Planos para o futuro | Falar do que vai acontecer
* Plano decidido: going to. \`I'm going to travel in July.\`
* Decisão na hora, promessa ou previsão: will. \`I'll help you.\`
* A negativa de will é won't: \`I won't be late.\`
* Na fala, going to costuma soar como gonna, mas escreva going to.
v next year=ano que vem | soon=em breve | plan=plano | travel=viajar | save money=economizar dinheiro | maybe=talvez | probably=provavelmente | promise=prometer | later=mais tarde | weekend=fim de semana
s I'm going to study tonight.=Eu vou estudar hoje à noite. | We're going to travel in July.=Nós vamos viajar em julho. | I'll call you later.=Eu te ligo mais tarde. | It won't take long.=Não vai demorar. | Are you going to buy it?=Você vai comprar isso? | She will probably be late.=Ela provavelmente vai se atrasar. | What are you going to do this weekend?=O que você vai fazer neste fim de semana?
q The phone is ringing. I ___ it. ; 'll get ; 'm going to get ; got ; Decisão tomada na hora usa will.
q We ___ get married in May. It's all planned. ; are going to ; will to ; go to ; Plano já decidido usa going to.
q I ___ tell anyone. I promise. ; won't ; don't ; not will ; Won't é a negativa de will.
q ___ you going to come? ; Are ; Will ; Do ; Going to anda com to be.
q She will ___ happy. ; be ; is ; being ; Depois de will, o verbo fica na forma simples.
d What are you going to do in July?=O que você vai fazer em julho?
d We're going to visit the northeast of Brazil.=Vamos visitar o nordeste do Brasil.
d That sounds amazing! Send me photos.=Parece incrível! Me mande fotos.
d I will, I promise!=Vou mandar, prometo!
# a2-5 | Viagem | Resolver aeroporto, hotel e transporte
* Pedidos usam can ou could: \`Could you help me?\` é mais educado que can.
* Permissão: \`Can I leave my bag here?\`
* Para dizer que tem uma reserva: \`I have a reservation under Silva.\`
* Se não entendeu, peça: \`Could you say that again, please?\`
v flight=voo | gate=portão de embarque | luggage=bagagem | passport=passaporte | ticket=passagem, ingresso | reservation=reserva | towel=toalha | delayed=atrasado (voo) | one-way=só de ida | round trip=ida e volta
s Could you help me, please?=Você poderia me ajudar, por favor? | Where is gate twelve?=Onde fica o portão doze? | My flight is delayed.=Meu voo está atrasado. | I have a reservation for two nights.=Tenho uma reserva para duas noites. | Can I pay by card?=Posso pagar com cartão? | I need a round trip ticket.=Preciso de uma passagem de ida e volta. | What time is breakfast?=A que horas é o café da manhã?
q ___ you speak more slowly, please? ; Could ; Are ; Would to ; Could faz um pedido educado.
q Can I ___ my luggage here? ; leave ; to leave ; leaving ; Depois de can, o verbo vem sem to.
q Luggage é ; bagagem, sem plural ; mala, plural luggages ; mochila ; Luggage não se conta: diga two pieces of luggage.
q Não entendeu? Diga ; Could you say that again? ; What you said? ; Repeat! ; É a forma educada de pedir para repetir.
q I'd like ___ to London, one-way. ; a ticket ; a passage ; a card ; Passagem de transporte é ticket.
d Good afternoon. I have a reservation under Silva.=Boa tarde. Tenho uma reserva em nome de Silva.
d Welcome! Could I see your passport?=Bem-vindo! Posso ver seu passaporte?
d Of course. Is breakfast included?=Claro. O café da manhã está incluído?
d Yes, from six thirty to ten.=Sim, das seis e meia às dez.
# a2-6 | Comparar e escolher | Comparar preços, lugares e pessoas
* Palavras curtas ganham er: \`cheaper than\`, \`bigger than\`.
* Palavras longas usam more: \`more expensive than\`.
* O máximo usa the com est ou the most: \`the cheapest\`, \`the most beautiful\`.
* Irregulares: good, \`better\`, \`the best\`; bad, \`worse\`, \`the worst\`.
v cheap=barato | expensive=caro | better=melhor | worse=pior | big=grande | small=pequeno | size=tamanho | try on=experimentar (roupa) | discount=desconto | than=do que
s This one is cheaper.=Este é mais barato. | The blue shirt is better than the green one.=A camisa azul é melhor do que a verde. | It's the best restaurant in town.=É o melhor restaurante da cidade. | English is easier than German.=Inglês é mais fácil do que alemão. | Can I try it on?=Posso experimentar? | Do you have a smaller size?=Você tem um tamanho menor? | This is the most expensive one.=Este é o mais caro.
q My phone is ___ than yours. ; newer ; more new ; newest ; New é curto e recebe er.
q This hotel is ___ than that one. ; more comfortable ; comfortabler ; most comfortable ; Palavras longas usam more.
q It was the ___ day of my life. ; best ; better ; goodest ; The best é o superlativo de good.
q Today is ___ than yesterday. ; worse ; badder ; worst ; Bad vira worse na comparação.
q São Paulo is ___ city in Brazil. ; the biggest ; bigger ; the most big ; O superlativo leva the e est, dobrando o g.
d How much are these shoes?=Quanto custam estes sapatos?
d Eighty dollars. But those are cheaper.=Oitenta dólares. Mas aqueles são mais baratos.
d These are more comfortable. I'll take them.=Estes são mais confortáveis. Vou levar.
d Great choice!=Ótima escolha!
`,b1:`
# b1-1 | Experiências de vida | Dizer o que você já fez, sem dizer quando
* Use have ou has + particípio: \`I have visited Rio.\` \`She has finished.\`
* Se disser quando, volte ao passado simples: \`I visited Rio in 2023.\`
* Ever é alguma vez, never é nunca, just é acabou de, already é já e yet é ainda.
* For é duração e since é início: \`for two years\`, \`since 2024\`.
v already=já | yet=ainda (negativas) | ever=alguma vez | just=acabou de | since=desde | for=por, há (duração) | been=estado, ido (particípio) | seen=visto | done=feito | written=escrito
s I have never been to London.=Eu nunca fui a Londres. | Have you ever worked on TV?=Você já trabalhou na TV? | She has just left.=Ela acabou de sair. | We haven't finished yet.=Nós ainda não terminamos. | I've lived here for ten years.=Eu moro aqui há dez anos. | He has already seen this movie.=Ele já viu este filme. | They have known each other since 2020.=Eles se conhecem desde 2020.
q I ___ to Rio in 2023. ; went ; have gone ; have been ; Com data definida, use o passado simples.
q ___ you ever eaten sushi? ; Have ; Did ; Do ; Ever com experiência de vida pede have.
q She has worked here ___ 2022. ; since ; for ; from ; Since marca o ponto de início.
q We've been friends ___ five years. ; for ; since ; during ; For marca a duração.
q I haven't sent it ___. ; yet ; already ; ever ; Yet fecha frases negativas.
d Have you ever been abroad?=Você já foi para o exterior?
d No, I haven't. Have you?=Não. E você?
d Yes, I've been to Chile twice.=Sim, já fui ao Chile duas vezes.
d Really? When did you go?=Sério? Quando você foi?
# b1-2 | Conselhos e regras | Usar should, must e have to
* Conselho: should. \`You should rest.\`
* Obrigação de regra ou necessidade: have to. \`I have to work on Saturday.\`
* Mustn't é proibido. Don't have to é não precisa. São bem diferentes.
* Must também serve para deduzir: \`You must be tired.\`
v should=deveria | must=deve | rest=descansar | allowed=permitido | rule=regra | advice=conselho | headache=dor de cabeça | deadline=prazo final | avoid=evitar | instead=em vez disso
s You should talk to her.=Você deveria falar com ela. | I have to finish this today.=Eu tenho que terminar isto hoje. | You don't have to come.=Você não precisa vir. | You mustn't park here.=É proibido estacionar aqui. | She must be tired.=Ela deve estar cansada. | What should I do?=O que eu devo fazer? | He has to wear a uniform.=Ele tem que usar uniforme.
q É proibido fumar. ; You mustn't smoke here. ; You don't have to smoke here. ; You shouldn't to smoke here. ; Mustn't proíbe; don't have to só dispensa.
q She ___ wake up early for work. ; has to ; have to ; must to ; Com she, have vira has.
q You ___ see a doctor. ; should ; should to ; ought ; Should vem direto com o verbo, sem to.
q Tomorrow is a holiday. We ___ work. ; don't have to ; mustn't ; haven't to ; Não precisa trabalhar: don't have to.
q Can you give me ___? ; some advice ; an advice ; advices ; Advice não se conta em inglês.
d I have a terrible headache.=Estou com uma dor de cabeça terrível.
d You should rest for a while.=Você deveria descansar um pouco.
d I can't. I have to meet a deadline.=Não posso. Tenho que cumprir um prazo.
d Then ask someone to help you.=Então peça para alguém ajudar você.
# b1-3 | Se acontecer | Falar de condições e consequências
* Situação possível: if + presente, will + verbo. \`If it rains, I'll stay home.\`
* Não use will logo depois de if nesse caso.
* Situação imaginária: if + passado, would + verbo. \`If I had time, I would travel.\`
* Para conselhos: \`If I were you, I would accept.\`
v if=se | unless=a menos que | otherwise=senão | win=ganhar | miss=perder (ônibus, chance) | happen=acontecer | would=iria (condicional) | chance=chance | enough=suficiente | in case=caso, por precaução
s If it rains, we'll stay home.=Se chover, vamos ficar em casa. | If I had more time, I would read more.=Se eu tivesse mais tempo, leria mais. | You'll miss the bus if you don't run.=Você vai perder o ônibus se não correr. | If I were you, I would accept the job.=Se eu fosse você, aceitaria o emprego. | What would you do if you won?=O que você faria se ganhasse? | I'll call you if anything happens.=Eu te ligo se acontecer alguma coisa. | We can't start unless he arrives.=Não podemos começar a menos que ele chegue.
q If she ___, I'll tell her. ; calls ; will call ; called ; Depois de if, use presente, não will.
q If I ___ rich, I would travel the world. ; were ; am ; will be ; Situação imaginária usa o passado: were.
q If you study, you ___ pass. ; will ; would ; did ; Condição possível leva will no resultado.
q I would buy it if I ___ enough money. ; had ; have ; would have ; Com would no resultado, if leva passado.
q Unless significa ; a menos que ; até que ; mesmo que ; Unless equivale a if not.
d What will you do if they say no?=O que você vai fazer se eles disserem não?
d If they say no, I'll try another client.=Se disserem não, vou tentar outro cliente.
d If I were you, I'd prepare two options.=Se eu fosse você, prepararia duas opções.
d Good idea. I'll do that.=Boa ideia. Vou fazer isso.
# b1-4 | Contar histórias | Dar contexto e falar de como as coisas eram
* Cenário em andamento: was ou were + ing. \`I was sleeping when you called.\`
* O fato que interrompe fica no passado simples: \`when you called\`.
* Hábitos que acabaram: used to. \`I used to play soccer.\`
* Organize com \`first\`, \`then\`, \`suddenly\`, \`in the end\`.
v used to=costumava | while=enquanto | suddenly=de repente | then=então, depois | in the end=no final | grow up=crescer (pessoa) | childhood=infância | fall=cair | realize=perceber | laugh=rir
s I was sleeping when you called.=Eu estava dormindo quando você ligou. | We used to live near the beach.=Nós morávamos perto da praia. | Suddenly, the lights went out.=De repente, as luzes se apagaram. | While I was cooking, she was working.=Enquanto eu cozinhava, ela trabalhava. | I grew up in a small town.=Eu cresci em uma cidade pequena. | Then I realized my mistake.=Então percebi meu erro. | In the end, everyone laughed.=No final, todos riram.
q I ___ TV when the phone rang. ; was watching ; watched ; am watching ; Ação em andamento no passado: was + ing.
q She ___ long hair. Now it's short. ; used to have ; use to have ; was having ; Used to fala de algo que já não é assim.
q While we were talking, he ___. ; arrived ; was arrive ; arrives ; O fato pontual fica no passado simples.
q Realize significa ; perceber ; realizar ; relaxar ; É um falso cognato: realizar algo é accomplish.
q Did you ___ play here? ; use to ; used to ; using to ; Depois de did, used vira use.
d You won't believe what happened yesterday.=Você não vai acreditar no que aconteceu ontem.
d Tell me!=Me conta!
d I was walking to work when I saw my old teacher.=Eu estava indo a pé para o trabalho quando vi meu antigo professor.
d No way! Did he remember you?=Não acredito! Ele se lembrou de você?
# b1-5 | Dar sua opinião | Concordar, discordar e explicar por quê
* Para opinar: \`In my opinion\`, \`I think that\`, \`From my point of view\`.
* Concordar é verbo, sem to be: \`I agree with you.\` Nunca I am agree.
* Discorde com gentileza: \`I see your point, but I'm not sure.\`
* Ligue ideias: \`however\` é porém, \`although\` é embora, \`therefore\` é portanto.
v agree=concordar | disagree=discordar | opinion=opinião | however=porém | although=embora | because=porque | therefore=portanto | instead of=em vez de | actually=na verdade | point of view=ponto de vista
s I agree with you.=Eu concordo com você. | I see your point, but I'm not sure.=Entendo seu ponto, mas não tenho certeza. | Although it was late, we continued.=Embora fosse tarde, continuamos. | Actually, I prefer the first option.=Na verdade, prefiro a primeira opção. | What do you think about it?=O que você acha disso? | It's cheap; however, it's not good.=É barato; porém, não é bom. | We should walk instead of driving.=Deveríamos andar em vez de dirigir.
q Eu concordo. ; I agree. ; I am agree. ; I'm agreeing. ; Agree é verbo e não precisa de to be.
q Actually significa ; na verdade ; atualmente ; ativamente ; Atualmente é currently ou nowadays.
q ___ it was expensive, I bought it. ; Although ; However ; Because ; Although liga duas ideias opostas na mesma frase.
q What do you think ___ the idea? ; about ; in ; for ; Think about é pensar a respeito.
q Instead of ___, let's take the subway. ; driving ; drive ; to drive ; Depois de preposição, o verbo leva ing.
d I think we should change the color.=Acho que deveríamos mudar a cor.
d I see your point, but the client likes it.=Entendo seu ponto, mas o cliente gosta dela.
d That's true. What about the font?=É verdade. E a fonte?
d I agree with you there. Let's change it.=Nisso eu concordo com você. Vamos mudar.
# b1-6 | Phrasal verbs | Entender os verbos que mudam com uma palavrinha
* Verbo + partícula cria outro sentido: \`give\` é dar, \`give up\` é desistir.
* Alguns podem se separar: \`turn off the light\` ou \`turn the light off\`.
* Com pronome, separe sempre: \`turn it off\`, nunca turn off it.
* Aprenda em frases, não em listas soltas.
v give up=desistir | find out=descobrir | turn on=ligar (aparelho) | turn off=desligar | put off=adiar | run out of=ficar sem | get along with=dar-se bem com | come up with=ter (uma ideia) | look forward to=esperar com ansiedade | figure out=entender, resolver
s Don't give up now.=Não desista agora. | I need to figure this out.=Eu preciso resolver isto. | We ran out of coffee.=Nós ficamos sem café. | She came up with a great idea.=Ela teve uma ótima ideia. | Can you turn it off?=Você pode desligar isso? | I get along with my team.=Eu me dou bem com a minha equipe. | They put off the meeting.=Eles adiaram a reunião.
q The music is loud. Please turn ___. ; it off ; off it ; it of ; Com pronome, ele fica no meio.
q We ran ___ paper. ; out of ; off ; up with ; Run out of é ficar sem algo.
q I'm looking forward to ___ you. ; seeing ; see ; saw ; Aqui to é preposição, então o verbo leva ing.
q Put off significa ; adiar ; desligar ; vestir ; Put on é vestir; put off é adiar.
q How did you ___ about it? ; find out ; find off ; give up ; Find out é descobrir uma informação.
d I can't figure out this problem.=Não consigo resolver este problema.
d Don't give up. Let's look at it together.=Não desista. Vamos olhar isso juntos.
d Thanks! I ran out of ideas.=Obrigado! Fiquei sem ideias.
d We'll come up with something.=Vamos pensar em alguma coisa.
`,pro:`
# pro-1 | Apresentação profissional | Falar do seu trabalho em uma entrevista
* Diga o que faz e onde: \`I work as an intern at a TV network.\`
* Com o tempo de casa, use o present perfect: \`I've worked there for a year.\`
* Para pontos fortes: \`I'm good at organizing\`, sempre com ing depois de at.
* Internship é estágio. Stage é palco: não confunda.
v intern=estagiário | internship=estágio | skill=habilidade | experience=experiência | hire=contratar | salary=salário | strength=ponto forte | weakness=ponto fraco | team=equipe | degree=diploma, graduação
s I work as an intern at a TV network.=Eu trabalho como estagiário em uma rede de TV. | I'm studying advertising.=Estou cursando publicidade. | I'm good at solving problems.=Sou bom em resolver problemas. | I have two years of experience.=Tenho dois anos de experiência. | I want to become a creative director.=Quero me tornar diretor de criação. | Tell me about yourself.=Fale sobre você. | I'm responsible for client meetings.=Sou responsável pelas reuniões com clientes.
q I'm good at ___ people. ; managing ; manage ; to manage ; Depois de at, o verbo leva ing.
q Estágio ; internship ; stage ; estage ; Stage é palco ou etapa.
q I work ___ an art director. ; as ; like ; how ; As indica a função que você exerce.
q I ___ there since March. ; have worked ; work ; am working ; Since com ação que continua pede present perfect.
q I'm responsible ___ the budget. ; for ; of ; by ; Responsible sempre anda com for.
d So, tell me about yourself.=Então, fale sobre você.
d I'm an advertising student, and I work in TV production.=Sou estudante de publicidade e trabalho com produção de TV.
d What are your strengths?=Quais são seus pontos fortes?
d I'm organized, and I'm good at working with clients.=Sou organizado e bom em trabalhar com clientes.
# pro-2 | Reuniões | Participar, interromper e combinar próximos passos
* Para abrir: \`Let's get started.\` Para o assunto do dia: \`The first item on the agenda is\`.
* Para interromper com educação: \`Sorry to interrupt, but\`.
* Para confirmar: \`Just to clarify, we need it by Friday, right?\`
* By Friday é até sexta (prazo). Until Friday é algo que continua até sexta.
v schedule=agendar, cronograma | agenda=pauta | minutes=ata | reschedule=remarcar | share the screen=compartilhar a tela | on mute=no mudo | follow up=dar retorno | next steps=próximos passos | clarify=esclarecer | attend=comparecer
s Let's get started.=Vamos começar. | Can everyone see my screen?=Todos conseguem ver minha tela? | You're on mute.=Você está no mudo. | Sorry to interrupt, but I have a question.=Desculpe interromper, mas tenho uma pergunta. | We need it by Friday.=Precisamos disso até sexta. | Could we reschedule the meeting?=Poderíamos remarcar a reunião? | Let's talk about the next steps.=Vamos falar sobre os próximos passos.
q Send the file ___ Friday. ; by ; until ; in ; Prazo final usa by.
q Agenda, em uma reunião, é ; a pauta ; o caderno ; o calendário ; A agenda onde se anota é planner ou calendar.
q Attend a meeting é ; comparecer à reunião ; atender o telefone ; marcar a reunião ; Atender o telefone é answer the phone.
q ___ to interrupt, but we're late. ; Sorry ; Excuse ; Pardon me of ; Sorry to interrupt é a fórmula pronta.
q Let's ___ tomorrow. ; follow up ; follow in ; following ; Follow up é retomar o assunto.
d Can everyone hear me?=Todos conseguem me ouvir?
d Yes, loud and clear. Let's get started.=Sim, perfeitamente. Vamos começar.
d Just to clarify, is the deadline next Monday?=Só para esclarecer, o prazo é na próxima segunda?
d That's right. We need everything by Monday morning.=Isso mesmo. Precisamos de tudo até segunda de manhã.
# pro-3 | E-mails profissionais | Escrever com clareza e no tom certo
* Comece com \`Dear Ms. Smith,\` para o formal ou \`Hi Emma,\` para o dia a dia.
* Diga logo o motivo: \`I'm writing to ask about the budget.\`
* Anexo: \`Please find attached the proposal.\` ou, mais simples, \`I've attached the proposal.\`
* Encerre com \`Best regards,\` ou \`Best,\` e seu nome.
v attached=anexado | attachment=anexo | regarding=a respeito de | request=solicitação | reply=responder | as soon as possible=assim que possível | invoice=fatura, nota | quote=orçamento, cotação | kindly=gentilmente | let me know=me avise
s I'm writing to ask about the budget.=Escrevo para perguntar sobre o orçamento. | I've attached the proposal.=Anexei a proposta. | Thank you for your quick reply.=Obrigado pela resposta rápida. | Let me know if you have any questions.=Me avise se tiver alguma dúvida. | Could you send me the invoice?=Você poderia me enviar a fatura? | I look forward to hearing from you.=Aguardo seu retorno. | Sorry for the late reply.=Desculpe a demora em responder.
q I look forward to ___ from you. ; hearing ; hear ; heard ; Look forward to pede verbo com ing.
q Encerramento profissional ; Best regards, ; Kisses, ; Bye bye, ; Best regards serve para quase todo e-mail de trabalho.
q Please find ___ the report. ; attached ; attaching ; attach ; A expressão pronta é find attached.
q Orçamento que você envia ao cliente ; quote ; budgeter ; estimate cost ; Quote é a cotação; budget é a verba disponível.
q I'm writing ___ your request. ; regarding ; regard ; about to ; Regarding significa a respeito de.
d Hi Emma, did you receive my email?=Oi, Emma, você recebeu meu e-mail?
d Yes, but there was no attachment.=Sim, mas não havia anexo.
d Sorry about that. I'll send it again right away.=Desculpe por isso. Vou enviar de novo agora mesmo.
d Thanks! I'll reply by the end of the day.=Obrigada! Respondo até o fim do dia.
# pro-4 | Publicidade e criação | Falar de briefing, campanha e público
* Publicidade é advertising. Um anúncio é an ad: \`We made a new ad.\`
* Copy é o texto do anúncio e copywriter é quem escreve. Não é cópia.
* Público-alvo é target audience: \`Our target audience is young adults.\`
* Na passiva, o foco é o resultado: \`The campaign was created by our team.\`
v ad=anúncio | advertising=publicidade | target audience=público-alvo | brand=marca | copy=texto publicitário | brief=briefing | launch=lançar, lançamento | awareness=reconhecimento (de marca) | insight=insight, percepção | feedback=retorno, avaliação
s Who is the target audience?=Quem é o público-alvo? | We're launching the campaign in March.=Vamos lançar a campanha em março. | The brief is not clear.=O briefing não está claro. | The client approved the copy.=O cliente aprovou o texto. | This ad was created by our team.=Este anúncio foi criado pela nossa equipe. | The brand needs a new voice.=A marca precisa de uma nova voz. | We got great feedback.=Recebemos um ótimo retorno.
q Publicidade, a área, é ; advertising ; publicity ; propaganda ; Publicity é exposição espontânea na mídia; propaganda tem sentido político.
q The campaign ___ by Ana. ; was created ; created ; was create ; Passiva: was + particípio.
q Copy, na agência, é ; o texto do anúncio ; a cópia do arquivo ; o rascunho ; Copywriter é quem escreve o copy.
q We want to increase brand ___. ; awareness ; aware ; awaring ; Brand awareness é o reconhecimento da marca.
q ___ is our target audience? ; Who ; Which one ; Whose ; Público são pessoas: who.
d What's the main goal of the campaign?=Qual é o principal objetivo da campanha?
d We want to increase brand awareness.=Queremos aumentar o reconhecimento da marca.
d And who is the target audience?=E quem é o público-alvo?
d Young adults who watch videos every day.=Jovens adultos que assistem a vídeos todo dia.
# pro-5 | TV e produção | Acompanhar uma gravação em inglês
* Gravação é shoot ou recording: \`The shoot starts at eight.\`
* O merchandising da TV brasileira é \`product placement\` ou \`branded content\`. Em inglês, merchandising é a exposição de produtos na loja ou os produtos licenciados.
* No estúdio: \`Stand by\`, \`Rolling\`, \`Action\`, \`Cut\`.
* Ao vivo é live, com som de laiv: \`We're live in five minutes.\`
v shoot=gravação, filmagem | set=set, cenário | live=ao vivo | host=apresentador | script=roteiro | crew=equipe técnica | product placement=ação de merchandising | teleprompter=teleprompter | rehearsal=ensaio | sponsor=patrocinador
s The shoot starts at eight.=A gravação começa às oito. | We're live in five minutes.=Estamos ao vivo em cinco minutos. | The host needs the script.=O apresentador precisa do roteiro. | Please be quiet on set.=Silêncio no set, por favor. | The product should face the camera.=O produto deve ficar de frente para a câmera. | The sponsor changed the text.=O patrocinador mudou o texto. | Let's do one more take.=Vamos fazer mais uma tomada.
q O merchandising da TV brasileira é ; product placement ; merchandise ; publicity show ; Merchandise são produtos à venda.
q We're ___ in ten seconds! ; live ; lively ; alive ; Live é ao vivo; alive é vivo.
q The host is ; o apresentador ; o hóspede ; o convidado ; Hóspede e convidado são guest.
q The scene ___ yesterday. ; was recorded ; was record ; recorded was ; Passiva no passado: was + particípio.
q Crew é ; a equipe técnica ; o elenco ; a plateia ; Elenco é cast e plateia é audience.
d Is the product ready for the shoot?=O produto está pronto para a gravação?
d Yes, it's on the counter, next to the host.=Sim, está na bancada, ao lado do apresentador.
d Great. The logo should face the camera.=Ótimo. O logo deve ficar de frente para a câmera.
d Got it. We're live in two minutes!=Entendido. Estamos ao vivo em dois minutos!
# pro-6 | Vender uma ideia | Apresentar uma proposta e responder objeções
* Abra com o problema: \`Your customers don't know you yet.\`
* Guie quem ouve: \`First\`, \`Next\`, \`As you can see\`, \`To sum up\`.
* Fale do resultado: \`This will help you reach more people.\`
* Diante de uma dúvida: \`That's a great question.\` e responda com um dado.
v pitch=apresentação de venda | proposal=proposta | budget=verba, orçamento | goal=objetivo | increase=aumentar | reach=alcançar, alcance | deal=acordo | negotiate=negociar | to sum up=resumindo | result=resultado
s Today I'd like to show you our idea.=Hoje eu gostaria de mostrar nossa ideia. | As you can see, sales increased.=Como vocês podem ver, as vendas aumentaram. | This will help you reach more people.=Isto vai ajudar vocês a alcançar mais pessoas. | That's a great question.=Essa é uma ótima pergunta. | It fits your budget.=Cabe na sua verba. | To sum up, we have three goals.=Resumindo, temos três objetivos. | Do we have a deal?=Temos um acordo?
q Sales ___ by 20%. ; increased ; were increase ; increasing ; By 20% indica quanto subiu no passado.
q Para resumir ; To sum up, ; To resume, ; In summary of, ; Resume é retomar, um falso cognato.
q This will help you ___ your goals. ; reach ; reaching ; reached ; Help + pessoa + verbo na forma simples.
q If you ___ today, we'll include the video. ; sign ; will sign ; signed ; Depois de if, use presente.
q O cliente diz: It's too expensive. Você responde ; I understand. Let's look at the results. ; You are wrong. ; Yes, very expensive. ; Reconheça a objeção e volte ao valor.
d Your idea is interesting, but it's a bit expensive.=Sua ideia é interessante, mas é um pouco cara.
d I understand. Let me show you the expected results.=Entendo. Deixe-me mostrar os resultados esperados.
d Could we start with a smaller package?=Poderíamos começar com um pacote menor?
d Of course. We can start small and grow together.=Claro. Podemos começar pequeno e crescer juntos.
`};
const enParse=(lv,txt)=>{const pr=s=>{const i=s.indexOf('=');return[s.slice(0,i).trim(),s.slice(i+1).trim()]},out=[];let u;
 for(const L of txt.trim().split('\n')){const k=L[0],x=L.slice(2);
  if(k==='#'){const[id,t,g]=x.split('|').map(s=>s.trim());u={id,lv,t,g,p:[],v:[],s:[],q:[],d:[]};out.push(u)}
  else if(k==='*')u.p.push(x);else if(k==='v'||k==='s')u[k]=x.split(' | ').map(pr);else if(k==='d')u.d.push(pr(x));
  else if(k==='q'){const a=x.split(' ; ').map(s=>s.trim());u.q.push({q:a[0],o:a.slice(1,4),w:a[4]})}}
 return out};
const EN_U=Object.entries(EN_TXT).flatMap(([lv,t])=>enParse(lv,t));
