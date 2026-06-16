const express = require('express');
const app = express();
const PORT = 3000;

// 静的ファイル（HTML/JS）を公開
app.use(express.static('public'));

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});