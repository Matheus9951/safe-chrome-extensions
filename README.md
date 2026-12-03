# Extensões locais e seguras para o Chrome

Duas extensões pequenas para o Chrome, feitas para trocar extensões da loja que pediam acesso a todos os sites. O código é curto, para você ler tudo antes de instalar. Nenhuma delas faz chamadas de rede, lê cookies ou lê o histórico.

| Extensão | O que faz | Permissões |
|---|---|---|
| [Auto Refresh Local](auto-refresh/) | Recarrega a aba em um intervalo fixo, com contagem regressiva no ícone | `alarms` |
| [Tema Escuro Local](dark-mode/) | Escurece só os sites que você escolher | `activeTab`, `scripting` e acesso opcional a cada site liberado |

## Instalar

1. Baixe este repositório (Code, Download ZIP) e extraia.
2. Abra `chrome://extensions`.
3. Ligue o "Modo do desenvolvedor", no canto de cima à direita.
4. Clique em "Carregar sem compactação" e escolha a pasta da extensão (`auto-refresh` ou `dark-mode`).

Cada pasta tem um README com os detalhes.

## Licença

MIT. Veja [LICENSE](LICENSE).
