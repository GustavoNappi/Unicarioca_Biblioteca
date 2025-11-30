import axios from "axios";

const BASE_URL = "http://localhost:3000"

// Configurar timeout para requisições
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 segundos
});

// Interceptor para tratamento de erros globais
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Se não houver resposta do servidor (erro de rede)
    if (!error.response) {
      error.response = {
        status: 0,
        data: {
          mensagem: 'Erro de conexão. Verifique se o servidor está rodando e tente novamente.',
        },
      };
    }
    return Promise.reject(error);
  }
);

export class LivrosService{
    static getLivros(){
        return apiClient.get('/livros');
    }

    static getLivro(id){
        return apiClient.get(`/livros/${id}`);
    }

    static createLivro(body){
        return apiClient.post('/livros', body);
    }

    static updateLivro(id, body){
        return apiClient.put(`/livros/${id}`, body);
    }

    static deleteLivro(id){
        return apiClient.delete(`/livros/${id}`);
    }
    
}