// (3.0) Arma docs/HISTORIA.md con la historia tal como está en el juego (src/campana.js, src/story.js y src/data.js), para que el documento nunca se desvíe de lo que se juega.
import fs from 'node:fs';
const root = new URL('../', import.meta.url).pathname, L = f => fs.readFileSync(root + 'src/' + f + '.js', 'utf8');
const D = new Function("'use strict'; const hex = x => x, EDICION = 'original';\n" + L('data') + '\n' + L('story') + '\n' + L('campana') + '\nreturn { ZONES, MENT, STORY, TEMP, FINAL, TIT, guiaDe };')();
const o = [], p = s => o.push(s), zn = i => i < 11 ? D.ZONES[i].sub : D.ZONES[i].name.split(' · ')[1].toLowerCase(), q = v => v.map(([, w, , c, g]) => (c ? `- ${c}` : '') + (g ? `\n  - **${w === 'tu' ? 'Tú' : D.guiaDe(w).name}:** «${g}»` : '')).join('\n');
p(fs.readFileSync(root + 'docs/historia/apertura.md', 'utf8').trim() + '\n');
p('## 4. La campaña, temporada por temporada\n\nCada temporada son diez niveles, y cada nivel sube un puesto del Tablero. Abre con tres viñetas y cierra con un duelo contra su guía.\n');
D.TEMP.forEach((t, i) => { const g = D.guiaDe(t.guia); p(`### Temporada ${i + 1} · ${t.t} (niveles ${i * 10 + 1} a ${i * 10 + 10})\n\n**Guía:** ${g.name}. **Dónde:** ${[...new Set(t.zs)].map(zn).join(', ')}.\n\n${q(t.comic)}\n- **El reto de ${g.name}:** «${t.reta}»\n- **Cuando le ganas:** «${t.gana}»\n\n*Titulares:* ${D.TIT[i].join(' · ')}.\n`); });
p('## 5. El final\n\n' + q(D.FINAL) + '\n');
p('## 6. Las doce páginas del misterio\n\nSe encuentran rodando, sin orden obligado, y cuentan lo que pasó antes de que llegaras. Hay otras 100 páginas sueltas: farándula, noticias, libros, eventos y vida de la redacción.\n');
D.STORY.filter(s => s[2] === 'h').forEach((s, i) => p(`${i + 1}. **${s[0]}.** ${s[1]}`));
p('\n## 7. Los guías\n'); [...D.MENT, D.guiaDe('loca'), D.guiaDe('sombra')].forEach(m => p(`- **${m.name}**${m.barrio ? ` (${m.barrio})` : ''}${m.frase ? ` · «${m.frase}»` : ''}${m.bio ? ' ' + m.bio : m.id === 'loca' ? ' Se quedó con las páginas arrancadas y se las vendió a quien mejor pagó. Corre sin frenos.' : ' Un repartidor sin cara, con tu casco y tu morral. Es la entrega que no hiciste.'}`));
p('\n' + fs.readFileSync(root + 'docs/historia/preguntas.md', 'utf8').trim() + '\n');
fs.writeFileSync(root + 'docs/HISTORIA.md', o.join('\n')); console.log('docs/HISTORIA.md', o.join('\n').length, 'caracteres');
