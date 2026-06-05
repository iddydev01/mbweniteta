/**
 * Mbweniteta High School - Client-Side Security Mitigations
 * Note: These are helper scripts. Complete protection requires server-side security.
 */

(function() {
    'use strict';

    // 1. Force HTTPS (Enforces encrypted connections)
    // If the user visits using "http://", they are automatically redirected to "https://"
    if (window.location.protocol === 'http:' && 
        window.location.hostname !== 'localhost' && 
        window.location.hostname !== '127.0.0.1') {
        window.location.href = window.location.href.replace('http:', 'https:');
    }

    // 2. Anti-Frame Busting (Mitigates Clickjacking)
    // Prevents malicious sites from hiding your website inside an invisible iframe to steal clicks.
    if (window.self !== window.top) {
        try {
            if (window.top.location.host !== window.self.location.host) {
                window.top.location = window.self.location;
            }
        } catch (e) {
            // If cross-origin restrictions block reading the top host, force redirection anyway
            window.top.location = window.self.location;
        }
    }

    // 3. Global Input Sanitization Helper (Mitigates Cross-Site Scripting - XSS)
    // Strips out HTML tags from user-entered text to prevent script injection attempts.
    window.cleanInput = function(rawString) {
        if (typeof rawString !== 'string') return '';
        const tempDiv = document.createElement('div');
        tempDiv.textContent = rawString;
        // Escape standard characters
        return tempDiv.innerHTML
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;')
            .replace(/\//g, '&#x2F;');
    };

    // 4. Developer Tools Console Warning (Mitigates Self-XSS / Social Engineering)
    // Warns users against pasting malicious code into the browser console (a common scam to steal credentials).
    console.log(
        "%cSTOP!",
        "color: #c53030; font-size: 40px; font-weight: bold; -webkit-text-stroke: 1px black;"
    );
    console.log(
        "%cThis console is a browser feature intended for web developers. If someone told you to copy-paste code here to 'hack' the school portal or bypass security, it is a scam designed to steal your password and account access.",
        "color: #2d3748; font-size: 14px; font-family: sans-serif; line-height: 1.5;"
    );
})();