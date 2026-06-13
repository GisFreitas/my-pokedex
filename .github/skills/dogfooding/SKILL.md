# Skill: Dogfooding da Pokédex

Descrição
- Nome: Dogfooding da Pokédex
- Propósito: Fornecer um passo a passo reproducível para testar criticamente a aplicação `my-pokedex` como um dogfooder, gerando feedback acionável sobre usabilidade, diversão, acessibilidade e estabilidade.
- Escopo: workflow de repositório (workspace-scoped). Destinado a mantenedores e testadores internos.

Quando usar
- Antes de lançar novas features ou PRs principais.
- Para sessões rápidas de QA exploratória focadas em experiência do usuário.

Entradas esperadas
- Ambiente local com a aplicação executável (`npm install` / `npm run dev`).
- URL local (ex.: `http://localhost:3001`).
- Objetivo da sessão (opcional): regressão, validação de feature X, ou exploração livre.

Saídas produzidas
- Um relatório curto com: pontos positivos, problemas bloqueadores, sugestões priorizadas (rápido/médio/longo prazo).
- Lista de bugs/ações curtas para abrir como issues.

Fluxo passo-a-passo
1. Preparação (5 min)
   - Instalar dependências: `npm install`.
   - Iniciar dev server: `npm run dev` e confirmar URL local.
   - Abrir ferramenta de captura (notas/issue template) onde será registrado o feedback.

2. Primeira passagem — exploração livre (10–15 min)
   - Navegar pela home, procurar por entradas aleatórias, clicar em cards, usar busca e carregar mais.
   - Anotar sensações imediatas: o que parece divertido, o que confunde.

3. Segunda passagem — cenários guiados (15–20 min)
   - Cenário A — Buscar por nome/ID: teste inputs válidos, parcialmente corretos e inválidos.
   - Cenário B — Selecionar vários cards (se aplicável) e observar comportamento (seleção persistente?).
   - Cenário C — Carregar mais até a paginação: avaliar desempenho e placeholders.
   - Cenário D — Acessibilidade: navegar por teclado (Tab/Enter), checar leitores de tela básicos se possível.
   - Cenário E — Offline/erro: simular falha de rede (DevTools) e observar mensagens/recuperação.

4. Avaliação específica (10 min)
   - Diversão: o que torna a experiência prazerosa? Há surpresas/descobertas?
   - Usabilidade: fluxo de tarefas comuns (buscar, visualizar detalhe, marcar favoritos) — está óbvio?
   - Acessibilidade: foco, roles, labels, contrastes, texto alternativo em imagens.
   - Performance: tempo de carregamento do grid inicial e ao carregar mais.

5. Síntese e saída (10 min)
   - Escrever um relatório curto (máx 300–400 palavras) com: resumo, 3+ pontos fortes, 3 problemas prioritários e 3 recomendações rápidas.
   - Abrir issues para bugs críticos com passos para reproduzir.

Pontos de decisão / lógica de ramificação
- Se o servidor não sobe: registrar erro e tentar `npm run build` para reproduzir em modo production; se falhar, capturar logs e abortar sessão.
- Se a API falhar intermitentemente: priorizar investigação de rede/cache e anotar padrões (por ex. N+1 requests lentos).
- Se acessibilidade falhar em pontos críticos (impossibilidade de navegar por teclado): marcar como alta prioridade.

Critérios de qualidade / aceitação
- Relatório com evidências reproduzíveis (passos, URL, screenshots quando úteis).
- Pelo menos 3 recomendações acionáveis, com uma marcada como "alta prioridade" se houver bloqueadores de uso.
- Issues criadas para bugs claros com labels sugeridos (bug, accessibility, perf).

Exemplos de prompts para usar com esta skill
- "Rodar dogfooding rápido: validar busca, seleção e carga de página inicial (15 min)."
- "Sessão de dogfooding focada em acessibilidade: testar navegação por teclado e labels (20 min)."

Iteração e manutenção
- Após cada sessão, atualizar o SKILL.md com observações sobre o que funcionou ou foi repetidamente confuso.
- Adicionar checklists específicos de feature quando novas funcionalidades (favoritos, team builder) forem implementadas.

Observações de implementação técnica (boas práticas para testadores)
- Capture logs do console do navegador e do terminal do dev server ao reproduzir bugs.
- Para checar performances, use DevTools -> Network e registre tempos de carregamento críticos.

Próximos passos sugeridos
- Criar templates de issue em `.github/ISSUE_TEMPLATE/` para bugs e feedback de UX.
- Implementar um checklist de acessibilidade automático (axe-core/Playwright) integrado ao CI para testes contínuos.

---
Gerado para: dogfooding deste aplicativo `my-pokedex`.
