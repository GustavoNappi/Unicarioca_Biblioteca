import React, { useEffect, useState } from 'react';
import Header from "../../components/Header/Header";
import { Link } from 'react-router-dom';
import { LivrosService } from '../../api/LivrosService';
import { useNotification } from '../../hooks/useNotification';
import { handleApiError } from '../../utils/apiErrorHandler';
import NotificationContainer from '../../components/NotificationContainer/NotificationContainer';
import "./index.scss";

const Home = () => {
  const { notifications, removeNotification, showError } = useNotification();
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getLivros(){
    try {
      setLoading(true);
      const {data} = await LivrosService.getLivros();
      setLivros(data);
    } catch (error) {
      const errorInfo = handleApiError(error);
      showError(errorInfo.message);
      setLivros([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getLivros();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className='home'>      
      <NotificationContainer 
        notifications={notifications} 
        removeNotification={removeNotification} 
      />
      <Header/>
      <div className="home-content">
        <div className="welcome-section">
          <h1>Bem-vindo à Unicarioca Bookstore</h1>
          <p className="subtitle">Explore nossa coleção de livros e descubra novas histórias</p>
          <Link to="/livros" className="cta-button">Ver Todos os Livros</Link>
        </div>
        
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Carregando livros...</p>
          </div>
        ) : livros.length > 0 ? (
          <div className="featured-books">
            <h2>Livros em Destaque</h2>
            <div className="books-grid">
              {livros.slice(0, 6).map((livro) => (
                <div key={livro.id} className="book-card">
                  <div className="book-spine"></div>
                  <div className="book-cover">
                    <h3>{livro.titulo}</h3>
                    <p className="book-publisher">{livro.editora}</p>
                    <div className="book-details">
                      <span className="book-pages">{livro.num_paginas} páginas</span>
                      <span className="book-isbn">ISBN: {livro.isbn}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {livros.length > 6 && (
              <Link to="/livros" className="view-all-link">Ver todos os {livros.length} livros →</Link>
            )}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <h2>Nenhum livro cadastrado ainda</h2>
            <p>Comece adicionando seu primeiro livro à coleção!</p>
            <Link to="/livros/cadastro" className="empty-cta">Cadastrar Primeiro Livro</Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home