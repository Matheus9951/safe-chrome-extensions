# Auto Refresh Local

Extensão do Chrome que recarrega uma aba em um intervalo fixo.

Ela usa só a permissão `alarms`. Ela não lê o conteúdo das páginas, a URL, os cookies nem o histórico, e não faz nenhuma chamada de rede.

## Instalar

1. Abra `chrome://extensions` no perfil em que vai usar.
2. Ligue o "Modo do desenvolvedor", no canto de cima à direita.
3. Clique em "Carregar sem compactação" e escolha a pasta `auto-refresh` deste repositório.
4. Fixe o ícone na barra do Chrome (ícone de quebra-cabeça, depois o alfinete).

## Usar

Abra a aba, clique no ícone, escolha o intervalo e clique em "Ligar nesta aba". O ícone mostra "ON" nas abas ligadas. O ícone mostra a contagem regressiva até o próximo refresh (`45s`, `4:59` ou `12m`), e a janela da extensão mostra um relógio maior. O intervalo mínimo é de 30 segundos, que é o limite do Chrome para alarmes.

O timer acaba quando a aba é fechada. Ao fechar o Chrome, os timers podem continuar com o mesmo número de aba, que o Chrome troca ao reabrir. Nesse caso, ligue de novo.
