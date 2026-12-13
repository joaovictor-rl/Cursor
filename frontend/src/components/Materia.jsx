// Uma seção do painel diagramada como matéria de jornal: o gráfico numa caixa grande e,
// ao lado, uma caixa de texto explicando o que ele mostra, mais notas curtas com os números.
export default function Materia({ titulo, dica, texto, notas = [], invertida = false, children }) {
  return (
    <section className={`bloco materia ${invertida ? "invertida" : ""}`}>
      <div className="materia-centro caixa">
        <h2>{titulo}</h2>
        {dica && <p className="bloco-dica">{dica}</p>}
        <div className="materia-conteudo">{children}</div>
      </div>
      <aside className="materia-lateral">
        <div className="caixa materia-texto">
          <p>
            <span className="capitular" aria-hidden="true">{texto[0]}</span>
            <span className="sr-only">{texto[0]}</span>{texto.slice(1)}
          </p>
        </div>
        {notas.map((nota) => (
          <div className="nota caixa" key={nota.titulo}>
            <h3>{nota.titulo}</h3>
            <p className="nota-valor">{nota.valor}</p>
          </div>
        ))}
      </aside>
    </section>
  );
}
