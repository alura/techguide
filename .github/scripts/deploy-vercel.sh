#!/usr/bin/env bash
# Envia a pasta out/ para a Vercel, com limite de tempo e novas tentativas.
# O envio às vezes trava ou falha por instabilidade da Vercel, sem relação com o
# conteúdo. O build não é refeito: só o envio se repete.
#
# Uso: deploy-vercel.sh [opções extras do vercel, ex.: --prod]
# A URL publicada sai em stdout; as mensagens de progresso saem em stderr.
set -uo pipefail

TENTATIVAS="${DEPLOY_TENTATIVAS:-3}"
LIMITE="${DEPLOY_LIMITE_SEGUNDOS:-300}"
ESPERA="${DEPLOY_ESPERA_SEGUNDOS:-20}"

for ((i = 1; i <= TENTATIVAS; i++)); do
  echo "Envio para a Vercel: tentativa $i de $TENTATIVAS" >&2

  # stdout fica retido até o envio dar certo, para uma tentativa que falhou no
  # meio não misturar a saída dela com a URL final.
  saida="$(timeout -k 10 "$LIMITE" npx --yes vercel@latest ./out --yes --token="$VERCEL_TOKEN" "$@")"
  codigo=$?

  if [ "$codigo" -eq 0 ]; then
    echo "$saida"
    exit 0
  fi

  [ -n "$saida" ] && echo "$saida" >&2
  if [ "$codigo" -eq 124 ] || [ "$codigo" -eq 137 ]; then
    echo "::warning::Envio para a Vercel passou de ${LIMITE}s e foi interrompido (tentativa $i de $TENTATIVAS)." >&2
  else
    echo "::warning::Envio para a Vercel falhou com código $codigo (tentativa $i de $TENTATIVAS)." >&2
  fi

  if [ "$i" -lt "$TENTATIVAS" ]; then sleep "$((ESPERA * i))"; fi
done

echo "::error::O envio para a Vercel falhou nas $TENTATIVAS tentativas. Nada foi publicado." >&2
exit 1
