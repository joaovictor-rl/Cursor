import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Materia from "./Materia";

const EIXO = { fill: "var(--texto-2)", fontSize: 13 };
const SERIES = [
  { chave: "aprovadas", nome: "Aprovadas", cor: "var(--serie-1)" },
  { chave: "reprovadas", nome: "Reprovadas", cor: "var(--serie-2)" },
  { chave: "trancadas", nome: "Trancadas", cor: "var(--neutra)" },
];

const somar = (lista, chave) => lista.reduce((total, s) => total + s[chave], 0);

export default function GraficoSemestres({ semestres }) {
  const dados = semestres.filter((s) => s.cursando === 0);
  const aprovadas = somar(dados, "aprovadas");
  const reprovadas = somar(dados, "reprovadas");
  const trancadas = somar(dados, "trancadas");
  const avaliadas = aprovadas + reprovadas;
  const comReprovacao = dados.filter((s) => s.reprovadas > 0).length;

  return (
    <Materia
      titulo="Aprovações e reprovações"
      dica="Quantidade de disciplinas por semestre"
      invertida
      texto={
        `Cada barra mostra quantas disciplinas você cursou em um semestre, separadas pelo resultado. ` +
        `Até aqui foram ${aprovadas} aprovaç${aprovadas === 1 ? "ão" : "ões"} ` +
        (reprovadas
          ? `e ${reprovadas} reprovaç${reprovadas === 1 ? "ão" : "ões"}, em ${comReprovacao} semestre${comReprovacao === 1 ? "" : "s"}. `
          : `e nenhuma reprovação. `) +
        (trancadas
          ? (trancadas === 1 ? `O trancamento aparece em cinza e não entra no CR.` : `Os ${trancadas} trancamentos aparecem em cinza e não entram no CR.`)
          : `Trancamentos apareceriam em cinza e não entram no CR.`)
      }
      notas={[
        { titulo: "Taxa de aprovação", valor: avaliadas ? `${Math.round((aprovadas / avaliadas) * 100)}%` : "—" },
        { titulo: "Reprovadas", valor: reprovadas },
      ]}
    >
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={dados} margin={{ top: 8, right: 16, left: -24, bottom: 0 }}>
          <CartesianGrid stroke="var(--grade)" vertical={false} />
          <XAxis dataKey="periodo" tick={EIXO} stroke="var(--eixo)" />
          <YAxis allowDecimals={false} tick={EIXO} stroke="var(--eixo)" />
          <Tooltip cursor={{ fill: "var(--grade)" }} />
          <Legend />
          {SERIES.map((s) => (
            <Bar key={s.chave} dataKey={s.chave} name={s.nome} stackId="total" fill={s.cor}
                 stroke="var(--papel)" strokeWidth={2} maxBarSize={40} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </Materia>
  );
}
