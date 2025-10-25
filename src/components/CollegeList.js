// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { useColleges } from '../App';
// import { useNews } from '../App';

// function CollegeList() {
//   const { colleges } = useColleges();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterStream, setFilterStream] = useState('');

//   // const [filterCity, setFilterCity] = useState('');

//   // Inside CollegeList Component
//   const { news } = useNews();

//   // Carousel images
//   const images = [
//     'https://images.unsplash.com/photo-1599634874901-e919c4fe1400?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aWl0JTIwcm9vcmtlZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600',
//     'https://images.unsplash.com/photo-1700989101178-e87b2f45dec7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGpudSUyMHVuaXZlcnNpdHl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
//     'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1400'
//   ];
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   // Hash change for course nav
//   useEffect(() => {
//     const handleHashChange = () => {
//       const hash = window.location.hash.replace('#', '');
//       const streamMap = {
//         'engineering': 'Engineering', 'management': 'Management',
//         'medical': 'Medical', 'commerce': 'Commerce',
//         'science': 'Science', 'arts': 'Arts', 'law': 'Law'
//       };
//       setFilterStream(streamMap[hash] || '');
//     };
//     handleHashChange();
//     window.addEventListener('hashchange', handleHashChange);
//     return () => window.removeEventListener('hashchange', handleHashChange);
//   }, []);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImageIndex((prev) => (prev + 1) % images.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [images.length]);

//   // Stream data with icons
//   const streams = [
//     { name: 'Engineering', icon: '👷', count: colleges.filter(c => c.stream === 'Engineering').length, subs: 'BE/B.Tech' },
//     { name: 'Management', icon: '📊', count: colleges.filter(c => c.stream === 'Management').length, subs: 'MBA/PGDM' },
//     { name: 'Commerce', icon: '💰', count: colleges.filter(c => c.stream === 'Commerce').length, subs: 'B.Com' },
//     { name: 'Arts', icon: '🎨', count: colleges.filter(c => c.stream === 'Arts').length, subs: 'BA' },
//     { name: 'Medical', icon: '🩺', count: colleges.filter(c => c.stream === 'Medical').length, subs: 'MBBS' },
//     { name: 'Law', icon: '⚖️', count: colleges.filter(c => c.stream === 'Law').length, subs: 'LLB' },
//     { name: 'Science', icon: '🔬', count: colleges.filter(c => c.stream === 'Science').length, subs: 'B.Sc' }
//   ];

//   const filteredColleges = colleges.filter(c =>
//     (c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       c.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
//     (!filterStream || c.stream === filterStream)
//     // 
//     // (filterCity ? c.location === filterCity : true)
//   );

//   const handleStreamClick = (stream) => {
//     setFilterStream(stream);
//     window.location.hash = stream.toLowerCase();
//   };


//   return (
//     <div>
//       {/* HERO SECTION */}
//       <div
//         className="hero-section"
//         style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
//       >
//         <div className="hero-overlay"></div>
//         <div className="hero-content">
//           <h1 className="hero-title">Find Over 25000 Colleges in India</h1>
//           <div className="hero-search-box">
//             <input
//               type="text"
//               className="hero-search-input"
//               placeholder="Search for colleges, exams, courses and more..."
//               value={searchTerm}
//               onChange={e => setSearchTerm(e.target.value)}
//             />
//             <button className="hero-search-btn">Search</button>
//           </div>
//           <button className="hero-counsel-btn">Need Counselling</button>



//           <div className="news-marquee">
//             <div className="marquee-content">
//               {news.map(item => (
//                 <span key={item.id} className="marquee-item">
//                   {item.title}
//                 </span>
//               ))}
//             </div>
//           </div>

//           <div className="hero-slider-indicator">
//             {currentImageIndex + 1}/{images.length}
//           </div>
//         </div>
//       </div>

