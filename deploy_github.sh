#!/bin/bash
cd "$(dirname "$0")" || exit 1
echo "🚀 تجهيز رفع منصة Sec+ & GRC Executive Academy على GitHub Pages..."
if [ ! -d ".git" ]; then
  git init
  git branch -M main
fi
./scan_books.sh
git add -A
git commit -m "Update Sec+ & GRC Executive Academy" 2>/dev/null || echo "لا توجد تغييرات جديدة للحفظ."
if ! git remote get-url origin >/dev/null 2>&1; then
  echo ""
  echo "📌 لربط مستودع GitHub لأول مرة:"
  echo "1) أنشئ مستودعاً جديداً (Repository) على github.com باسم مثلاً: secplus-grc-academy"
  echo "2) انسخ رابطه ثم شغّل هذين السطرين:"
  echo "   git remote add origin https://github.com/USERNAME/secplus-grc-academy.git"
  echo "   git push -u origin main"
  echo "3) من إعدادات المستودع: Settings -> Pages -> Branch: main -> Save"
  echo "   وخلال دقيقة بيفتح موقعك على جوالك من أي مكان!"
else
  git push -u origin main
  echo "✅ تم الرفع على GitHub بنجاح! سيُحدّث رابط GitHub Pages خلال دقيقة."
fi
