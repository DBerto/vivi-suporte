# Site da Vivi

Site público da app Vivi para iPhone, em https://heyvivi.web.app/ (Firebase Hosting, site `heyvivi`).

| Página | Ficheiro |
| --- | --- |
| Apresentação | `index.html` |
| Todas as funcionalidades | `funcionalidades/index.html` |
| Suporte (Support URL da App Store) | `suporte/index.html` |
| Política de Privacidade | `privacidade/index.html` |
| Termos de Utilização | `termos/index.html` |
| Página não encontrada | `404.html` |

HTML, CSS (`assets/vivi.css`) e JavaScript (`assets/vivi.js`) sem dependências nem passo de build. O cabeçalho e o rodapé repetem-se em cada página: ao mudar um, muda os seis.

Ver localmente: `firebase serve --only hosting`.

## Email de contacto

O email público é `heyvivi.app@gmail.com`. Está escrito em cada página (os links `mailto:` funcionam sem JavaScript). Para o trocar em todo o lado, incluindo neste comando, muda só `NOVO` e corre na raiz:

```sh
ATUAL='heyvivi.app@gmail.com' NOVO='email-novo'
git grep -lF "$ATUAL" | xargs sed -i '' "s/$ATUAL/$NOVO/g"
```
