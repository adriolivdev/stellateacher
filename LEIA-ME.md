# Site Teacher Stella | englishwithstella.com.br

## 1. Preencher (arquivo site/js/config.js)
- whatsapp: 55 + DDD + número
- gtmId: GTM-XXXXXXX
- feedbacks: coloque as imagens em site/assets/feedbacks/ e liste no arquivo
- videos: ID do YouTube (não listado) ou do Vimeo
Publique somente feedbacks e vídeos com autorização de quem aparece.

## 2. Conteúdo desta versão
- 4 feedbacks, 2 prints do Notion (nome, foto e horário da aluna cobertos) e a atividade "Playlist of my life".
- "My routine" está desligada (atividades > ativo) porque a página mostra o primeiro nome, os objetivos e o nível da aluna. Remova esses dados na atividade e mude para true.
- A seção de vídeos aparece sozinha quando a lista videos for preenchida.
- WhatsApp configurado: +55 49 99995-1333. Botão flutuante no celular e no computador.

## 3. GTM e GA4
1. Crie a propriedade GA4 (fluxo Web: https://englishwithstella.com.br) e o contêiner GTM Web.
2. GTM > Administrador > Importar contêiner > gtm-container-teacher-stella.json > Mesclar.
3. Na variável "CONST - GA4 Measurement ID", coloque o G-XXXXXXXXXX.
4. Coloque o GTM-XXXXXXX no config.js. Não instale outro código do GA4 no site (duplica os dados).
5. Teste no Visualizar do GTM e no DebugView do GA4 (aceite os cookies) e publique o contêiner.
6. No GA4, marque whatsapp_click como evento principal. Registre button_location e video_title como dimensões personalizadas.
7. O arquivo de importação foi gerado manualmente e ainda não foi testado dentro de uma conta GTM.

## 4. dataLayer
whatsapp_click: button_location (menu, abertura, como_comecar, investimento, barra_fixa_mobile, botao_flutuante),
button_text, whatsapp_configured. O GA4 só recebe quando whatsapp_configured = true.
Também: instagram_click, activity_click, video_open (abertura do player, não mede tempo assistido), feedback_open, consent_choice.
O clique no WhatsApp não confirma que a mensagem foi enviada.

## 5. Cookies
Consent Mode v2 com padrão negado. Ao aceitar, libera a medição analítica. Publicidade segue negada.
Antes de usar anúncios com remarketing ou conversões, revise o aviso. Recomenda-se uma política de privacidade.

## 6. Publicar
1. Registre o domínio englishwithstella.com.br no Registro.br (de preferência no nome da Stella).
2. Contrate uma hospedagem com HTTPS e envie o CONTEÚDO da pasta site/ para a raiz.
3. Aponte o DNS e teste no celular.
4. Cadastre o site no Google Search Console.
