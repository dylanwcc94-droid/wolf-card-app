import React from 'react';

function CardList({
  cards = [],
  selectedCard,
  onSelect,
  onEdit,
  onDelete,
  serverIP = 'card-o7fw3u1n9-dylan-oosthuysen-s-projects.vercel.app',
}) {
  // ======================
  // COPY URL
  // ======================

  const copyToClipboard = async (url) => {
    try {
      await navigator.clipboard.writeText(url);

      alert('Card URL copied to clipboard!');
    } catch (error) {
      console.error(
        '[COPY ERROR]',
        error
      );

      alert('Failed to copy URL');
    }
  };

  // ======================
  // EMPTY STATE
  // ======================

  if (!cards.length) {
    return (
      <div className="card-list">
        <p
          style={{
            color: '#999',
            textAlign: 'center',
            padding: '30px 20px',
          }}
        >
          No cards yet. Create your first
          card!
        </p>
      </div>
    );
  }

  // ======================
  // RENDER
  // ======================

  return (
    <div className="card-list">
      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
        }}
      >
        {cards.map((card) => {
          const isActive =
            selectedCard?.id === card.id;

          const cardUrl =
            card.card_url
              ? `https://${serverIP}/card/${card.card_url}`
              : '';

          return (
            <li
              key={card.id}
              className={`card-item ${
                isActive ? 'active' : ''
              }`}
              style={{
                padding: '14px',

                marginBottom: '12px',

                border: isActive
                  ? '2px solid #667eea'
                  : '1px solid #e0e0e0',

                borderRadius: '8px',

                cursor: 'pointer',

                backgroundColor: isActive
                  ? '#f5f7ff'
                  : '#ffffff',

                transition:
                  'all 0.2s ease',

                boxShadow: isActive
                  ? '0 2px 8px rgba(102,126,234,0.15)'
                  : '0 1px 3px rgba(0,0,0,0.04)',

                overflow: 'hidden',
              }}
              onClick={() => onSelect(card)}
            >
              <div
                style={{
                  display: 'flex',

                  justifyContent:
                    'space-between',

                  alignItems: 'flex-start',

                  gap: '12px',
                }}
              >
                {/* ======================
                    CARD INFO
                ====================== */}

                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <strong
                    style={{
                      display: 'block',

                      fontSize: '15px',

                      color: '#222',

                      wordBreak:
                        'break-word',
                    }}
                  >
                    {card.name ||
                      'Unnamed Card'}
                  </strong>

                  {card.title && (
                    <p
                      style={{
                        fontSize: '12px',

                        color: '#666',

                        marginTop: '4px',

                        marginBottom:
                          '8px',

                        wordBreak:
                          'break-word',
                      }}
                    >
                      {card.title}
                    </p>
                  )}

                  {card.company && (
                    <p
                      style={{
                        fontSize: '12px',

                        color: '#888',

                        marginBottom:
                          '8px',

                        wordBreak:
                          'break-word',
                      }}
                    >
                      {card.company}
                    </p>
                  )}

                  {/* ======================
                      CARD URL
                  ====================== */}

                  {card.card_url && (
                    <div
                      style={{
                        marginTop: '8px',
                      }}
                    >
                      <p
                        style={{
                          fontSize: '10px',

                          fontWeight: '600',

                          color: '#444',

                          marginBottom:
                            '4px',
                        }}
                      >
                        📱 MOBILE / NFC URL
                      </p>

                      <a
                        href={cardUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) =>
                          e.stopPropagation()
                        }
                        style={{
                          display:
                            'inline-block',

                          fontSize: '11px',

                          color: '#0066cc',

                          textDecoration:
                            'none',

                          wordBreak:
                            'break-all',

                          lineHeight: 1.5,
                        }}
                      >
                        {cardUrl}
                      </a>

                      <div
                        style={{
                          marginTop: '8px',
                        }}
                      >
                        <button
                          className="btn btn-small btn-secondary"
                          style={{
                            fontSize:
                              '11px',

                            padding:
                              '4px 8px',
                          }}
                          onClick={(e) => {
                            e.stopPropagation();

                            copyToClipboard(
                              cardUrl
                            );
                          }}
                        >
                          Copy URL
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* ======================
                    ACTIONS
                ====================== */}

                <div
                  style={{
                    display: 'flex',
                    flexDirection:
                      'column',

                    gap: '8px',

                    flexShrink: 0,
                  }}
                >
                  <button
                    className="btn btn-small btn-secondary"
                    onClick={(e) => {
                      e.stopPropagation();

                      onEdit(card);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-small btn-danger"
                    onClick={(e) => {
                      e.stopPropagation();

                      const confirmed =
                        window.confirm(
                          `Delete card for ${card.name}?`
                        );

                      if (confirmed) {
                        onDelete(card.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export default CardList;