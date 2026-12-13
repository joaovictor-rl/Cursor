import { horas, numero } from "../formato";
import Materia from "./Materia";

export default function ProgressoCH({ resumo, concluidas, pendentes }) {
  return (
    <Materia
      titulo="Carga horária"
      dica="Cumprida × exigida pelo currículo, segundo o SIGAA"
      texto={
        `O curso exige ${horas(resumo.ch_exigida)}, somando as disciplinas obrigatórias, o estágio, o TCC, ` +
        `a extensão e as atividades complementares. Você já cumpriu ${horas(resumo.ch_integralizada)}, ` +
        `o que equivale a ${numero(resumo.percentual, 1)}% do curso, em ${concluidas} disciplinas concluídas. ` +
        `Ainda faltam ${pendentes} componentes do currículo.`
      }
      notas={[
        { titulo: "Cumprida", valor: horas(resumo.ch_integralizada) },
        { titulo: "Componentes pendentes", valor: pendentes },
      ]}
    >
      <div className="progresso-centro">
        <span className="previsao-periodo">{numero(resumo.percentual, 1)}%</span>
        <p className="progresso-legenda">do curso concluído</p>
        <div className="barra" role="progressbar" aria-valuenow={resumo.percentual} aria-valuemin={0} aria-valuemax={100}>
          <div className="barra-preenchida" style={{ width: `${resumo.percentual}%` }} />
        </div>
      </div>
    </Materia>
  );
}
