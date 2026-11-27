import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAvisoTermos, numeroProprio, textoAssinou } from '../src/termos.js';

const mk = (lista, { conectado = true, falhaCliente = false } = {}) => {
  const enviados = [], marcados = [];
  const db = {
    termosParaAvisar: async () => lista.filter((t) => !marcados.some(([id]) => id === t.id)),
    getCliente: async (id) => ({ id, nome: 'Léia Moreira', whatsapp: '11988887777' }),
    marcarTermo: async (id, campo) => { marcados.push([id, campo]); },
  };
  const wa = { getUser: () => (conectado ? { id: '5511912345678:7@s.whatsapp.net' } : null) };
  const sendOne = async (n, t) => { enviados.push([n, t]); return { ok: !(falhaCliente && n === '11988887777') }; };
  return { av: createAvisoTermos({ db, wa, sendOne, appUrl: 'https://app.exemplo/' }), enviados, marcados };
};

test('número próprio vem do usuário conectado', () => {
  assert.equal(numeroProprio({ id: '5511912345678:7@s.whatsapp.net' }), '5511912345678');
  assert.equal(numeroProprio(null), null);
});

test('cliente assinou → avisa o próprio número do salão uma vez, com as respostas SIM', async () => {
  const t = { id: 't1', status: 'aguardando_profissional', cliente_id: 'c1', token: 'tok', parte2: { resp: { a8: 'S', a1: 'N' }, ex: { a8: 'dipirona' }, menor: true, rnome: 'Léia', rpar: 'Mãe' } };
  const { av, enviados, marcados } = mk([t]);
  await av.tick(); await av.tick();
  assert.equal(enviados.length, 1);
  assert.equal(enviados[0][0], '5511912345678');
  assert.match(enviados[0][1], /Léia Moreira/);
  assert.match(enviados[0][1], /alergia: dipirona/);
  assert.match(enviados[0][1], /Menor de idade — responsável: Léia \(Mãe\)/);
  assert.match(enviados[0][1], /https:\/\/app\.exemplo\//);
  assert.deepEqual(marcados, [['t1', 'avisado_em']]);
});

test('concluído → manda o link do PDF para a cliente e confirma para o salão', async () => {
  const { av, enviados, marcados } = mk([{ id: 't2', status: 'concluido', cliente_id: 'c1', token: 'abc123', parte2: {} }]);
  await av.tick();
  assert.equal(enviados.length, 2);
  assert.equal(enviados[0][0], '11988887777');
  assert.match(enviados[0][1], /termo\.html\?t=abc123/);
  assert.equal(enviados[1][0], '5511912345678');
  assert.match(enviados[1][1], /cópia foi enviada/);
  assert.deepEqual(marcados, [['t2', 'pdf_enviado_em']]);
});

test('se não conseguir mandar para a cliente, o salão recebe o link para enviar', async () => {
  const { av, enviados } = mk([{ id: 't3', status: 'concluido', cliente_id: 'c1', token: 'x', parte2: {} }], { falhaCliente: true });
  await av.tick();
  assert.match(enviados[1][1], /Não consegui mandar para a cliente/);
});

test('WhatsApp desconectado → não marca nada (tenta depois)', async () => {
  const { av, enviados, marcados } = mk([{ id: 't4', status: 'aguardando_profissional', cliente_id: 'c1', parte2: {} }], { conectado: false });
  const r = await av.tick();
  assert.equal(r.motivo, 'desconectado'); assert.equal(enviados.length, 0); assert.equal(marcados.length, 0);
});

test('texto sem respostas SIM', () => {
  assert.match(textoAssinou({ parte2: { resp: { a0: 'N' } } }, 'Ana', 'https://x/'), /NÃO em todas/);
});