//       {/* STUDY GOAL SECTION */}
//       <section className="study-goal-section">
//         <h2 className="study-goal-title">Select Your Study Goal</h2>
//         <div className="study-goal-cards">
//           {streams.map(stream => (
//             <div
//               key={stream.name}
//               className="study-goal-card"
//               onClick={() => handleStreamClick(stream.name)}
//             >
//               <span className="study-goal-icon">{stream.icon}</span>
//               <h3 className="study-goal-name">{stream.name}</h3>
//               <p className="study-goal-count">{stream.count} Colleges</p>
//               <p className="study-goal-sub">{stream.subs}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* SEARCH FILTER */}
//       <div className="search-section">
//         <input
//           type="text"
//           className="search-input"
//           placeholder="Search by name or location"
//           value={searchTerm}
//           onChange={e => setSearchTerm(e.target.value)}
//         />
//         <select
//           className="filter-select"
//           value={filterStream}
//           onChange={e => setFilterStream(e.target.value)}
//         >
//           <option value="">All Streams</option>
//           {streams.map(s => (
//             <option key={s.name} value={s.name}>{s.name}</option>
//           ))}
//         </select>
//       </div>

//       {/* COLLEGE LIST */}
//       {filteredColleges.length === 0 ? (
//         <div className="empty-state">
//           <h3>No colleges found</h3>
//           <p>Try adjusting your search or filter</p>
//         </div>
//       ) : (
//         <div className="college-list">
//           {filteredColleges.map(college => (
//             <div key={college._id || college.id} className="college-card">
//               <img src={college.image} alt={college.name}
//                 style={{
//                   width: '100%',
//                   height: '180px',
//                   objectFit: 'cover',
//                   borderRadius: '12px',
//                   marginBottom: '10px'
//                 }}
//                 onError={(e) => {
//                   e.target.src = 'https://via.placeholder.com/300x180?text=No+Image'; // fallback
//                 }} />
//               <div className="card-content">
//                 <span className={`stream-badge stream-${college.stream.toLowerCase()}`}>
//                   {college.stream}
//                 </span>
//                 <h3>{college.name}</h3>
//                 <p>Location: {college.location}</p>
//                 <p>Fees: {college.fees}</p>
//                 <div>
//                   {'★'.repeat(college.rating || 0)}{'☆'.repeat(5 - (college.rating || 0))}
//                 </div>
//                 <Link to={`/college/${college._id || college.id}`}>
//                   <button className="view-details-btn">View Details</button>
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default CollegeList;






import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useColleges } from '../App';
import { useNews } from '../App';

