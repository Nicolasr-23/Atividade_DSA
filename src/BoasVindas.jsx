export default function BoasVindas({ usuario, aoSair }) {
  return (
    <main className="pagina painel">
      <section className="boas-vindas">
        <div>
          <span className="selo">Login realizado</span>
          <h1>Bem-vindo, {usuario.nome}!</h1>
          <p>
            Este e o painel inicial do Portal de Estagios. Aqui o aluno podera
            ver vagas, acompanhar candidaturas e consultar orientacoes.
          </p>
        </div>

        <button className="botao-sair" onClick={aoSair}>
          Sair
        </button>
      </section>

      <section className="cards">
        <article>
          <span>01</span>
          <h3>Vagas abertas</h3>
          <p>Consulte oportunidades disponiveis para seu curso.</p>
        </article>

        <article>
          <span>02</span>
          <h3>Minhas candidaturas</h3>
          <p>Acompanhe o andamento das vagas que voce escolheu.</p>
        </article>

        <article>
          <span>03</span>
          <h3>Documentos</h3>
          <p>Organize termos, relatorios e comprovantes de estagio.</p>
        </article>
      </section>
    </main>
  );
}
