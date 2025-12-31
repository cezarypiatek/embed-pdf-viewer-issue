import React from 'react';
import logo from './logo.svg';
import './App.css';
import {NewPdfPreviewDialog} from "./NewPdfPreviewDialog";

function App() {
    return (
        <NewPdfPreviewDialog previewUrl={"https://localhost:7175/api/FileStore?FileId=eaed9b5b-098a-4985-883d-fab1bff8ba89"} onClose={()=>{}}  />
    )
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
