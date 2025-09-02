import Papeis from "./Papeis";
import Permissoes from "./Permissoes";

interface Usuario {
    id:          number,
    nome:        string,
    email:       string,
    senha:       string,
    dataCriacao: Date,
    papel:       Papeis,
    permissao:   Permissoes[]
}

export default Usuario;