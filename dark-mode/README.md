# Tema Escuro Local

Extensão do Chrome que escurece os sites que você escolher.

Ela não lê o conteúdo das páginas, os cookies nem o histórico, e não faz chamadas de rede. Ela só aplica o arquivo `dark.css`, que inverte as cores da página e volta as cores de fotos e vídeos.

## Permissões

- `activeTab` e `scripting`: escurecer a aba atual quando você clica no ícone.
- Acesso a um site: só quando você clica em "Escurecer sempre neste site". O Chrome pergunta antes, e a permissão vale só para aquele site. "Parar de escurecer este site" devolve a permissão.

## Instalar

1. Abra `chrome://extensions` no perfil em que vai usar.
2. Ligue o "Modo do desenvolvedor", no canto de cima à direita.
3. Clique em "Carregar sem compactação" e escolha a pasta `dark-mode` deste repositório.
4. Fixe o ícone na barra do Chrome.

## Limites

Sites que já são escuros ficam claros se você ligar neles. Alguns sites com muitas imagens de fundo podem ficar com cores estranhas. Páginas internas do Chrome (`chrome://`) e da Chrome Web Store não podem ser alteradas.
