import { useState } from "react";
import BoasVindas from "./BoasVindas";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [usuario, setUsuario] = useState(null);

  async function entrar(evento) {
    evento.preventDefault();
    setMensagem("");
    setCarregando(true);

    setTimeout(() => {
      if (email === "aluno@escola.com" && senha === "123456") {
        setUsuario({
          nome: "Aluno Estagiario",
          email: email,
          tipoUsuario: "aluno"
        });
      } else {
        setMensagem("Use aluno@escola.com e senha 123456.");
      }

      setCarregando(false);
    }, 600);
  }

  if (usuario) {
    return <BoasVindas usuario={usuario} aoSair={() => setUsuario(null)} />;
  }

  return (
    <main className="pagina">
      <section className="apresentacao">
        <span className="selo">Portal de Estagios</span>
        <h1>Encontre oportunidades e acompanhe sua jornada.</h1>
        <p>
          Area de acesso para alunos, professores e empresas acompanharem
          vagas, candidaturas e orientacoes de estagio.
        </p>

        <div className="metricas">
          <div>
            <strong>128</strong>
            <span>vagas</span>
          </div>
          <div>
            <strong>42</strong>
            <span>empresas</span>
          </div>
          <div>
            <strong>96%</strong>
            <span>ativos</span>
          </div>
        </div>
      </section>

      <form className="login" onSubmit={entrar}>
        <div className="logo">E</div>
        <h2>Acessar Portal</h2>
        <p>Use seu email institucional para entrar.</p>
        <p className="dica">Teste: aluno@escola.com | senha: 123456</p>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="aluno@escola.com"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          required
        />

        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(evento) => setSenha(evento.target.value)}
          required
        />

        <button type="submit" disabled={carregando}>
          {carregando ? "Entrando..." : "Entrar"}
        </button>

        {mensagem && <strong className="mensagem">{mensagem}</strong>}
      </form>
    </main>
  );
}
