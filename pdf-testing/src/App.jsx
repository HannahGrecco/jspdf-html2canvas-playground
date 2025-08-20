import React, { useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import  html2canvas  from 'html2canvas';
import { jsPDF } from 'jspdf';

function App() {
  const [images, setImages] = useState([]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map((file) => URL.createObjectURL(file));
    setImages(imageUrls);
  };

  const handleDownloadPDF = async () => {
    const pdf = new jsPDF();

    for (let i = 0; i < images.length; i++) {
      const canvas = await html2canvas(document.querySelector(`#img-${i}`));
      const imgData = canvas.toDataURL('image/png');

      if (i !== 0) {
        pdf.addPage();
      }

      pdf.addImage(imgData, 'PNG', 10, 10, 210, 297); 
    }

    pdf.save("result.pdf");
  };

  return (
    <div className='container py-5'>
      <h1 className='text-center mb-4'>Export your images</h1>

      <input
        type="file"
        accept='image/*'
        multiple
        onChange={handleImageUpload}
        className='form-control mb-4'
      />

      <div className='row justify-content-center'>
        {images.map((src, index) => (
          <div className='col-md-4 mb-3 d-flex justify-content-center' key={index}>
            <img
              id={`img-${index}`}
              src={src}
              className='img-thumbnail'
              style={{ maxWidth: '100%', height: 'auto' }}
              alt={`Uploaded ${index}`}
            />
          </div>
        ))}
      </div>

      {images.length > 0 && (
        <div className='text-center'>
          <button onClick={handleDownloadPDF} className='btn btn-primary mt-3'>
            Download as PDF
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
