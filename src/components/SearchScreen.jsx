import { useState, useMemo, useRef, useEffect } from 'react'
import '../App.css'

// Default sample data - Medicine, Surgeries, and Medical Equipment
const defaultItems = [
  // Medications
  {
    id: 1,
    title: "Paracetamol (Acetaminophen)",
    description: "Common pain reliever and fever reducer. Used to treat mild to moderate pain and reduce fever. Available in tablets, capsules, and liquid forms.",
    category: "Medications",
    tags: ["paracetamol", "acetaminophen", "fever", "pain", "analgesic"],
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Ibuprofen",
    description: "Nonsteroidal anti-inflammatory drug (NSAID) used to reduce inflammation, pain, and fever. Effective for headaches, muscle aches, and arthritis.",
    category: "Medications",
    tags: ["ibuprofen", "nsaid", "anti-inflammatory", "arthritis", "pain"],
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Amoxicillin",
    description: "Broad-spectrum penicillin antibiotic used to treat various bacterial infections including respiratory tract, ear, and urinary tract infections.",
    category: "Medications",
    tags: ["amoxicillin", "antibiotic", "penicillin", "bacterial", "infection"],
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Metformin",
    description: "First-line medication for type 2 diabetes. Helps control blood sugar levels by reducing glucose production in the liver and improving insulin sensitivity.",
    category: "Medications",
    tags: ["metformin", "diabetes", "blood-sugar", "type-2", "glucose"],
    image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Atorvastatin",
    description: "Statin medication used to lower cholesterol levels and reduce the risk of cardiovascular disease. Helps prevent heart attacks and strokes.",
    category: "Medications",
    tags: ["atorvastatin", "statin", "cholesterol", "heart", "lipid"],
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    title: "Omeprazole",
    description: "Proton pump inhibitor (PPI) used to treat acid reflux, GERD, and stomach ulcers. Reduces stomach acid production.",
    category: "Medications",
    tags: ["omeprazole", "ppi", "acid-reflux", "gerd", "ulcer"],
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    title: "Albuterol Inhaler",
    description: "Bronchodilator used to treat and prevent bronchospasm in conditions like asthma and COPD. Provides quick relief from breathing difficulties.",
    category: "Medications",
    tags: ["albuterol", "salbutamol", "asthma", "copd", "bronchodilator"],
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81d04?w=400&h=300&fit=crop"
  },
  // Surgeries
  {
    id: 8,
    title: "Laparoscopic Cholecystectomy",
    description: "Minimally invasive surgical procedure to remove the gallbladder. Performed through small incisions using a laparoscope. Recovery time is typically 1-2 weeks.",
    category: "Surgeries",
    tags: ["gallbladder", "laparoscopic", "minimally-invasive", "surgery", "cholecystectomy"],
    image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop"
  },
  {
    id: 9,
    title: "Coronary Artery Bypass Graft (CABG)",
    description: "Open-heart surgery to improve blood flow to the heart by bypassing blocked coronary arteries. Uses blood vessels from other parts of the body.",
    category: "Surgeries",
    tags: ["heart", "bypass", "cardiac", "surgery", "coronary"],
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop"
  },
  {
    id: 10,
    title: "Knee Arthroscopy",
    description: "Minimally invasive procedure to diagnose and treat knee joint problems. Uses an arthroscope inserted through small incisions. Common for meniscus tears and ACL injuries.",
    category: "Surgeries",
    tags: ["knee", "arthroscopy", "orthopedic", "minimally-invasive", "joint"],
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop"
  },
  {
    id: 11,
    title: "Appendectomy",
    description: "Surgical removal of the appendix, typically performed to treat appendicitis. Can be done laparoscopically or through open surgery. Recovery is usually 1-2 weeks.",
    category: "Surgeries",
    tags: ["appendix", "appendicitis", "emergency", "surgery", "abdominal"],
    image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=300&fit=crop"
  },
  {
    id: 12,
    title: "Cataract Surgery",
    description: "Procedure to remove clouded lens and replace it with an artificial intraocular lens. One of the most common and successful eye surgeries. Recovery is typically quick.",
    category: "Surgeries",
    tags: ["cataract", "eye", "ophthalmology", "vision", "lens"],
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop"
  },
  {
    id: 13,
    title: "Hip Replacement",
    description: "Surgical procedure to replace a damaged hip joint with an artificial prosthesis. Common for severe arthritis or hip fractures. Recovery takes 3-6 months.",
    category: "Surgeries",
    tags: ["hip", "replacement", "orthopedic", "arthritis", "prosthesis"],
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81d04?w=400&h=300&fit=crop"
  },
  {
    id: 14,
    title: "Tonsillectomy",
    description: "Surgical removal of the tonsils, often performed to treat recurrent tonsillitis or sleep apnea. Common in children and adults. Recovery is 1-2 weeks.",
    category: "Surgeries",
    tags: ["tonsils", "ent", "throat", "surgery", "removal"],
    image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop"
  },
  // Medical Equipment
  {
    id: 15,
    title: "Stethoscope",
    description: "Medical instrument used to listen to sounds within the body, particularly the heart and lungs. Essential diagnostic tool for healthcare professionals.",
    category: "Medical Equipment",
    tags: ["stethoscope", "diagnostic", "auscultation", "heart", "lungs"],
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop"
  },
  {
    id: 16,
    title: "Blood Pressure Monitor",
    description: "Device used to measure blood pressure. Available in manual and digital forms. Essential for monitoring cardiovascular health and hypertension management.",
    category: "Medical Equipment",
    tags: ["blood-pressure", "monitor", "hypertension", "diagnostic", "cardiovascular"],
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop"
  },
  {
    id: 17,
    title: "Oxygen Concentrator",
    description: "Medical device that delivers concentrated oxygen to patients with respiratory conditions. Used for home oxygen therapy in COPD, asthma, and other lung diseases.",
    category: "Medical Equipment",
    tags: ["oxygen", "respiratory", "copd", "therapy", "concentrator"],
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81d04?w=400&h=300&fit=crop"
  },
  {
    id: 18,
    title: "Nebulizer",
    description: "Medical device that converts liquid medication into a fine mist for inhalation. Used to treat respiratory conditions like asthma, COPD, and bronchitis.",
    category: "Medical Equipment",
    tags: ["nebulizer", "respiratory", "inhalation", "asthma", "therapy"],
    image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=300&fit=crop"
  },
  {
    id: 19,
    title: "Glucometer",
    description: "Portable device for measuring blood glucose levels. Essential for diabetes management, allowing patients to monitor their blood sugar at home.",
    category: "Medical Equipment",
    tags: ["glucometer", "diabetes", "blood-glucose", "monitoring", "portable"],
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop"
  },
  {
    id: 20,
    title: "ECG Machine",
    description: "Electrocardiogram device used to record the electrical activity of the heart. Essential diagnostic tool for detecting heart rhythm abnormalities and cardiac conditions.",
    category: "Medical Equipment",
    tags: ["ecg", "ekg", "heart", "cardiac", "diagnostic"],
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop"
  },
  {
    id: 21,
    title: "Ultrasound Scanner",
    description: "Medical imaging device that uses high-frequency sound waves to create images of internal body structures. Used for diagnostics, pregnancy monitoring, and guided procedures.",
    category: "Medical Equipment",
    tags: ["ultrasound", "imaging", "diagnostic", "sonography", "medical-imaging"],
    image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=300&fit=crop"
  },
  {
    id: 22,
    title: "Ventilator",
    description: "Life-support machine that assists or replaces breathing function. Critical equipment in ICUs for patients with respiratory failure or during surgery.",
    category: "Medical Equipment",
    tags: ["ventilator", "respiratory", "icu", "life-support", "breathing"],
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81d04?w=400&h=300&fit=crop"
  },
  {
    id: 23,
    title: "Defibrillator",
    description: "Medical device that delivers electric shocks to restore normal heart rhythm during cardiac arrest. Available in automated (AED) and manual forms.",
    category: "Medical Equipment",
    tags: ["defibrillator", "aed", "cardiac", "emergency", "heart"],
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop"
  },
  {
    id: 24,
    title: "Surgical Instruments Set",
    description: "Comprehensive set of precision surgical tools including scalpels, forceps, scissors, and clamps. Essential for various surgical procedures.",
    category: "Medical Equipment",
    tags: ["surgical", "instruments", "tools", "surgery", "precision"],
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop"
  }
]

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedItemId, setSelectedItemId] = useState(null)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const searchInputRef = useRef(null)
  const dropdownRef = useRef(null)

  // Get unique categories
  const categories = ['All', ...new Set(defaultItems.map(item => item.category))]

  // Recommended items (top 6 items to show when no search)
  const recommendedItems = useMemo(() => {
    return defaultItems.slice(0, 6)
  }, [])

  // Dropdown search results (limited to 8 items)
  const dropdownResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return recommendedItems.slice(0, 8)
    }

    const query = searchQuery.toLowerCase()
    const filtered = defaultItems.filter(item => 
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.tags.some(tag => tag.toLowerCase().includes(query))
    )

    return filtered.slice(0, 8)
  }, [searchQuery, recommendedItems])

  // Filter items based on search query and category for main results
  const filteredItems = useMemo(() => {
    // If an item is selected from dropdown, show only that item
    if (selectedItemId) {
      const selectedItem = defaultItems.find(item => item.id === selectedItemId)
      return selectedItem ? [selectedItem] : []
    }

    // If no search query and no category filter, show recommended items
    if (!searchQuery.trim() && selectedCategory === 'All') {
      return recommendedItems
    }

    let filtered = defaultItems

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(item => item.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    return filtered
  }, [searchQuery, selectedCategory, selectedItemId, recommendedItems])

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target) &&
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target)
      ) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!showDropdown || dropdownResults.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlightedIndex(prev => 
        prev < dropdownResults.length - 1 ? prev + 1 : prev
      )
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlightedIndex(prev => prev > 0 ? prev - 1 : -1)
    } else if (e.key === 'Enter' && highlightedIndex >= 0) {
      e.preventDefault()
      handleSelectItem(dropdownResults[highlightedIndex])
    } else if (e.key === 'Escape') {
      setShowDropdown(false)
      setHighlightedIndex(-1)
    }
  }

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value)
    setShowDropdown(true)
    setSelectedItemId(null)
    setHighlightedIndex(-1)
  }

  const handleInputFocus = () => {
    setShowDropdown(true)
  }

  const handleSelectItem = (item) => {
    setSelectedItemId(item.id)
    setSearchQuery(item.title)
    setShowDropdown(false)
    setHighlightedIndex(-1)
    // Scroll to results section
    setTimeout(() => {
      const resultsSection = document.querySelector('.results-section')
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
  }

  const handleClear = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setSelectedItemId(null)
    setShowDropdown(false)
    setHighlightedIndex(-1)
  }

  return (
    <div className="search-screen">
      <div className="search-container">
        <div className="search-header">
          <h1 className="search-title">🏥 Medical Search</h1>
          <p className="search-subtitle">Search medications, surgeries, medical equipment, and treatments</p>
        </div>

        <div className="search-input-wrapper">
          <div className="search-input-container" ref={searchInputRef}>
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search medications, surgeries, equipment, or medical terms..."
              value={searchQuery}
              onChange={handleInputChange}
              onFocus={handleInputFocus}
              onKeyDown={handleKeyDown}
            />
            {searchQuery && (
              <button className="clear-button" onClick={handleClear}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            )}
          </div>
          
          {/* Dropdown */}
          {showDropdown && dropdownResults.length > 0 && (
            <div className="search-dropdown" ref={dropdownRef}>
              <div className="dropdown-header">
                {searchQuery.trim() 
                  ? `Search Results (${dropdownResults.length})`
                  : 'Recommended'
                }
              </div>
              <div className="dropdown-list">
                {dropdownResults.map((item, index) => (
                  <div
                    key={item.id}
                    className={`dropdown-item ${highlightedIndex === index ? 'highlighted' : ''} ${selectedItemId === item.id ? 'selected' : ''}`}
                    onClick={() => handleSelectItem(item)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                  >
                    <div className="dropdown-item-image">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/60x60?text=Item'
                        }}
                      />
                    </div>
                    <div className="dropdown-item-content">
                      <div className="dropdown-item-title">{item.title}</div>
                      <div className="dropdown-item-category">{item.category}</div>
                    </div>
                    {selectedItemId === item.id && (
                      <svg className="dropdown-check-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category}
              className={`category-button ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="results-section">
          <div className="results-header">
            <h2 className="results-title">
              {selectedItemId 
                ? 'Selected Item'
                : searchQuery || selectedCategory !== 'All' 
                  ? `Found ${filteredItems.length} result${filteredItems.length !== 1 ? 's' : ''}`
                  : 'Recommended Results'
              }
            </h2>
            {(searchQuery || selectedCategory !== 'All' || selectedItemId) && (
              <button className="reset-button" onClick={handleClear}>
                Reset Filters
              </button>
            )}
          </div>

          {filteredItems.length > 0 ? (
            <div className="results-grid">
              {filteredItems.map(item => (
                <div 
                  key={item.id} 
                  className={`result-card ${selectedItemId === item.id ? 'selected-item' : ''}`}
                >
                  <div className="result-card-image-wrapper">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="result-card-image"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=Medical+Item'
                      }}
                    />
                    <span className="result-category-badge">{item.category}</span>
                  </div>
                  <div className="result-card-content">
                    <h3 className="result-title">{item.title}</h3>
                    <p className="result-description">{item.description}</p>
                    <div className="result-tags">
                      {item.tags.map((tag, index) => (
                        <span key={index} className="result-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <svg className="no-results-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              <h3>No results found</h3>
              <p>Try adjusting your search query or category filter</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SearchScreen

