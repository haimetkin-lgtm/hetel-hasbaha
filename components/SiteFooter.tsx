// הערת קניין רוחני בתחתית כל עמוד (אותו נוסח כמו ב-insure.co.il)
export default function SiteFooter() {
  return (
    <footer className="print:hidden w-full bg-gray-900 text-gray-100 border-t-4 border-amber-500 px-6 py-6 text-center text-sm leading-relaxed">
      <p className="text-base font-extrabold text-amber-400 mb-2">© קניין רוחני (IP) מוגן</p>
      <p className="max-w-3xl mx-auto font-semibold">
        © כל זכויות היוצרים והקניין הרוחני (IP) בפלטפורמה זו, במבנה שלה, בלוגיקה ובדרך פעולתה, ככל שהן מוגנות בדין, שמורות לחיים אטקין ו/או לבית שמאי®. העתקה, שיבוט, חיקוי או גזירה שלהן ללא הרשאה בכתב עשויים להוות נטילה שלא כדין והפרת זכויות קניין רוחני, וניתן לנקוט בגינם הליכים לפי הדין. השימוש באתר מהווה הכרה בזכויות אלה.
      </p>
      <p className="mt-2">
        <a href="/hetel-hasbaha/terms/" className="underline font-semibold text-white">תנאי שימוש</a>
      </p>
    </footer>
  );
}
