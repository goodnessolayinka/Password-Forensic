// CYBERPSYCH - Password Forensic Auditor v2.7
// Advanced forensic analysis engine with real-time evaluation

class PasswordForensicAnalyzer {
    constructor() {
        this.initializeElements();
        this.generateSessionId();
        this.setupEventListeners();
    }

    initializeElements() {
        this.passwordInput = document.getElementById('passwordInput');
        this.toggleBtn = document.getElementById('toggleBtn');
        this.charCount = document.getElementById('charCount');
        this.entropyCount = document.getElementById('entropyCount');
        this.strengthScore = document.getElementById('strengthScore');
        this.strengthLabel = document.getElementById('strengthLabel');
        this.strengthText = document.getElementById('strengthText');
        this.progressBar = document.getElementById('progressBar');
        this.vulnerabilitiesList = document.getElementById('vulnerabilitiesList');
        this.recommendationsList = document.getElementById('recommendationsList');
        this.crackTime = document.getElementById('crackTime');

        // Metric elements
        this.lengthValue = document.getElementById('lengthValue');
        this.uppercaseValue = document.getElementById('uppercaseValue');
        this.lowercaseValue = document.getElementById('lowercaseValue');
        this.numbersValue = document.getElementById('numbersValue');
        this.specialValue = document.getElementById('specialValue');

        this.lengthBar = document.getElementById('lengthBar');
        this.uppercaseBar = document.getElementById('uppercaseBar');
        this.lowercaseBar = document.getElementById('lowercaseBar');
        this.numbersBar = document.getElementById('numbersBar');
        this.specialBar = document.getElementById('specialBar');
    }

    generateSessionId() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let sessionId = '';
        for (let i = 0; i < 16; i++) {
            sessionId += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        document.getElementById('sessionId').textContent = sessionId;
    }

    setupEventListeners() {
        this.passwordInput.addEventListener('input', () => this.analyzePassword());
        this.toggleBtn.addEventListener('click', () => this.togglePasswordVisibility());
    }

    togglePasswordVisibility() {
        const type = this.passwordInput.type === 'password' ? 'text' : 'password';
        this.passwordInput.type = type;
    }

    analyzePassword() {
        const password = this.passwordInput.value;
        
        if (password.length === 0) {
            this.resetDisplay();
            return;
        }

        const analysis = this.performForensicAnalysis(password);
        this.displayResults(analysis);
    }

    performForensicAnalysis(password) {
        return {
            length: password.length,
            uppercase: this.countUppercase(password),
            lowercase: this.countLowercase(password),
            numbers: this.countNumbers(password),
            special: this.countSpecialChars(password),
            entropy: this.calculateEntropy(password),
            vulnerabilities: this.detectVulnerabilities(password),
            score: this.calculateScore(password),
            crackTime: this.estimateCrackTime(password)
        };
    }

    countUppercase(password) {
        return (password.match(/[A-Z]/g) || []).length;
    }

    countLowercase(password) {
        return (password.match(/[a-z]/g) || []).length;
    }

    countNumbers(password) {
        return (password.match(/[0-9]/g) || []).length;
    }

