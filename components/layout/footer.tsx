export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-surface px-20 py-10 flex justify-between items-center border-t border-gray-200">
      <span className="font-heading text-lg font-bold text-brand-primary">WAVES MVMNT</span>
      <p className="text-muted text-sm">&copy; {currentYear} Waves MVMNT. All rights reserved.</p>
    </footer>
  );
}
