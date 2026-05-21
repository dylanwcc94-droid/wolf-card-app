import React from 'react';

function CardPreview({ card, scanCount = 0 }) {
  const fontColor = card.font_color || card.fontColor || '#333333';
  const buttonColor = card.button_color || card.buttonColor || '#667eea';
  const logoUrl = card.logo_url || card.logoUrl;
  const backgroundImageUrl = card.background_image_url || card.backgroundImageUrl;
  const backgroundColor = card.background_color || card.backgroundColor || '#ffffff';
  
  // Build background style
  let backgroundStyle = {
    backgroundColor: backgroundColor,
    borderRadius: '12px',
    padding: '30px',
    minHeight: '350px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    color: fontColor,
  };

  // Add background image if available
  if (backgroundImageUrl) {
    backgroundStyle.backgroundImage = `url('${backgroundImageUrl}')`;
    backgroundStyle.backgroundSize = 'cover';
    backgroundStyle.backgroundPosition = 'center';
  }

  // Desktop view
  const desktopCard = (
    <div 
      className="card-preview"
      style={backgroundStyle}
    >
      <div>
        {logoUrl && (
          <img 
            src={logoUrl} 
            alt="Logo"
            style={{
              maxWidth: '80px',
              maxHeight: '80px',
              marginBottom: '20px',
              objectFit: 'contain',
            }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        )}
        
        <h2 style={{ marginBottom: '5px', fontSize: '24px', color: fontColor }}>{card.name}</h2>
        {card.title && (
          <p style={{ fontSize: '14px', color: fontColor, marginBottom: '15px', opacity: 0.8 }}>{card.title}</p>
        )}
        {card.company && (
          <p style={{ fontSize: '14px', color: fontColor, marginBottom: '15px', opacity: 0.8 }}>{card.company}</p>
        )}
      </div>

      <div style={{ borderTop: `1px solid ${fontColor}33`, paddingTop: '15px' }}>
        {card.email && (
          <p style={{ fontSize: '13px', marginBottom: '8px', color: fontColor }}>📧 {card.email}</p>
        )}
        {card.phone && (
          <p style={{ fontSize: '13px', marginBottom: '8px', color: fontColor }}>📱 {card.phone}</p>
        )}
        {card.website && (
          <p style={{ fontSize: '13px', marginBottom: '8px', color: fontColor }}>🌐 {card.website}</p>
        )}
        {card.instagram && (
          <p style={{ fontSize: '13px', marginBottom: '8px', color: fontColor }}>📸 {card.instagram}</p>
        )}
        {card.facebook && (
          <p style={{ fontSize: '13px', marginBottom: '8px', color: fontColor }}>📘 {card.facebook}</p>
        )}
      </div>

      <div style={{ 
        marginTop: '20px', 
        paddingTop: '15px', 
        borderTop: `1px solid ${fontColor}33`,
        fontSize: '11px',
        color: fontColor,
        opacity: 0.6,
        textAlign: 'center'
      }}>
        Digital Business Card Hosted by Wolf Industries
      </div>
    </div>
  );

  // Mobile view (narrower)
  const mobileCard = (
    <div 
      className="card-preview-mobile"
      style={{
        ...backgroundStyle,
        width: '100%',
        maxWidth: '360px',
        marginLeft: 'auto',
        marginRight: 'auto',
        padding: '20px',
        minHeight: '450px',
        fontSize: '14px',
      }}
    >
      <div>
        {logoUrl && (
          <img 
            src={logoUrl} 
            alt="Logo"
            style={{
              maxWidth: '60px',
              maxHeight: '60px',
              marginBottom: '15px',
              objectFit: 'contain',
            }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        )}
        
        <h2 style={{ marginBottom: '5px', fontSize: '20px', color: fontColor }}>{card.name}</h2>
        {card.title && (
          <p style={{ fontSize: '12px', color: fontColor, marginBottom: '10px', opacity: 0.8 }}>{card.title}</p>
        )}
        {card.company && (
          <p style={{ fontSize: '12px', color: fontColor, marginBottom: '15px', opacity: 0.8 }}>{card.company}</p>
        )}
      </div>

      <div style={{ borderTop: `1px solid ${fontColor}33`, paddingTop: '12px' }}>
        {card.email && (
          <p style={{ fontSize: '12px', marginBottom: '6px', color: fontColor }}>📧 {card.email}</p>
        )}
        {card.phone && (
          <p style={{ fontSize: '12px', marginBottom: '6px', color: fontColor }}>📱 {card.phone}</p>
        )}
        {card.website && (
          <p style={{ fontSize: '12px', marginBottom: '6px', color: fontColor }}>🌐 {card.website}</p>
        )}
        {card.instagram && (
          <p style={{ fontSize: '12px', marginBottom: '6px', color: fontColor }}>📸 {card.instagram}</p>
        )}
        {card.facebook && (
          <p style={{ fontSize: '12px', marginBottom: '6px', color: fontColor }}>📘 {card.facebook}</p>
        )}
      </div>

      <div style={{ 
        marginTop: '15px', 
        paddingTop: '10px', 
        borderTop: `1px solid ${fontColor}33`,
        fontSize: '10px',
        color: fontColor,
        opacity: 0.6,
        textAlign: 'center'
      }}>
        Digital Business Card Hosted by Wolf Industries
      </div>
    </div>
  );

  return (
    <div>
      {/* Desktop Preview */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#333' }}>
          💻 Desktop Preview
        </h3>
        {desktopCard}
      </div>

      {/* Mobile Preview */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#333' }}>
          📱 Mobile Preview
        </h3>
        <div style={{ 
          border: '2px solid #ddd', 
          borderRadius: '20px',
          padding: '8px',
          backgroundColor: '#f5f5f5',
          display: 'inline-block'
        }}>
          {mobileCard}
        </div>
      </div>

      {/* Scan Counter */}
      <div style={{ 
        backgroundColor: '#f0f0f0', 
        padding: '15px', 
        borderRadius: '8px',
        textAlign: 'center',
        marginTop: '20px'
      }}>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>QR Code Scans</p>
        <p style={{ fontSize: '32px', fontWeight: 'bold', color: buttonColor, margin: '0' }}>
          {scanCount}
        </p>
        <p style={{ fontSize: '11px', color: '#999', marginTop: '5px' }}>
          {scanCount === 1 ? 'scan' : 'scans'} from mobile
        </p>
      </div>
    </div>
  );
}

export default CardPreview;
