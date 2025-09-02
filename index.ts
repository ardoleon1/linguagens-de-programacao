import Log from "./Log";
import Papeis from "./Papeis";
import Permissoes from "./Permissoes";
import Usuario from "./Usuario";

function gerarSenha(tamanho: number = 8): string {
  const caracter = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*()";
  let senha = "";
  for (let i = 0; i < tamanho; i++) {
    senha += caracter.charAt(Math.floor(Math.random() * caracter.length));
  }
  return senha;
}

function criarUsuario(id: number, nome: string, email: string, papel: Papeis, permissao: Permissoes[]): Usuario {
  return {
    id,
    nome,
    email,
    senha: gerarSenha(),
    dataCriacao: new Date(),
    papel,
    permissao,
  };
}

const logs: Log[] = [];

function registrarLog(usuario: Usuario, acao: string): void {
  const registro: Log = {
    idUsuario: usuario.id,
    acao,
    tempo: new Date(),
  };
  logs.push(registro);
  console.log(`LOG: [${registro.tempo.toISOString()}] Usuário ${usuario.nome} (${usuario.papel}) realizou: ${registro.acao}`);
}

function verificarPermissao(usuario: Usuario, permissoes: Permissoes): boolean {
  const temPermissao = usuario.permissao.includes(permissoes);
  if (temPermissao) {
    registrarLog(usuario, `Autorizado para realizar: ${permissoes}`);
  } else {
    registrarLog(usuario, `Tentativa negada de realizar: ${permissoes}`);
  }
  return temPermissao;
}

const usuario1 = criarUsuario(
  1, 
  "Leonardo Pereira", 
  "leonardo@gmail.com",
  Papeis.administrador,
  [Permissoes.leitura, Permissoes.escrita, Permissoes.exclusao]
);

const usuario2 = criarUsuario(
  2, 
  "Maria do Vale", 
  "maria@gmail.com",
  Papeis.gerente,
  [Permissoes.leitura, Permissoes.escrita]
);

const usuario3 = criarUsuario(
  3, 
  "José Lucas", 
  "José@gmail.com",
  Papeis.usuario,
  [Permissoes.leitura]
);

if (verificarPermissao(usuario1, Permissoes.escrita)) {
  console.log(`${usuario1.nome} pode escrever dados!`);
} else {
  console.log(`${usuario1.nome} NÃO pode escrever dados!`);
}

if (verificarPermissao(usuario2, Permissoes.exclusao)) {
  console.log(`${usuario2.nome} pode excluir dados!`);
} else {
  console.log(`${usuario2.nome} NÃO pode excluir dados!`);
}

if (verificarPermissao(usuario3, Permissoes.exclusao)) {
  console.log(`${usuario3.nome} pode excluir dados!`);
} else {
  console.log(`${usuario3.nome} NÃO pode excluir dados!`);
}

console.log("----- Logs -----");
console.log(logs);