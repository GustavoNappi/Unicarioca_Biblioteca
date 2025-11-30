import {useEffect , useState} from 'react'
import Header from '../../components/Header/Header'
import "./index.scss"
import SubmenuLivros from '../../components/SubmenuLivros/SubmenuLivros'
import { LivrosService } from '../../api/LivrosService'
import {Link} from "react-router-dom"
import { useNotification } from '../../hooks/useNotification'
import { handleApiError } from '../../utils/apiErrorHandler'
import NotificationContainer from '../../components/NotificationContainer/NotificationContainer'

const Livros = () => {
  const { notifications, removeNotification, showSuccess, showError } = useNotification();
  const [livros, setLivros] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  async function getLivros(){
    try {
      setLoading(true);
      setError(null);
      const {data} = await LivrosService.getLivros();
      setLivros(data);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
      showError(errorInfo.message);
      setLivros([]);
    } finally {
      setLoading(false);
    }
  }

  async function deleteLivro(livroId, livroTitulo){
    let valida = confirm(`Você realmente deseja remover o livro "${livroTitulo}"?`);
    if(valida){
      try {
        await LivrosService.deleteLivro(livroId);
        showSuccess(`Livro "${livroTitulo}" removido com sucesso!`);
        getLivros();
      } catch (err) {
        const errorInfo = handleApiError(err);
        showError(errorInfo.message);
      }
    }
  }

  useEffect(() => {
    getLivros()    
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])  

  return (
  <>
    <NotificationContainer 
      notifications={notifications} 
      removeNotification={removeNotification} 
    />
    <Header/>    
    <SubmenuLivros/>
    <div className='livros'>
        <div className="livros-header">
          <h1>Nossa Coleção de Livros</h1>
          <p className="livros-count">{livros.length} {livros.length === 1 ? 'livro disponível' : 'livros disponíveis'}</p>
        </div>
        
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Carregando livros...</p>
          </div>
        ) : error && livros.length === 0 ? (
          <div className="error-state">
            <div className="error-icon">⚠️</div>
            <h2>Erro ao carregar livros</h2>
            <p>{error}</p>
            <button onClick={getLivros} className="retry-button">Tentar Novamente</button>
          </div>
        ) : livros.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <h2>Nenhum livro cadastrado ainda</h2>
            <p>Comece adicionando seu primeiro livro à coleção!</p>
            <Link to="/livros/cadastro" className="empty-cta">Cadastrar Primeiro Livro</Link>
          </div>
        ) : (
          <div className="books-container">
            {livros.map((livro) =>(
              <div key={livro.id} className="book-card">
                <div className="book-spine"></div>
                <div className="book-cover">
                  <h3 className="book-title">{livro.titulo}</h3>
                  <p className="book-publisher">{livro.editora}</p>
                  <div className="book-info">
                    <span className="book-pages">📖 {livro.num_paginas} páginas</span>
                    <span className="book-isbn">🔖 ISBN: {livro.isbn}</span>
                  </div>
                  <div className='book-actions'>
                    <Link className='btn-action edit' to={`/livros/edicao/${livro.id}`} title="Editar">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708l-3-3zm.646 6.061L9.793 2.5 3.293 9H3.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.207l6.5-6.5zm-7.468 7.468A.5.5 0 0 1 6 13.5V13h-.5a.5.5 0 0 1-.5-.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.5-.5V10h-.5a.499.499 0 0 1-.175-.032l-.179.178a.5.5 0 0 0-.11.168l-2 5a.5.5 0 0 0 .65.65l5-2a.5.5 0 0 0 .168-.11l.178-.178z"/>
                      </svg> 
                    </Link>
                    <button className='btn-action delete' onClick={()=>{ deleteLivro(livro.id, livro.titulo)}} title="Excluir">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1H2.5zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5zM8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5zm3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
    </div>
  </>)
  
}

export default Livros
