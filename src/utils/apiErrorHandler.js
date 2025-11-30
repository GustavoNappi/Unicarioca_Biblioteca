export const handleApiError = (error) => {
  if (!error.response) {
    // Erro de rede ou servidor não disponível
    return {
      message: 'Erro de conexão. Verifique se o servidor está rodando e tente novamente.',
      type: 'network',
    };
  }

  const { status, data } = error.response;

  switch (status) {
    case 400:
      return {
        message: data?.mensagem || data?.message || 'Dados inválidos. Verifique os campos preenchidos.',
        type: 'validation',
      };
    case 404:
      return {
        message: data?.mensagem || data?.message || 'Recurso não encontrado.',
        type: 'notFound',
      };
    case 409:
      return {
        message: data?.mensagem || data?.message || 'Conflito. Este recurso já existe.',
        type: 'conflict',
      };
    case 500:
      return {
        message: data?.mensagem || data?.message || 'Erro interno do servidor. Tente novamente mais tarde.',
        type: 'server',
      };
    default:
      return {
        message: data?.mensagem || data?.message || `Erro ${status}: Algo deu errado.`,
        type: 'unknown',
      };
  }
};