    countSpecialChars(password) {
        return (password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g) || []).length;
    }

    calculateEntropy(password) {
        let charSpace = 0;
        if (/[a-z]/.test(password)) charSpace += 26;
        if (/[A-Z]/.test(password)) charSpace += 26;
        if (/[0-9]/.test(password)) charSpace += 10;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) charSpace += 32;

        const entropy = password.length * Math.log2(charSpace);
        return entropy;
    }

    detectVulnerabilities(password) {
        const vulnerabilities = [];

        // Check for sequential characters
        if (/abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz/i.test(password)) {
            vulnerabilities.push({ type: 'warning', message: '⚠️ Sequential characters detected (e.g., abc, xyz)' });
        }

        // Check for keyboard patterns
        if (/qwerty|asdf|zxcv|qazwsx|1qaz|2wsx/i.test(password)) {
            vulnerabilities.push({ type: 'warning', message: '⚠️ Keyboard pattern detected (qwerty, asdf, etc.)' });
        }

        // Check for repeated characters
        if (/(.)\1{2,}/.test(password)) {
            vulnerabilities.push({ type: 'warning', message: '⚠️ Repeated characters found (aaa, 111, etc.)' });
        }

        // Check for common passwords
        const commonPasswords = ['password', 'admin', 'letmein', 'welcome', 'monkey', 'dragon', 'master', 'sunshine'];
        if (commonPasswords.some(pwd => password.toLowerCase().includes(pwd))) {
            vulnerabilities.push({ type: 'danger', message: '🚨 Contains common password word' });
        }

        // Check for common names
        const commonNames = ['john', 'jane', 'michael', 'smith', 'alex', 'robert'];
        if (commonNames.some(name => password.toLowerCase().includes(name))) {
            vulnerabilities.push({ type: 'warning', message: '⚠️ Contains common name' });
        }

        // Check for dates
        if (/19\d{2}|20\d{2}|\d{2}-\d{2}-\d{4}|\d{4}-\d{2}-\d{2}/.test(password)) {
            vulnerabilities.push({ type: 'warning', message: '⚠️ Date pattern detected (may be birthdate)' });
        }

        // Check for too short password
        if (password.length < 8) {
            vulnerabilities.push({ type: 'danger', message: '🚨 Password too short (minimum 12 recommended)' });
        }

        // Check for insufficient variety
        let charTypes = 0;
        if (/[a-z]/.test(password)) charTypes++;
        if (/[A-Z]/.test(password)) charTypes++;
        if (/[0-9]/.test(password)) charTypes++;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) charTypes++;

        if (charTypes < 3) {
            vulnerabilities.push({ type: 'warning', message: '⚠️ Insufficient character variety' });
        }

        if (vulnerabilities.length === 0) {
            vulnerabilities.push({ type: 'success', message: '✅ No major vulnerabilities detected' });
        }

        return vulnerabilities;
    }

    calculateScore(password) {
        let score = 0;
        const length = password.length;
        const entropy = this.calculateEntropy(password);
        const uppercase = this.countUppercase(password);
        const lowercase = this.countLowercase(password);
        const numbers = this.countNumbers(password);
        const special = this.countSpecialChars(password);

        // Length scoring (max 20)
        if (length >= 8) score += 5;
        if (length >= 12) score += 5;
        if (length >= 16) score += 5;
        if (length >= 20) score += 5;

        // Character variety (max 30)
        if (uppercase > 0) score += 7.5;
        if (lowercase > 0) score += 7.5;
        if (numbers > 0) score += 7.5;
        if (special > 0) score += 7.5;

        // Entropy scoring (max 30)
        if (entropy >= 40) score += 10;
        if (entropy >= 60) score += 10;
        if (entropy >= 80) score += 10;

        // Vulnerability penalty
        const vulnerabilities = this.detectVulnerabilities(password);
        const criticalVulns = vulnerabilities.filter(v => v.type === 'danger').length;
        score -= criticalVulns * 15;

        // Ensure score stays within bounds
        return Math.min(Math.max(score, 0), 100);
    }

    estimateCrackTime(password) {
        const entropy = this.calculateEntropy(password);
        const possibleCombinations = Math.pow(2, entropy);
        const guessesPerSecond = 1e9; // 1 billion GPU attempts per second
        const secondsToGuess = possibleCombinations / guessesPerSecond / 2; // Average is half of total

        if (secondsToGuess < 1) return '< 1 second';
        if (secondsToGuess < 60) return `${Math.round(secondsToGuess)} seconds`;
        if (secondsToGuess < 3600) return `${Math.round(secondsToGuess / 60)} minutes`;
        if (secondsToGuess < 86400) return `${Math.round(secondsToGuess / 3600)} hours`;
        if (secondsToGuess < 2592000) return `${Math.round(secondsToGuess / 86400)} days`;
        if (secondsToGuess < 31536000) return `${Math.round(secondsToGuess / 2592000)} months`;
        return `${Math.round(secondsToGuess / 31536000)} years`;
    }

    displayResults(analysis) {
        // Update character count
        this.charCount.textContent = analysis.length;
        this.entropyCount.textContent = analysis.entropy.toFixed(2);

        // Update strength score and label
        this.strengthScore.textContent = Math.round(analysis.score);
        this.progressBar.style.width = analysis.score + '%';

        const { label, text } = this.getStrengthLabel(analysis.score);
        this.strengthLabel.textContent = label;
        this.strengthText.textContent = text;
        this.strengthLabel.style.color = this.getStrengthColor(analysis.score);

        // Update metrics
        this.updateMetric(this.lengthValue, this.lengthBar, analysis.length, 20);
        this.updateMetric(this.uppercaseValue, this.uppercaseBar, analysis.uppercase, 5);
        this.updateMetric(this.lowercaseValue, this.lowercaseBar, analysis.lowercase, 10);
        this.updateMetric(this.numbersValue, this.numbersBar, analysis.numbers, 5);
        this.updateMetric(this.specialValue, this.specialBar, analysis.special, 5);

        // Update vulnerabilities
        this.displayVulnerabilities(analysis.vulnerabilities);

        // Update crack time
        this.crackTime.textContent = analysis.crackTime;

        // Update recommendations
        this.displayRecommendations(analysis);
    }

    updateMetric(valueElement, barElement, value, maxValue) {
        valueElement.textContent = value;
        const percentage = Math.min((value / maxValue) * 100, 100);
        barElement.style.width = percentage + '%';
    }

    getStrengthLabel(score) {
        if (score >= 90) return { label: 'EXCELLENT', text: 'Extremely strong password' };
        if (score >= 75) return { label: 'STRONG', text: 'Very secure password' };
        if (score >= 60) return { label: 'GOOD', text: 'Reasonably secure password' };
        if (score >= 40) return { label: 'FAIR', text: 'Moderate security' };
        if (score >= 25) return { label: 'WEAK', text: 'Poor security - improve it' };
        return { label: 'VERY WEAK', text: 'Critical security issue' };
    }

    getStrengthColor(score) {
        if (score >= 90) return '#00ff41';
        if (score >= 75) return '#00ff41';
        if (score >= 60) return '#ffeb3b';
        if (score >= 40) return '#ffa500';
        return '#ff1744';
    }

    displayVulnerabilities(vulnerabilities) {
        this.vulnerabilitiesList.innerHTML = '';
        vulnerabilities.forEach(vuln => {
            const div = document.createElement('div');
            div.className = `vulnerability-item ${vuln.type}`;
            div.textContent = vuln.message;
            this.vulnerabilitiesList.appendChild(div);
        });
    }

    displayRecommendations(analysis) {
        this.recommendationsList.innerHTML = '';
        const recommendations = [];

        if (analysis.length < 12) {
            recommendations.push('🔹 Increase password length to at least 12 characters');
        }
        if (analysis.uppercase === 0) {
            recommendations.push('🔹 Add uppercase letters (A-Z) to increase entropy');
        }
        if (analysis.numbers === 0) {
            recommendations.push('🔹 Add numbers (0-9) for better security');
        }
        if (analysis.special === 0) {
            recommendations.push('🔹 Add special characters (!@#$%^&*) for maximum security');
        }
        if (analysis.entropy < 60) {
            recommendations.push('🔹 Increase entropy by using more character variety');
        }

        if (recommendations.length === 0) {
            recommendations.push('✅ Your password is well-optimized! Keep it safe.');
        }

        recommendations.forEach(rec => {
            const div = document.createElement('div');
            div.className = 'recommendation-item';
            div.textContent = rec;
            this.recommendationsList.appendChild(div);
        });
    }

    resetDisplay() {
        this.charCount.textContent = '0';
        this.entropyCount.textContent = '0.00';
        this.strengthScore.textContent = '0';
        this.strengthLabel.textContent = 'UNKNOWN';
        this.strengthText.textContent = 'Enter a password to analyze';
        this.progressBar.style.width = '0%';
        
        this.vulnerabilitiesList.innerHTML = '<span class="placeholder">Awaiting input...</span>';
        this.recommendationsList.innerHTML = '<span class="placeholder">Recommendations will appear here</span>';
        this.crackTime.textContent = '∞';

        // Reset metric bars
        [this.lengthBar, this.uppercaseBar, this.lowercaseBar, this.numbersBar, this.specialBar].forEach(bar => {
            bar.style.width = '0%';
        });
        [this.lengthValue, this.uppercaseValue, this.lowercaseValue, this.numbersValue, this.specialValue].forEach(val => {
            val.textContent = '0';
        });
    }
}

// Initialize the analyzer when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PasswordForensicAnalyzer();
});