function CollegeList() {
  const { colleges } = useColleges();
  const { news } = useNews();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStream, setFilterStream] = useState('');

  // WORKING IMAGES (All tested)
  const images = [
    'https://images.unsplash.com/photo-1599634874901-e919c4fe1400?w=800',
    'https://images.unsplash.com/photo-1700989101178-e87b2f45dec7?w=800',
    'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800'
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // HASH CHANGE FOR COURSE NAV
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const streamMap = {
        'engineering': 'Engineering',
        'management': 'Management',
        'medical': 'Medical',
        'commerce': 'Commerce',
        'science': 'Science',
        'arts': 'Arts',
        'law': 'Law'
      };
      setFilterStream(streamMap[hash] || '');
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // IMAGE CAROUSEL
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  // STREAMS WITH COUNT
  const streams = [
    { name: 'Engineering', icon: 'Engineer', count: colleges.filter(c => c.stream === 'Engineering').length, subs: 'BE/B.Tech' },
    { name: 'Management', icon: 'Chart', count: colleges.filter(c => c.stream === 'Management').length, subs: 'MBA/PGDM' },
    { name: 'Commerce', icon: 'Money', count: colleges.filter(c => c.stream === 'Commerce').length, subs: 'B.Com' },
    { name: 'Arts', icon: 'Paint', count: colleges.filter(c => c.stream === 'Arts').length, subs: 'BA' },
    { name: 'Medical', icon: 'Stethoscope', count: colleges.filter(c => c.stream === 'Medical').length, subs: 'MBBS' },
    { name: 'Law', icon: 'Balance', count: colleges.filter(c => c.stream === 'Law').length, subs: 'LLB' },
    { name: 'Science', icon: 'Microscope', count: colleges.filter(c => c.stream === 'Science').length, subs: 'B.Sc' }
  ];

  // FILTERED COLLEGES
  const filteredColleges = colleges.filter(c =>
    (c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (!filterStream || c.stream === filterStream)
  );

  const handleStreamClick = (stream) => {
    setFilterStream(stream);
    window.location.hash = stream.toLowerCase();
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* HERO SECTION */}
      <div
        className="hero-section"
        style={{
          position: 'relative',
          height: '500px',
          backgroundImage: `url(${images[currentImageIndex]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: '12px',
          overflow: 'hidden',
          margin: '20px'
        }}
      >
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)'
 
        }}></div>
        <div style={{ position: 'relative', zIndex: 2, padding: '40px', color: 'white' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
            Find Over 25,000 Colleges in India
          </h1>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="Search for colleges, exams, courses..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{
                flex: 1,
                padding: '15px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '1.1rem'
              }}
            />
            <button style={{
              padding: '15px 30px',
              background: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold'
            }}>Search</button>
          </div>
          <button style={{
            padding: '12px 25px',
            background: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            marginRight: '15px'
          }}>Need Counselling</button>

          {/* MARQUEE */}
          <div style={{
            marginTop: '20px',
            padding: '10px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '8px',
            overflow: 'hidden'
          }}>
            <div style={{
              display: 'flex',
              animation: 'marquee 20s linear infinite',
              whiteSpace: 'nowrap'
            }}>
              {news.concat(news).map((item, i) => (
                <span key={i} style={{
                  marginRight: '40px',
                  fontWeight: 'bold',
                  fontSize: '1.1rem'
                }}>
                  {item.title}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '10px', textAlign: 'center', fontSize: '0.9rem' }}>
            {currentImageIndex + 1} / {images.length}
          </div>
        </div>
      </div>

      {/* STUDY GOAL SECTION */}
      <section style={{ padding: '40px 20px', background: '#f8f9fa' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '2rem' }}>
          Select Your Study Goal
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          {streams.map(stream => (
            <div
              key={stream.name}
              onClick={() => handleStreamClick(stream.name)}
              style={{
                background: 'white',
                padding: '20px',
                borderRadius: '12px',
                textAlign: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{stream.icon}</div>
              <h3 style={{ margin: '10px 0', fontSize: '1.2rem' }}>{stream.name}</h3>
              <p style={{ color: '#007bff', fontWeight: 'bold' }}>{stream.count} Colleges</p>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>{stream.subs}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FILTERS */}
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search by name or location"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ flex: 1, minWidth: '250px', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
        />
        <select
          value={filterStream}
          onChange={e => setFilterStream(e.target.value)}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd', minWidth: '200px' }}
        >
          <option value="">All Streams</option>
          {streams.map(s => (
            <option key={s.name} value={s.name}>{s.name} ({s.count})</option>
          ))}
        </select>
      </div>

      {/* COLLEGE LIST */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        {filteredColleges.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
            <h3>No colleges found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
            {filteredColleges.map(college => (
              <div
                key={college._id}
                style={{
                  border: '1px solid #eee',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  background: 'white'
                }}
              >
                <img
                  src={college.image || 'https://via.placeholder.com/300x180?text=No+Image'}
                  alt={college.name}
                  style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x180?text=No+Image';
                  }}
                />
                <div style={{ padding: '15px' }}>
                  <span style={{
                    display: 'inline-block',
                    padding: '4px 10px',
                    background: getStreamColor(college.stream),
                    color: 'white',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    marginBottom: '10px'
                  }}>
                    {college.stream}
                  </span>
                  <h3 style={{ margin: '10px 0', fontSize: '1.3rem' }}>{college.name}</h3>
                  <p style={{ color: '#555', margin: '5px 0' }}>Location: {college.location}</p>
                  <p style={{ color: '#555', margin: '5px 0' }}>Fees: {college.fees}</p>
                  <div style={{ margin: '10px 0', color: '#f39c12' }}>
                    {'Star'.repeat(college.rating || 0)}{'Unfilled Star'.repeat(5 - (college.rating || 0))}
                  </div>
                  <Link to={`/college/${college._id}`}>
                    <button style={{
                      width: '100%',
                      padding: '12px',
                      background: '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}>
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MARQUEE CSS */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

// HELPER: Stream Color
function getStreamColor(stream) {
  const colors = {
    Engineering: '#007bff',
    Medical: '#dc3545',
    Law: '#28a745',
    Management: '#ffc107',
    Commerce: '#17a2b8',
    Arts: '#6f42c1',
    Science: '#fd7e14'
  };
  return colors[stream] || '#6c757d';
}

export default CollegeList;