# Cartão de Visitas Digital (QR Code)

Landing page responsiva (mobile-first) pensada para clientes que acessam via QR Code: exibe um vídeo de apresentação e, ao final da reprodução completa, libera os botões de contato para **WhatsApp** e **Instagram**.

## Como personalizar

1. **Adicione o vídeo**: coloque o arquivo `video.mp4` nesta mesma pasta (`site_mozitos/`).
   - Enquanto `video.mp4` não estiver presente, a página exibe um aviso e um botão **"Simular fim do vídeo (testar)"** para você visualizar a animação de liberação dos contatos.
2. **Edite os dados em `script.js`**: no topo do arquivo, altere o objeto `PROFILE_CONFIG` com:
   - `name`: nome dela
   - `role`: profissão / especialidade
   - `initials`: iniciais exibidas no círculo do topo
   - `instagramUsername`: usuário do Instagram (sem `@`)
   - `whatsappNumber`: número com código do país + DDD (ex: `5511999999999`)
   - `whatsappMessage`: mensagem padrão que já vai preenchida no WhatsApp

## Como testar localmente

Você pode abrir `index.html` diretamente no navegador ou rodar um servidor local simples:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000` no navegador (use o modo responsivo do DevTools para testar em formato de celular).

## Como publicar e gerar o QR Code

1. Publique esta pasta gratuitamente no **Netlify Drop**, **Vercel** ou **GitHub Pages**.
2. Copie o link final do site publicado e gere o QR Code apontando para esse link.
