export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-surface px-20 py-10 flex justify-between items-center border-t border-gray-200">
      <span className="font-heading text-lg font-bold text-brand-primary">FAISAL STORE</span>
      <p className="text-muted text-sm">&copy; {currentYear} FAISAL STORE. All rights reserved.</p>
    </footer>
  );
}
