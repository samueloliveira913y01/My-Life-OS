# MY LIFE OS | Meu sistema de vida

Aplicativo gratuito em HTML, CSS e JavaScript puros. Sem cadastro, API, assinatura, banco de dados ou domínio próprio.

## 1. Colocar no ar, de graça (uma vez, no computador)
A instalação no celular exige um endereço https. O GitHub Pages oferece isso no plano gratuito, com repositório público.

1. Descompacte este arquivo e abra a pasta `my-life-os`.
2. Crie uma conta em github.com e confirme o e-mail.
3. Clique em **+ > New repository**. Nome: `my-life-os`. Marque **Public** e clique em **Create repository**.
4. Clique em **uploading an existing file**. Selecione tudo o que está DENTRO da pasta (inclusive as subpastas `css`, `fonts`, `icons` e `js`), arraste para a página e clique em **Commit changes**.
5. Abra **Settings > Pages**. Em **Branch**, escolha `main` e `/ (root)`, e clique em **Save**.
6. Espere até 10 minutos. O endereço será `https://SEU-USUARIO.github.io/my-life-os/`.

## 2. Instalar
- **Computador (Chrome ou Edge):** abra o endereço e clique no ícone de instalar, na barra de endereço.
- **Android (Chrome):** abra o endereço, menu de três pontos, **Adicionar à tela inicial** ou **Instalar app**.
- **iPhone (Safari):** abra o endereço, **Compartilhar > Adicionar à Tela de Início**. Só crie a senha depois, já no app instalado, porque ele guarda dados separados do Safari.

## 3. Criar seu acesso
Na primeira abertura, crie uma senha de pelo menos 8 caracteres. Faça isso em cada aparelho.

- Os dados ficam criptografados (AES-256) e só abrem com a senha.
- Salve a senha no gerenciador do celular ou do navegador para entrar com digital ou rosto.
- O app bloqueia sozinho após 15 minutos parado. Mude isso em **Ajustes > Entrada com senha**.
- **Não existe recuperação de senha.** Guarde também um backup.

## O endereço é público. Meus dados também?
Não. O endereço entrega só o app vazio. Quem abrir em outro aparelho verá "Crie seu acesso", sem nada seu. Seus registros nunca são enviados ao GitHub. O código cita seu primeiro nome, o SBT, a DIZER e o Mackenzie. **Nunca envie um arquivo de backup para o repositório.**

## 4. Conectar o Google (sincronização, agenda, e-mails e avisos)
Você cria uma vez um "ID do cliente" na sua própria conta Google. É gratuito.

1. No computador, entre em https://console.cloud.google.com/auth/overview/personal com a conta Google que você usa na agenda.
2. Escolha **criar um projeto** e o tipo **Aplicativo da Web**. Nome: `MY LIFE OS`.
3. Em **URIs de redirecionamento autorizados**, adicione o endereço exato do app, com maiúsculas e a barra final. Exemplo: `https://SEU-USUARIO.github.io/My-Life-OS/`.
4. Deixe desmarcada a opção de agente de IA, aceite os termos e clique em **Continuar**.
5. Copie o **ID do cliente** (termina em `.apps.googleusercontent.com`). Não use nem compartilhe a **chave secreta**.
6. Na Biblioteca de APIs, com esse projeto selecionado, confirme que estão ativadas: **Google Drive API**, **Google Calendar API**, **Gmail API** e **Google Tasks API**.
7. Coloque o ID no arquivo `js/config.js`, entre as aspas, ou cole em **Ajustes > Conta Google** em cada aparelho.
8. No app, em cada aparelho: **Ajustes > Conectar com Google**, a mesma conta, marcando todas as permissões.

O que cada permissão faz:
- **Drive:** só uma pasta oculta do próprio app, usada para sincronizar. O app não vê seus outros arquivos.
- **Agenda:** lê sua agenda e cria, altera e exclui os eventos do app.
- **Outras agendas e Google Tarefas:** só leitura, para aparecerem no Planejamento.
- **Gmail:** só remetente e assunto. O app não consegue ler o conteúdo.

## Avisos
- **Com o app fechado:** quem avisa é a Google Agenda. Tenha o app Google Agenda no celular com notificações ligadas. Em **Ajustes > Google Agenda e avisos**, escolha a antecedência, o resumo da manhã, o lembrete da noite e a revisão de domingo.
- **Com o app aberto:** ligue **Ajustes > Avisos neste aparelho**.
- O resumo da manhã é criado para os próximos 14 dias e se renova quando você abre o app.

## Limites do armazenamento local
- Sem conectar o Google, computador e celular não se atualizam sozinhos. Use o backup para levar dados de um para o outro.
- Com o Google, cada aparelho sincroniza com o app aberto e com internet. Se o mesmo registro mudar nos dois ao mesmo tempo, vale a alteração mais recente.
- A cópia no Drive é protegida pela sua conta Google, não pela senha do app. Mantenha a verificação em duas etapas ligada.
- Limpar os dados do navegador ou desinstalar o app apaga os registros daquele aparelho. A cópia no Drive volta ao reconectar.
- Janela anônima não guarda nada. O limite costuma ficar perto de 5 MB.

## Backup
- **Protegido por senha:** só abre com a senha que estava em uso na exportação.
- **Sem proteção:** qualquer pessoa com o arquivo consegue ler. Serve de garantia se você esquecer a senha.

## Atualizar o app
Envie os arquivos novos para o mesmo repositório, por cima dos antigos. Seus dados continuam no aparelho. Se você já preencheu o `js/config.js`, mantenha o seu ID nele.

## Créditos
Fonte Inter (SIL OFL). Ícones Lucide (ISC). Dados de alimentos: TACO, NEPA/Unicamp.

## Estudos: inglês e portal

- **Inglês:** 44 módulos em 6 trilhas, com aulas, quizzes, conversas, provas, leitura, escrita, fala, pronúncia e revisão. O áudio usa a voz do próprio aparelho.
- **Portal:** atalhos para o Portal do Aluno e o Moodle, e importação de notas e faltas copiadas do portal. O app não pede nem guarda a senha da faculdade.
