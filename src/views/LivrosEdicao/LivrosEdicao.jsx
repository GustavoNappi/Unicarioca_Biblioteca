import {useEffect , useState} from 'react'
import Header from '../../components/Header/Header'
import "./index.scss"
import SubmenuLivros from '../../components/SubmenuLivros/SubmenuLivros'
import { useParams, useNavigate } from 'react-router-dom'
import { LivrosService } from '../../api/LivrosService'
import { useNotification } from '../../hooks/useNotification'
import { handleApiError } from '../../utils/apiErrorHandler'
import NotificationContainer from '../../components/NotificationContainer/NotificationContainer'

const LivrosEdicao = () => {  
  let {livroId} = useParams();
  const navigate = useNavigate();
  const { notifications, removeNotification, showSuccess, showError, showWarning } = useNotification();

  const [livro, setLivro] = useState({
    titulo: '',
    num_paginas: '',
    isbn: '',
    editora: ''
  })
  const [loading, setLoading] = useState(false)
  const [loadingData, setLoadingData] = useState(true)
  const [error, setError] = useState(null)

  async function getLivro(){
    try {
      setLoadingData(true);
      setError(null);
      const {data} = await LivrosService.getLivro(livroId);
      setLivro(data);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
      showError(errorInfo.message);
    } finally {
      setLoadingData(false);
    }
  }

  async function editLivro(e) {
    e.preventDefault();
    const body = {
      titulo: livro.titulo,
      num_paginas: Number(livro.num_paginas),
      isbn: livro.isbn,
      editora: livro.editora
    }
    if (livro.titulo && livro.num_paginas && livro.isbn && livro.editora) {
      setLoading(true);
      try {
        await LivrosService.updateLivro(livroId, body);
        showSuccess(`Livro "${livro.titulo}" atualizado com sucesso!`);
        setTimeout(() => {
          navigate('/livros');
        }, 1500);
      } catch (err) {
        const errorInfo = handleApiError(err);
        showError(errorInfo.message);
      } finally {
        setLoading(false);
      }
    } else {
      showWarning("Por favor, preencha todos os campos obrigatórios.");
    }
  }

  useEffect(() => {
    getLivro()    
  }, [livroId])  

  return (
  <>
    <NotificationContainer 
      notifications={notifications} 
      removeNotification={removeNotification} 
    />
    <Header/>    
    <SubmenuLivros/>
    <div className='livrosCadastro'>
        {loadingData ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Carregando dados do livro...</p>
          </div>
        ) : error ? (
          <div className="error-state">
            <div className="error-icon">⚠️</div>
            <h2>Erro ao carregar livro</h2>
            <p>{error}</p>
            <button onClick={getLivro} className="retry-button">Tentar Novamente</button>
            <button onClick={() => navigate('/livros')} className="cancel-button">Voltar para Lista</button>
          </div>
        ) : (
          <div className="cadastro-container">
            <h1>Editar Livro</h1>
            <p className="subtitle">Atualize as informações do livro</p>
            
            <form id="formulario" onSubmit={editLivro}>
            <div className='form-group'>
              <label>ID</label>
              <input type="text" disabled value={livroId}></input>
            </div>
            <div className='form-group'>
              <label>Título do Livro *</label>
              <input 
                type="text" 
                required 
                onChange={(event)=>{ setLivro({...livro, titulo: event.target.value})}} 
                value={livro.titulo || ''}
                placeholder="Digite o título do livro"
              />
            </div>
            <div className='form-group'>
              <label>Número de Páginas *</label>
              <input 
                type="number" 
                required 
                min="1"
                onChange={(event)=>{ setLivro({...livro, num_paginas: event.target.value})}} 
                value={livro.num_paginas || ''}
                placeholder="Ex: 250"
              />
            </div>
            <div className='form-group'>
              <label>ISBN *</label>
              <input 
                type="text" 
                required 
                onChange={(event)=>{ setLivro({...livro, isbn: event.target.value})}} 
                value={livro.isbn || ''}
                placeholder="Ex: 978-85-123-4567-8"
              />
            </div>
            <div className='form-group'>
              <label>Editora *</label>
              <input 
                type="text" 
                required 
                onChange={(event)=>{ setLivro({...livro, editora: event.target.value})}} 
                value={livro.editora || ''}
                placeholder="Digite o nome da editora"
              />
            </div> 
            <div className='form-actions'>
              <button 
                type="submit"
                className="btn-submit"
                disabled={loading}
              >
                {loading ? 'Atualizando...' : 'Atualizar Livro'}
              </button>
              <button 
                type="button" 
                className="btn-cancel"
                onClick={() => navigate('/livros')}
              >
                Cancelar
              </button>
            </div>                   
          </form>
        </div>
        )}        
    </div>
  </>)
  
}

export default LivrosEdicao