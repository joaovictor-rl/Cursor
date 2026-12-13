import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { numero } from "../formato";
import Materia from "./Materia";

const EIXO = { fill: "var(--texto-2)", fontSize: 13 };

export default function GraficoCR({ semestres, crg }) {
  const dados = semestres.filter((s) => s.cr !== null);
  const melhor = dados.reduce((a, b) => (b.cr > a.cr ? b : a), dados[0]);
  const pior = dados.reduce((a, b) => (b.cr < a.cr ? b : a), dados[0]);
  const ultimo = dados[dados.length - 1];

  return (
    <Materia
      titulo="CR ao longo dos semestres"
      dica="Linha: CR de cada semestre · Tracejado: seu CRG (média de todo o curso)"
      texto={
        `O CR de cada semestre é a média dos seus conceitos naquele período, ponderada pela carga horária de cada disciplina. ` +
        `A linha tracejada é o seu CRG, a média de todo o curso. Seu melhor semestre foi ${melhor?.periodo}, com ${numero(melhor?.cr)}, ` +
        `e o mais difícil foi ${pior?.periodo}, com ${numero(pior?.cr)}. ` +
        (ultimo && ultimo.cr >= crg
          ? `No último semestre o CR ficou acima do CRG, o que puxa a média do curso para cima.`
          : `No último semestre o CR ficou abaixo do CRG, o que puxa a média do curso para baixo.`)
      }
      notas={[
        { titulo: "Seu CRG", valor: numero(crg) },
        { titulo: "Último semestre", valor: numero(ultimo?.cr) },
      ]}
    >
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={dados} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
          <CartesianGrid stroke="var(--grade)" vertical={false} />
          <XAxis dataKey="periodo" tick={EIXO} stroke="var(--eixo)" />
          <YAxis domain={[0, 10]} ticks={[0, 2, 4, 6, 8, 10]} tick={EIXO} stroke="var(--eixo)" />
          <Tooltip formatter={(valor) => numero(valor)} cursor={{ stroke: "var(--eixo)" }} />
          <ReferenceLine y={crg} stroke="var(--serie-1)" strokeWidth={2} strokeDasharray="6 4"
                         label={{ value: `CRG ${numero(crg)}`, position: "insideTopRight", ...EIXO }} />
          <Line type="monotone" dataKey="cr" name="CR do semestre" stroke="var(--serie-2)" strokeWidth={2}
                dot={{ r: 4, fill: "var(--papel)", strokeWidth: 2 }} activeDot={{ r: 6, fill: "var(--papel)" }} />
        </LineChart>
      </ResponsiveContainer>
    </Materia>
  );
}
