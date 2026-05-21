import React, {
  useState,
  useEffect,
} from 'react';

function CardForm({
  onSave,
  initialCard,
  onCancel,
}) {
  // ======================
  // DEFAULT CARD
  // ======================

  const defaultCard = {
    name: '',
    title: '',
    company: '',
    email: '',
    phone: '',
    website: '',
    instagram: '',
    facebook: '',

    id: '',

    backgroundColor: '#ffffff',
    buttonColor: '#667eea',
    fontColor: '#333333',
    pageBackgroundColor: '#667eea',

    logoUrl: '',
    backgroundImageUrl: '',
  };

  // ======================
  // BUILD CARD STATE
  // ======================

  const buildCardState = (cardData) => ({
    name: cardData?.name || '',
    title: cardData?.title || '',
    company: cardData?.company || '',
    email: cardData?.email || '',
    phone: cardData?.phone || '',
    website: cardData?.website || '',
    instagram:
      cardData?.instagram || '',
    facebook:
      cardData?.facebook || '',

    id: cardData?.id || '',

    backgroundColor:
      cardData?.background_color ||
      cardData?.backgroundColor ||
      '#ffffff',

    buttonColor:
      cardData?.button_color ||
      cardData?.buttonColor ||
      '#667eea',

    fontColor:
      cardData?.font_color ||
      cardData?.fontColor ||
      '#333333',

    pageBackgroundColor:
      cardData?.page_background_color ||
      cardData?.pageBackgroundColor ||
      '#667eea',

    logoUrl:
      cardData?.logo_url ||
      cardData?.logoUrl ||
      '',

    backgroundImageUrl:
      cardData?.background_image_url ||
      cardData?.backgroundImageUrl ||
      '',
  });

  // ======================
  // STATE
  // ======================

  const [card, setCard] = useState(
    initialCard
      ? buildCardState(initialCard)
      : defaultCard
  );

  // ======================
  // LOAD INITIAL CARD
  // ======================

  useEffect(() => {
    if (initialCard) {
      setCard(
        buildCardState(initialCard)
      );
    }
  }, [initialCard]);

  // ======================
  // HANDLE INPUT CHANGE
  // ======================

  const handleChange = (e) => {
    const { name, value } =
      e.target;

    setCard((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ======================
  // IMAGE VALIDATION
  // ======================

  const validateImage = (file) => {
    if (!file) return false;

    if (
      !file.type.startsWith('image/')
    ) {
      alert(
        'Please select a valid image file.'
      );

      return false;
    }

    // 5MB limit
    if (
      file.size >
      5 * 1024 * 1024
    ) {
      alert(
        'Image must be smaller than 5MB.'
      );

      return false;
    }

    return true;
  };

  // ======================
  // READ IMAGE
  // ======================

  const readImage = (
    file,
    fieldName
  ) => {
    const reader =
      new FileReader();

    reader.onload = (event) => {
      setCard((prev) => ({
        ...prev,
        [fieldName]:
          event.target.result,
      }));
    };

    reader.onerror = () => {
      alert(
        'Failed to read image.'
      );
    };

    reader.readAsDataURL(file);
  };

  // ======================
  // LOGO UPLOAD
  // ======================

  const handleLogoUpload = (
    e
  ) => {
    const file =
      e.target.files?.[0];

    if (!validateImage(file)) {
      e.target.value = '';
      return;
    }

    readImage(file, 'logoUrl');
  };

  // ======================
  // BACKGROUND UPLOAD
  // ======================

  const handleBackgroundUpload = (
    e
  ) => {
    const file =
      e.target.files?.[0];

    if (!validateImage(file)) {
      e.target.value = '';
      return;
    }

    readImage(
      file,
      'backgroundImageUrl'
    );
  };

  // ======================
  // SUBMIT
  // ======================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!card.name.trim()) {
      alert(
        'Please enter a full name.'
      );

      return;
    }

    console.log(
      '[FORM DEBUG] Saving card:',
      card
    );

    onSave(card);
  };

  // ======================
  // IMAGE PREVIEW STYLE
  // ======================

  const previewStyle = {
    marginTop: '10px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    padding: '4px',
    backgroundColor: '#fff',
  };

  // ======================
  // RENDER
  // ======================

  return (
    <form onSubmit={handleSubmit}>
      {/* ======================
          NAME + TITLE
      ====================== */}

      <div className="form-row">
        <div className="form-group">
          <label>
            Full Name *
          </label>

          <input
            type="text"
            name="name"
            value={card.name}
            onChange={
              handleChange
            }
            placeholder="John Doe"
            required
          />
        </div>

        <div className="form-group">
          <label>
            Job Title
          </label>

          <input
            type="text"
            name="title"
            value={card.title}
            onChange={
              handleChange
            }
            placeholder="CEO, Manager, Designer..."
          />
        </div>
      </div>

      {/* ======================
          COMPANY + EMAIL
      ====================== */}

      <div className="form-row">
        <div className="form-group">
          <label>
            Company
          </label>

          <input
            type="text"
            name="company"
            value={card.company}
            onChange={
              handleChange
            }
            placeholder="Company Name"
          />
        </div>

        <div className="form-group">
          <label>Email</label>

          <input
            type="email"
            name="email"
            value={card.email}
            onChange={
              handleChange
            }
            placeholder="john@example.com"
          />
        </div>
      </div>

      {/* ======================
          PHONE + WEBSITE
      ====================== */}

      <div className="form-row">
        <div className="form-group">
          <label>Phone</label>

          <input
            type="tel"
            name="phone"
            value={card.phone}
            onChange={
              handleChange
            }
            placeholder="+1 555 123 4567"
          />
        </div>

        <div className="form-group">
          <label>
            Website
          </label>

          <input
            type="url"
            name="website"
            value={card.website}
            onChange={
              handleChange
            }
            placeholder="https://example.com"
          />
        </div>
      </div>

      {/* ======================
          SOCIALS
      ====================== */}

      <div className="form-row">
        <div className="form-group">
          <label>
            Instagram
          </label>

          <input
            type="url"
            name="instagram"
            value={card.instagram}
            onChange={
              handleChange
            }
            placeholder="https://instagram.com/username"
          />
        </div>

        <div className="form-group">
          <label>
            Facebook
          </label>

          <input
            type="url"
            name="facebook"
            value={card.facebook}
            onChange={
              handleChange
            }
            placeholder="https://facebook.com/username"
          />
        </div>
      </div>

      {/* ======================
          COLORS
      ====================== */}

      <div className="form-row">
        <div className="form-group">
          <label>
            Card Background
          </label>

          <input
            type="color"
            name="backgroundColor"
            value={
              card.backgroundColor
            }
            onChange={
              handleChange
            }
          />
        </div>

        <div className="form-group">
          <label>
            Button Color
          </label>

          <input
            type="color"
            name="buttonColor"
            value={
              card.buttonColor
            }
            onChange={
              handleChange
            }
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>
            Font Color
          </label>

          <input
            type="color"
            name="fontColor"
            value={card.fontColor}
            onChange={
              handleChange
            }
          />
        </div>

        <div className="form-group">
          <label>
            Page Background
          </label>

          <input
            type="color"
            name="pageBackgroundColor"
            value={
              card.pageBackgroundColor
            }
            onChange={
              handleChange
            }
          />
        </div>
      </div>

      {/* ======================
          IMAGE UPLOADS
      ====================== */}

      <div className="form-row">
        {/* LOGO */}

        <div className="form-group">
          <label>
            Logo Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={
              handleLogoUpload
            }
          />

          {card.logoUrl && (
            <div
              style={
                previewStyle
              }
            >
              <img
                src={card.logoUrl}
                alt="Logo Preview"
                style={{
                  maxWidth:
                    '100px',

                  maxHeight:
                    '100px',

                  objectFit:
                    'contain',
                }}
              />
            </div>
          )}
        </div>

        {/* BACKGROUND */}

        <div className="form-group">
          <label>
            Background Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={
              handleBackgroundUpload
            }
          />

          {card.backgroundImageUrl && (
            <div
              style={
                previewStyle
              }
            >
              <img
                src={
                  card.backgroundImageUrl
                }
                alt="Background Preview"
                style={{
                  width:
                    '150px',

                  height:
                    '100px',

                  objectFit:
                    'cover',

                  borderRadius:
                    '4px',
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* ======================
          ACTIONS
      ====================== */}

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
        >
          {initialCard
            ? 'Update Card'
            : 'Create Card'}
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default CardForm;