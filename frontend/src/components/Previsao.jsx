import { horas } from "../formato";
import Materia from "./Materia";

export default function Previsao({ previsao }) {
  const atrasado = previsao.dentro_do_prazo === false;
  return (
    <Materia
      titulo="Previsão de formatura"
      dica={`Contando que você passe no que está cursando em ${previsao.contando_de}`}
      invertida
      texto={
        `A previsão divide as horas que ainda faltam pela média de horas que você cursa por semestre. ` +
        `No seu ritmo, de ${previsao.ritmo} h por semestre, faltam ${previsao.semestres_restantes ?? "—"} semestres ` +
        `depois deste, e a formatura fica para ${previsao.periodo_previsto ?? "—"}. ` +
        (atrasado && previsao.ritmo_para_o_prazo
          ? `Para terminar dentro do prazo do curso (${previsao.prazo}), seriam precisas ${previsao.ritmo_para_o_prazo} h por semestre.`
          : previsao.prazo ? `Isso fica dentro do prazo do curso (${previsao.prazo}).` : "")
      }
      notas={[
        { titulo: "Falta cumprir", valor: horas(previsao.ch_restante) },
        { titulo: "Seu ritmo", valor: `${previsao.ritmo} h` },
      ]}
    >
      <div className="progresso-centro">
        <span className="previsao-periodo destaque">{previsao.periodo_previsto ?? "—"}</span>
        {previsao.prazo && previsao.dentro_do_prazo != null && (
          <span className={`selo ${atrasado ? "alerta" : "ok"}`}>
            {atrasado ? "▲ depois do prazo" : "✓ dentro do prazo"} ({previsao.prazo})
          </span>
        )}
      </div>
    </Materia>
  );
}
