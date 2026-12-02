#!/bin/zsh
cd "$(dirname "$0")"
IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo "localhost")
echo "=================================================="
echo " 📱 افتح هذا الرابط في Safari على جوالك (نفس الواي فاي):"
echo "    http://${IP}:8080"
echo "=================================================="
echo " لإيقاف التشغيل اضغط Control + C"
/usr/bin/python3 -m http.server 8080 2>/dev/null || php -S 0.0.0.0:8080
