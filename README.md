# Extensões locais e seguras para o Chrome

Duas extensões pequenas para o Chrome, o Edge e o Brave. Elas não fazem chamadas de rede, não leem cookies e não leem o histórico. O código é curto, para você poder ler tudo antes de instalar.

| | Extensão | O que faz | Permissões |
|---|---|---|---|
| <img src="auto-refresh/icons/icon48.png" width="32"> | [Auto Refresh Local](auto-refresh/) | Recarrega a aba em um intervalo fixo e mostra a contagem regressiva no ícone | `alarms` |
| <img src="dark-mode/icons/icon48.png" width="32"> | [Tema Escuro Local](dark-mode/) | Escurece só os sites que você escolher | `activeTab`, `scripting` e acesso a cada site que você liberar |

## Sumário

- [1. Baixar](#1-baixar)
- [2. Instalar no Chrome](#2-instalar-no-chrome)
- [3. Usar o Auto Refresh Local](#3-usar-o-auto-refresh-local)
- [4. Usar o Tema Escuro Local](#4-usar-o-tema-escuro-local)
- [5. Instalar no Edge ou no Brave](#5-instalar-no-edge-ou-no-brave)
- [6. Atualizar](#6-atualizar)
- [7. Desinstalar](#7-desinstalar)
- [8. Problemas comuns](#8-problemas-comuns)
- [9. Perguntas frequentes](#9-perguntas-frequentes)

## 1. Baixar

1. No topo desta página, clique no botão verde **Code**.
2. Clique em **Download ZIP**.
3. Abra a pasta de downloads, clique com o botão direito no arquivo `safe-chrome-extensions-main.zip` e escolha **Extrair tudo**.
4. Mova a pasta extraída para um lugar fixo, por exemplo `Documentos\extensoes`.

Não apague nem mova essa pasta depois de instalar. O navegador lê a extensão direto dela. Se a pasta sumir, a extensão para de funcionar.

Se você usa Git, também pode clonar:

```bash
git clone https://github.com/Matheus9951/safe-chrome-extensions.git
```

## 2. Instalar no Chrome

Faça estes passos uma vez para cada extensão que quiser usar.

1. Abra uma aba nova e digite `chrome://extensions` na barra de endereço.
2. No canto de cima à direita, ligue o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação**, que aparece no canto de cima à esquerda.
4. Entre na pasta extraída e escolha a pasta da extensão:
   - `auto-refresh` para o Auto Refresh Local;
   - `dark-mode` para o Tema Escuro Local.
5. Clique em **Selecionar pasta**. A extensão aparece na lista.
6. Clique no ícone de quebra-cabeça, na barra do Chrome, e clique no alfinete ao lado da extensão. Assim o ícone fica sempre visível.

Escolha a pasta da extensão, que é a que tem o arquivo `manifest.json`. Se escolher a pasta de cima, o Chrome mostra o erro "Manifest file is missing or unreadable".

Se você usa vários perfis no Chrome, instale em cada perfil.

## 3. Usar o Auto Refresh Local

1. Abra a página que quer recarregar.
2. Clique no ícone verde da extensão.
3. Escolha o intervalo (de 30 segundos a 30 minutos, ou **Outro** para digitar os minutos).
4. Clique em **Ligar nesta aba**.

O ícone passa a mostrar quanto falta para o próximo refresh, por exemplo `45s`, `4:59` ou `12m`. Ao abrir a extensão, você vê um relógio maior com os segundos.

Para parar, clique no ícone e depois em **Desligar nesta aba**. Fechar a aba também para o refresh.

Cada aba tem o próprio timer. Você pode ligar abas diferentes com intervalos diferentes.

O intervalo mínimo é de 30 segundos, porque o Chrome não deixa extensões usarem alarmes mais curtos.

## 4. Usar o Tema Escuro Local

Abra o site, clique no ícone de lua e escolha um botão:

| Botão | O que faz |
|---|---|
| **Escurecer só esta aba agora** | Escurece a página até você recarregar ou trocar de página |
| **Escurecer sempre neste site** | Escurece o site toda vez que você abrir. O Chrome pergunta se você permite o acesso a esse site. Clique em **Permitir** |
| **Parar de escurecer este site** | Volta o site ao normal e devolve a permissão |
| **Clarear esta aba** | Tira o escuro só agora, sem mudar o que está salvo |

A extensão só tem acesso aos sites em que você clicou em **Escurecer sempre neste site**. Para ver a lista, abra `chrome://extensions`, clique em **Detalhes** no Tema Escuro Local e veja **Acesso ao site**.

Não use em sites que já são escuros, porque eles ficam claros.

## 5. Instalar no Edge ou no Brave

Os passos são os mesmos do Chrome. Só muda o endereço da página de extensões:

| Navegador | Endereço | Onde fica o modo do desenvolvedor |
|---|---|---|
| Microsoft Edge | `edge://extensions` | Menu à esquerda, **Modo de desenvolvedor** |
| Brave | `brave://extensions` | Canto de cima à direita |

O Firefox não é suportado.

## 6. Atualizar

As extensões não se atualizam sozinhas, porque não vêm da Chrome Web Store.

1. Baixe o ZIP de novo e extraia.
2. Troque os arquivos da pasta antiga pelos novos, no mesmo lugar.
3. Abra `chrome://extensions` e clique no botão de recarregar (seta em círculo) no card da extensão.

Se usa Git, rode `git pull` na pasta e depois recarregue a extensão.

Depois de atualizar o Auto Refresh Local, ligue o refresh nas abas de novo.

## 7. Desinstalar

1. Abra `chrome://extensions`.
2. No card da extensão, clique em **Remover**.
3. Se quiser, apague a pasta que você baixou.

## 8. Problemas comuns

| Problema | O que fazer |
|---|---|
| "Manifest file is missing or unreadable" | Você escolheu a pasta errada. Escolha `auto-refresh` ou `dark-mode`, que têm o arquivo `manifest.json` |
| O botão **Carregar sem compactação** não aparece | Ligue o **Modo do desenvolvedor** |
| O modo do desenvolvedor está bloqueado | O navegador é gerenciado pela sua empresa ou escola. Fale com a TI |
| Aviso "Desativar extensões do modo de desenvolvedor" ao abrir o Chrome | É normal para extensões fora da loja. Clique para fechar o aviso e mantenha a extensão ligada |
| A extensão sumiu ou mostra erro depois de um tempo | A pasta foi movida ou apagada. Coloque a pasta de volta ou instale de novo |
| O contador do Auto Refresh parou depois de fechar o Chrome | O Chrome troca o número das abas ao reabrir. Ligue o refresh de novo |
| O Tema Escuro não funciona em uma página | Páginas internas (`chrome://`) e a Chrome Web Store não podem ser alteradas por nenhuma extensão |
| Fotos ou fundos com cores estranhas no Tema Escuro | Alguns sites usam imagens de um jeito que o filtro não detecta. Use **Parar de escurecer este site** |

## 9. Perguntas frequentes

**É seguro?** As extensões não fazem nenhuma chamada de rede e não pedem acesso a cookies, histórico ou downloads. O código tem poucas dezenas de linhas por arquivo. Leia antes de instalar: `background.js` e `popup.js` no Auto Refresh, e `popup.js` e `dark.css` no Tema Escuro.

**Por que não está na Chrome Web Store?** Para você instalar exatamente o código que está aqui. Uma extensão da loja pode ser vendida e mudar de dono, e o novo código chega sozinho no seu navegador.

**Funciona no celular?** Não. O Chrome para Android e iPhone não aceita extensões.

## Licença

MIT. Veja [LICENSE](LICENSE).
