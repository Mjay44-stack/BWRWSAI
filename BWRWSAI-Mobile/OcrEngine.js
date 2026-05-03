export const TesseractHtml = `
<!DOCTYPE html>
<html>
<head>
    <script src="https://unpkg.com/tesseract.js@v2.1.0/dist/tesseract.min.js"></script>
</head>
<body>
    <script>
        document.addEventListener('message', function(e) {
            const { imageUri } = JSON.parse(e.data);
            
            // Start OCR process
            Tesseract.recognize(imageUri, 'eng', {
                // Limit to digits to match water meter format
                tessedit_char_whitelist: '0123456789.' 
            }).then(({ data: { text } }) => {
                // Send result back to React Native
                window.ReactNativeWebView.postMessage(JSON.stringify({ text: text.trim() }));
            }).catch(err => {
                window.ReactNativeWebView.postMessage(JSON.stringify({ error: err.message }));
            });
        });
    </script>
</body>
</html>
`;