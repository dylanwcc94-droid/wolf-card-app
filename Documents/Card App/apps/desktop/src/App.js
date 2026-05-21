import React, { useState, useEffect, useCallback } from 'react';
import QRCode from 'qrcode.react';
import axios from 'axios';

import './App.css';

import CardForm from './components/CardForm';
import CardList from './components/CardList';
import CardPreview from './components/CardPreview';

function App() {
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editingCard, setEditingCard] = useState(null);

  const [scanCount, setScanCount] = useState(0);

  // ======================
  // SERVER URL
  // ======================

  const SERVER_URL =
    process.env.REACT_APP_CARD_URL ||
    'https://card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app';

  // ======================
  // LOAD CARDS
  // ======================

  const loadCards = useCallback(async () => {
    try {
      let result;

      if (window.electronAPI && window.electronAPI.loadCards) {
        result = await window.electronAPI.loadCards();
      } else {
        const response = await axios.get(`${SERVER_URL}/api/cards`);
        result = response.data;
      }

      console.log('[CARDS] Loaded:', result);

      setCards(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error('[CARDS] Load error:', error);
    }
  }, [SERVER_URL]);

  // ======================
  // LOAD SCAN COUNT
  // ======================

  const loadScanCount = useCallback(async (card) => {
    try {
      if (!card) {
        setScanCount(0);
        return;
      }

      const cardUrl = card.card_url || card.cardUrl;

      if (!cardUrl) {
        setScanCount(0);
        return;
      }

      const response = await axios.get(
        `${SERVER_URL}/api/card/${cardUrl}/scans`,
        {
          timeout: 5000,
        }
      );

      setScanCount(response.data?.scans || 0);

      console.log(
        `[SCANS] ${cardUrl}:`,
        response.data?.scans || 0
      );
    } catch (error) {
      console.log('[SCANS] Could not load scan count:', error.message);

      setScanCount(0);
    }
  }, [SERVER_URL]);

  // ======================
  // INITIAL LOAD
  // ======================

  useEffect(() => {
    loadCards();
  }, [loadCards]);

  // ======================
  // LOAD SCANS WHEN CARD CHANGES
  // ======================

  useEffect(() => {
    if (selectedCard) {
      loadScanCount(selectedCard);
    }
  }, [selectedCard, loadScanCount]);

  // ======================
  // SAVE CARD
  // ======================

  const handleSaveCard = async (card) => {
    try {
      let result;

if (window.electronAPI) {
  result = await window.electronAPI.saveCard(card);
} else {
  const response = await axios.post(
    `${SERVER_URL}/api/save-card`,
    card
  );

  result = response.data;
}

      console.log('[SAVE] Success:', result);

      await loadCards();

      const updatedCards = await window.electronAPI.getCards();

      const savedCard = updatedCards.find(
        (c) => c.id === result.id
      );

      if (savedCard) {
        setSelectedCard(savedCard);
      }

      setShowForm(false);
      setEditingCard(null);
    } catch (error) {
      console.error('[SAVE] Error:', error);

      alert(`Error saving card: ${error.message}`);
    }
  };

  // ======================
  // DELETE CARD
  // ======================

  const handleDeleteCard = async (cardId) => {
    try {
      if (window.electronAPI) {
        await window.electronAPI.deleteCard(cardId);
      } else {
        await axios.post(`${SERVER_URL}/api/delete-card`, { id: cardId });
      }

      await loadCards();

      if (selectedCard?.id === cardId) {
        setSelectedCard(null);
      }
    } catch (error) {
      console.error('[DELETE] Error:', error);

      alert(`Error deleting card: ${error.message}`);
    }
  };

  // ======================
  // EDIT CARD
  // ======================

  const handleEditCard = (card) => {
    setEditingCard(card);
    setShowForm(true);
  };

  // ======================
  // QR URL
  // ======================

  const qrUrl = selectedCard?.card_url
    ? `${SERVER_URL}/card/${selectedCard.card_url}`
    : '';

  // ======================
  // RENDER
  // ======================

  return (
    <div className="app">
      <header className="app-header">
        <h1>Digital Business Cards</h1>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingCard(null);
            setShowForm((prev) => !prev);
          }}
        >
          {showForm ? 'Cancel' : '+ New Card'}
        </button>
      </header>

      <main className="app-main">
        {showForm && (
          <div className="form-section">
            <CardForm
              onSave={handleSaveCard}
              initialCard={editingCard}
              onCancel={() => {
                setShowForm(false);
                setEditingCard(null);
              }}
            />
          </div>
        )}

        <div className="content-layout">
          {/* ======================
              CARD LIST
          ====================== */}

          <div className="cards-section">
            <h2>Your Cards</h2>

            <CardList
              cards={cards}
              selectedCard={selectedCard}
              onSelect={setSelectedCard}
              onEdit={handleEditCard}
              onDelete={handleDeleteCard}
            />
          </div>

          {/* ======================
              CARD PREVIEW
          ====================== */}

          {selectedCard && (
            <div className="preview-section">
              <CardPreview
                card={selectedCard}
                scanCount={scanCount}
              />

              <div className="qr-code-section">
                <h3>QR Code for Mobile / NFC</h3>

                <p
                  style={{
                    fontSize: '12px',
                    color: '#666',
                    marginBottom: '10px',
                  }}
                >
                  Scan this QR code with your phone
                </p>

                <QRCode
                  value={qrUrl}
                  size={256}
                  level="H"
                  includeMargin={true}
                />

                <p className="qr-url">{qrUrl}</p>

                <div className="scan-stats">
                  <p>
                    <strong>Scans:</strong>{' '}
                    <span>{scanCount}</span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;