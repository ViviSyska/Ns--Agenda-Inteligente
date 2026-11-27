// Avisos da ficha + termo do laser pelo WhatsApp do salão:
//  • a cliente assinou → manda para o PRÓPRIO número do salão: "falta a sua assinatura" (+ respostas "Sim");
//  • a profissional assinou (concluído) → manda o link do PDF assinado para a cliente e para o salão.
// Roda a cada minuto; cada termo é avisado uma vez só (marca avisado_em / pdf_enviado_em).

const PERGUNTAS = {
  a0: 'doença diagnosticada', a1: 'diabetes', a2: 'pressão/coração', a3: 'autoimune/imunidade', a4: 'coagulação/anticoagulante',
  a5: 'anemia', a6: 'epilepsia', a7: 'doença de pele', a8: 'alergia', a9: 'queloide', a10: 'herpes/feridas na região',
  a11: 'gravidez/amamentação', a12: 'tratamento médico atual', a13: 'procedimento recente', a14: 'reação em procedimento anterior',
  a15: 'tatuagem/manchas na região', b0: 'medicamento contínuo', b1: 'ácidos/retinoides/corticoides', b2: 'suplementos',
  c0: 'fuma', c1: 'bebida alcoólica', c2: 'sol/bronzeado recente', c3: 'sensibilidade alterada',
};

export function numeroProprio(user) {
  const id = String(user?.id || '');
  return id.split(':')[0].split('@')[0].replace(/\D/g, '') || null;
}

export function textoAssinou(t, nomeCliente, appUrl) {
  const p2 = t.parte2 || {};
  const sim = Object.entries(p2.resp || {}).filter(([, v]) => v === 'S').map(([k]) => {
    const ex = (p2.ex || {})[k];
    return `• ${PERGUNTAS[k] || k}${ex ? `: ${ex}` : ''}`;
  });
  const menor = p2.menor ? `\n👧 Menor de idade — responsável: ${p2.rnome || '—'} (${p2.rpar || '—'})` : '';
  return `✍️ *${nomeCliente || p2.nome || 'Cliente'}* preencheu a ficha e assinou o termo do laser.${menor}\n`
    + (sim.length ? `\n⚠️ Respondeu SIM em:\n${sim.join('\n')}\n` : '\n✓ Respondeu NÃO em todas as perguntas de saúde.\n')
    + `\nFalta a sua assinatura: ${appUrl}`;
}

export function textoPdf(nomeCliente, link) {
  return `✅ Ficha e termo do laser assinados por você e pela profissional, ${String(nomeCliente || '').split(' ')[0] || ''}. 💛\nSua cópia em PDF: ${link}`;
}

export function createAvisoTermos({ db, wa, sendOne, log, appUrl, salaoId = null }) {
  const base = String(appUrl || '').replace(/\/+$/, '');
  let rodando = false;
  async function tick() {
    if (rodando || !db.termosParaAvisar) return { ok: false, motivo: 'sem_suporte' };
    const meu = numeroProprio(wa.getUser?.());
    if (!meu) return { ok: false, motivo: 'desconectado' };
    rodando = true;
    const feitos = [];
    try {
      const lista = await db.termosParaAvisar(salaoId);
      for (const t of lista) {
        const cli = await db.getCliente(t.cliente_id).catch(() => null);
        const nome = cli?.nome || t.parte2?.nome || '';
        try {
          if (t.status === 'aguardando_profissional') {
            const r = await sendOne(meu, textoAssinou(t, nome, base + '/'), { semHistorico: true });
            if (r?.ok) { await db.marcarTermo(t.id, 'avisado_em'); feitos.push([t.id, 'aviso']); }
          } else if (t.status === 'concluido') {
            const link = `${base}/termo.html?t=${t.token}`;
            let ok = false;
            if (cli?.whatsapp) ok = !!(await sendOne(cli.whatsapp, textoPdf(nome, link)))?.ok;
            await sendOne(meu, `📄 Termo do laser de *${nome || 'cliente'}* concluído (as duas assinaram).${ok ? ' A cópia foi enviada para ela.' : ' ⚠️ Não consegui mandar para a cliente — envie você:'}\nPDF: ${link}`, { semHistorico: true });
            await db.marcarTermo(t.id, 'pdf_enviado_em'); feitos.push([t.id, 'pdf', ok]);
          }
        } catch (e) { log?.warn({ err: String(e?.message || e), termo: t.id }, 'aviso do termo falhou'); }
      }
    } finally { rodando = false; }
    return { ok: true, feitos };
  }
  return { tick };
}
