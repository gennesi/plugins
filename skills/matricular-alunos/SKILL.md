---
name: matricular-alunos
description: Convida pessoas e dá acesso a cursos na Gennesi, uma a uma ou a partir de uma lista. Use quando a pessoa pedir para matricular, convidar, liberar acesso, estender prazo ou retirar acesso de alunos na Gennesi.
---

# Matricular alunos na Gennesi

Precisa de `content:read`, `members:read`, `members:write`, `enrollments:read` e `enrollments:write`. São dados pessoais: use só o necessário e não copie e-mails para arquivos sem a pessoa pedir.

## Confira

1. Confirme a organização com `gennesi_get_organization_context` e o curso com `gennesi_course_list`.
2. Para cada e-mail, veja se a pessoa já existe com `gennesi_member_list` e se já tem acesso com `gennesi_enrollment_list`. `PENDING_INVITE` é quem ainda não aceitou o convite.
3. Pergunte até quando vale o acesso. `accessExpires` é obrigatório, então não escolha a data sozinho.

## Peça confirmação

Mostre quantas pessoas serão convidadas, quantas já existem, o curso e a data final. Avise que `gennesi_member_create_or_invite` no modo padrão manda e-mail de convite, e que a matrícula dessas pessoas só pode ser feita depois que elas aceitarem. Só continue com um "sim" claro.

## Execute

- Convide com `gennesi_member_create_or_invite` no modo `INVITE_EMAIL`. Não crie senhas.
- Dê acesso a quem já é membro com `gennesi_enrollment_grant`, usando `userId` ou `email`, nunca os dois.
- Não matricule quem está com o convite pendente: a ferramenta responde que o recurso não existe. Guarde esses e-mails para o resumo.
- Para mudar o prazo, use `gennesi_enrollment_update`. Para retirar o acesso, use `gennesi_enrollment_revoke` e confirme cada nome antes.
- Use uma `idempotencyKey` por pessoa e operação, e repita a mesma chave se precisar tentar de novo.

Se uma pessoa falhar, siga com as outras. No fim, mostre quem deu certo, quem falhou e o motivo. Liste também quem precisa aceitar o convite e lembre a pessoa de pedir a matrícula deles depois disso.
