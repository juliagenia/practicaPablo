import Header from './assets/components/Header'
import './App.css'
import Footer from './assets/components/footer'
import Main from './assets/components/main';


function App() {

  return (
    
    <div className="flex flex-col min-h-screen">
      <Header />
      <Main className="flex flex-1"/>
      <Footer />
    </div>
  );
}

export default App;
