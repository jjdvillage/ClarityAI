export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-10 text-sm text-gray-600 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} ClarityAI. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#pricing" className="hover:underline">Pricing</a>
          <a href="#faq" className="hover:underline">FAQ</a>
          <a href="mailto:hello@example.com" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  );
}