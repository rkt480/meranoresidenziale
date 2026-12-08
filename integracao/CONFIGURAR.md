# Ativar Google Sheets

1. Na planilha enviada, abra **Extensões → Apps Script**.
2. Cole o conteúdo de `Code.gs` no editor e salve.
3. Em **Configurações do projeto → Propriedades do script**, adicione `LEADS_SECRET` com uma chave aleatória longa (32 caracteres ou mais). Guarde-a para repetir na Vercel; não coloque no HTML ou JavaScript público.
4. Clique **Implantar → Nova implantação → Aplicativo da Web**. Execute como **Você** e permita acesso a **Qualquer pessoa**. Autorize sua conta. O script exige a chave para gravar; a planilha continua privada.
5. Copie a URL terminada em `/exec`.
6. Na Vercel, em **Settings → Environment Variables**, configure `GOOGLE_SCRIPT_URL` com essa URL e `LEADS_SECRET` com a mesma chave. Aplique ao ambiente Production.
7. Publique a pasta `api` e o `script.js` atualizado e faça um novo deploy. O arquivo `Code.gs` deve ser colado no Google; não é uma função Vercel.
8. Faça um cadastro de teste identificável no site e confira a aba **Leads LP**. Ela será criada no primeiro envio válido. Sucesso só é informado depois da confirmação do Google.

A integração não funciona abrindo index.html por file://. Em falhas de rede após a gravação, uma tentativa manual pode gerar duplicata. A integração ainda requer teste real após a autorização e o deploy.
