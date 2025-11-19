import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [showReport, setShowReport] = useState(false);

  const generateReport = () => {
    setShowReport(true);
  };

  const reportContent = `
                                DETALLE DE COMISIONES
                              ========================    
                            DEL 01/11/2025 AL 07/11/2025
EXPRESADO EN BOLIVIANOS
--------------------------------------------------------------------------------------------
CODIGO                                          NRO TOTAL      GASTOS              TOTAL
CLIENTE    NOMBRE CLIENTE                       FAC COMISION   DESPACHO    OTROS   FACTURADO
--------------------------------------------------------------------------------------------
1102030041 DROGUERIA INTI S.A.                  8   13,557.00  5,230.00    980.00  19,767.00
1102030046 BOLIVIAN FOOD S.A.                   1    1,563.00    785.00    476.20   2,824.20
1102030059 INDUSTRIAS DE ACEITE S.A.            22  28,600.00            9,786.64  38,386.64
1102030084 INDUSTRIA Y COMERCIO ALICONSUMO S.A. 7    7,546.00              538.49   8,084.49
--------------------------------------------------------------------------------------------
                           TOTAL BOLIVIANOS     38  51,266.00  6,015.00 11,781.33  69,062.33
============================================================================================`;

  return (
    <div className="app">
      <h1>Generador de Reporte </h1>
      
      <div className="button-container">
        <button onClick={generateReport} className="generate-btn">
          Generar PDF
        </button>
      </div>

      {showReport && (
        <div className="report-container">
          {/* Imagen del logo */}
          <div className="logo-container">
            <img 
              src="/images/andes-srl.png" 
              alt="ANDES S.R.L" 
              className="company-logo"
            />
          </div>
          
          <pre className="report-content">{reportContent}</pre>
          
          <div className="button-container">
            <button 
              onClick={() => window.print()} 
              className="print-btn"
            >
              Imprimir Reporte
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;