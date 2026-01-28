let compressedData = '';
let currentTab = 'css';
let originalContent = '';

const tabConfig = {
    css: {
        title: '💅 Votre code CSS :',
        placeholder: 'body {\n  background: #fff;\n  color: #333;\n}',
        integration: true
    },
    js: {
        title: '⚡ Votre code JavaScript :',
        placeholder: 'function hello() {\n  console.log("Hello World!");\n}',
        integration: true
    },
    html: {
        title: '🌐 Votre code HTML :',
        placeholder: '<div class="container">\n  <h1>Hello</h1>\n</div>',
        integration: false,
        selfExtract: true
    },
    json: {
        title: '📋 Votre JSON :',
        placeholder: '{\n  "name": "Example",\n  "version": "1.0"\n}',
        integration: false
    },
    text: {
        title: '📝 Votre texte :',
        placeholder: 'Collez n\'importe quel texte ici...',
        integration: false
    }
};

function switchTab(tab) {
    currentTab = tab;
    
    document.querySelectorAll('.tabs__item').forEach(t => {
        t.classList.remove('tabs__item--active');
        t.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('tab-content--active'));
    
    event.target.classList.add('tabs__item--active');
    event.target.setAttribute('aria-selected', 'true');
    document.getElementById('tab-' + tab).classList.add('tab-content--active');
    
    document.getElementById('input-title').textContent = tabConfig[tab].title;
    document.getElementById('input').placeholder = tabConfig[tab].placeholder;
}

function updateCharCount() {
    const input = document.getElementById('input');
    const count = input.value.length;
    document.getElementById('char-count').textContent = `${count.toLocaleString()} caractères`;
}

function compress() {
    const input = document.getElementById('input');
    const text = input.value.trim();
    
    if (!text) {
        alert('⚠️ Veuillez d\'abord coller votre code !');
        return;
    }
    
    originalContent = text;
    compressedData = LZString.compressToBase64(text);
    
    const original = text.length;
    const compressed = compressedData.length;
    const savings = 100 - ((compressed / original) * 100);
    const ratio = (original / compressed).toFixed(2);
    
    document.getElementById('original-size').textContent = `${original.toLocaleString()}`;
    document.getElementById('compressed-size').textContent = `${compressed.toLocaleString()}`;
    document.getElementById('savings').textContent = `${savings.toFixed(1)}%`;
    document.getElementById('ratio').textContent = `${ratio}:1`;
    document.getElementById('stats').style.display = 'block';
    
    document.getElementById('compressed-output').textContent = compressedData;
    
    // Code d'intégration spécifique
    if (tabConfig[currentTab].integration) {
        const tagType = currentTab === 'css' ? 'style' : 'script';
        const integrationCode = `<script src="https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.5.0/lz-string.min.js"><\/script>
<script>
  const compressed = "${compressedData}";
  const code = LZString.decompressFromBase64(compressed);
  const ${tagType} = document.createElement('${tagType}');
  ${tagType}.textContent = code;
  document.head.appendChild(${tagType});
<\/script>`;
        
        document.getElementById('integration-output').textContent = integrationCode;
        document.getElementById('integration-section').style.display = 'block';
    } else {
        document.getElementById('integration-section').style.display = 'none';
    }

    // HTML Auto-décompressant
    if (tabConfig[currentTab].selfExtract) {
        const selfExtractCode = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Auto-Décompressée</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.5.0/lz-string.min.js"><\/script>
</head>
<body>
    <script>
        // Contenu HTML compressé
        const compressedHTML = "${compressedData}";
        
        // Décompression et affichage
        const html = LZString.decompressFromBase64(compressedHTML);
        document.open();
        document.write(html);
        document.close();
    <\/script>
</body>
</html>`;
        
        document.getElementById('self-extract-output').textContent = selfExtractCode;
        document.getElementById('html-self-extract').style.display = 'block';
    } else {
        document.getElementById('html-self-extract').style.display = 'none';
    }
    
    // Code de décompression JS
    const decompressionCode = `// Inclure lz-string: npm install lz-string
const LZString = require('lz-string');

const compressed = "${compressedData}";
const decompressed = LZString.decompressFromBase64(compressed);
console.log(decompressed);`;
    
    document.getElementById('decompression-output').textContent = decompressionCode;
    document.getElementById('output-sections').style.display = 'block';
    
    input.value = '✅ Compression réussie ! Faites défiler vers le bas.';
    setTimeout(() => {
        input.value = originalContent;
    }, 2000);
    
    document.getElementById('output-sections').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function decompress() {
    const input = document.getElementById('input');
    const compressed = input.value.trim();
    
    if (!compressed) {
        alert('⚠️ Veuillez coller un texte compressé !');
        return;
    }
    
    try {
        const decompressed = LZString.decompressFromBase64(compressed);
        if (!decompressed) {
            throw new Error('Décompression échouée');
        }
        input.value = decompressed;
        updateCharCount();
        
        document.getElementById('stats').style.display = 'none';
        document.getElementById('output-sections').style.display = 'none';
        
        alert('✅ Décompression réussie !');
    } catch(e) {
        alert('❌ Erreur : Le texte n\'est pas valide. Assurez-vous d\'avoir copié la version compressée complète.');
    }
}

function beautify() {
    const input = document.getElementById('input');
    const text = input.value.trim();
    
    if (!text) {
        alert('⚠️ Rien à formater !');
        return;
    }
    
    try {
        if (currentTab === 'json') {
            const parsed = JSON.parse(text);
            input.value = JSON.stringify(parsed, null, 2);
        } else if (currentTab === 'css') {
            let formatted = text.replace(/\s*{\s*/g, ' {\n  ')
                               .replace(/\s*}\s*/g, '\n}\n')
                               .replace(/;\s*/g, ';\n  ')
                               .replace(/\n\s*\n/g, '\n');
            input.value = formatted;
        } else {
            alert('ℹ️ Le formatage automatique n\'est disponible que pour JSON et CSS.');
            return;
        }
        updateCharCount();
        alert('✅ Code formaté !');
    } catch(e) {
        alert('❌ Erreur de formatage. Vérifiez la syntaxe.');
    }
}

function clearAll() {
    if (document.getElementById('input').value && !confirm('Êtes-vous sûr de vouloir tout effacer ?')) {
        return;
    }
    document.getElementById('input').value = '';
    document.getElementById('stats').style.display = 'none';
    document.getElementById('output-sections').style.display = 'none';
    compressedData = '';
    originalContent = '';
    updateCharCount();
}

function copyCompressed() {
    copyToClipboard(document.getElementById('compressed-output').textContent, event.target);
}

function copyIntegration() {
    copyToClipboard(document.getElementById('integration-output').textContent, event.target);
}

function copySelfExtract() {
    copyToClipboard(document.getElementById('self-extract-output').textContent, event.target);
}

function copyDecompression() {
    copyToClipboard(document.getElementById('decompression-output').textContent, event.target);
}

function copyToClipboard(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.textContent;
        btn.textContent = '✅ Copié !';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    });
}

function downloadCompressed() {
    const blob = new Blob([compressedData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `compressed-${currentTab}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

function downloadSelfExtract() {
    const content = document.getElementById('self-extract-output').textContent;
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `auto-extract-${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);
}

function loadFile() {
    const fileInput = document.getElementById('file-upload');
    const file = fileInput.files[0];
    
    if (!file) return;
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const content = e.target.result;
        const input = document.getElementById('input');
        input.value = content;
        updateCharCount();
        
        // Détecter automatiquement si c'est un fichier compressé
        const isCompressed = detectIfCompressed(content);
        
        if (isCompressed) {
            const confirmDecompress = confirm(
                '🔍 Ce fichier semble être compressé.\n\n' +
                'Voulez-vous le décompresser automatiquement ?'
            );
            
            if (confirmDecompress) {
                setTimeout(() => {
                    decompress();
                }, 100);
            }
        } else {
            // Détecter le type de fichier et changer d'onglet
            const extension = file.name.split('.').pop().toLowerCase();
            const tabMap = {
                'css': 'css',
                'js': 'js',
                'html': 'html',
                'json': 'json'
            };
            
            if (tabMap[extension] && tabMap[extension] !== currentTab) {
                const tab = document.querySelector(`[onclick="switchTab('${tabMap[extension]}')"]`);
                if (tab) {
                    tab.click();
                }
            }
            
            alert(`✅ Fichier "${file.name}" chargé avec succès !\n${content.length.toLocaleString()} caractères`);
        }
        
        // Réinitialiser l'input file pour permettre de recharger le même fichier
        fileInput.value = '';
    };
    
    reader.onerror = function() {
        alert('❌ Erreur lors de la lecture du fichier');
    };
    
    reader.readAsText(file);
}

function detectIfCompressed(text) {
    // Un texte compressé avec LZString contient généralement des caractères base64
    // et a un ratio caractères/lignes très élevé
    const lines = text.split('\n');
    const avgLineLength = text.length / lines.length;
    
    // Si ligne unique très longue avec caractères base64, probablement compressé
    if (lines.length < 3 && avgLineLength > 100 && /^[A-Za-z0-9+/=]+$/.test(text.trim())) {
        return true;
    }
    
    return false;
}

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', function() {
    updateCharCount();
});