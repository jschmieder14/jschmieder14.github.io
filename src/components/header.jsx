import ExportPDF from "./exportPDF.jsx";

function Header() {
  return (
    <header style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '1rem 2rem',
      background: '#f8f9fa',
      borderBottom: '1px solid #dee2e6'
    }}>
      <h1 style={{ margin: 0, fontSize: '2rem', color: '#333' }}>
        Jacob Schmieder
      </h1>
      <ExportPDF />
    </header>
  );
}

export default Header;