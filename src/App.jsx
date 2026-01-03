import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ApplicationForm from './components/ApplicationForm';
import backgroundImage from './assets/images/background.jpg';

function App() {
  return (
    <div 
      className="flex flex-col min-h-screen relative"
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-white bg-opacity-60 z-0"></div>
      
      {/* Content with relative positioning */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8" style={{ backgroundImage: `url(${backgroundImage})`, 
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundAttachment: 'fixed',
              backgroundColor: 'rgba(255, 255, 255, 0.6)',}}>
          <ApplicationForm />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
