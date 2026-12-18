# Landing page MM Paraná

Abra `index.html` em um servidor local. A página usa apenas HTML, CSS e JavaScript e carrega as fotografias locais da pasta.

## Integração de leads

Antes de `script.js`, configure `window.MM_LEAD_ENDPOINT` com uma URL HTTPS que aceite `POST` JSON. O corpo contém `nome`, `whatsapp` (somente números), `email`, `objetivo`, `prazo`, `visitaDecorado` (interesse em visita, sem agendamento automático) e `origem`. O endpoint deve validar os dados no servidor e responder com status HTTP 2xx em caso de sucesso. Sem essa configuração, o formulário informa que o envio não está disponível e não simula o cadastro.

## Galerias

Plantas reúne os seis arquivos da pasta PLANTAS. Lazer e Áreas Comuns reúne as 13 fotos da pasta de áreas comuns e as duas piscinas existentes. As listas de imagens ficam em script.js. O carrossel principal mantém dez fotos.

## Rastreamento de cadastro

Após a API confirmar o cadastro (HTTP 2xx e `ok: true`), o formulário envia ao `window.dataLayer` o evento `generate_lead`, com `form_id: leadForm` e `lead_source: landing-page-mm-parana`. Não inclui dados pessoais. Erros e validações não disparam esse evento.

No Google Tag Manager, use um acionador de Evento personalizado com o nome `generate_lead` para a tag de conversão. O container `GTM-59RQRKFH` está instalado no `<head>` de `index.html`, com o `dataLayer` inicializado antes do carregamento assíncrono.
