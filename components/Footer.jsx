function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Branding */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              SmartHome Solutions
            </h2>
            <p className="mt-2 text-gray-400">
              Slimme oplossingen voor een comfortabel en efficiënt huis.
            </p>
          </div>

          {/* Navigatie */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div>
              <h3 className="font-semibold mb-2">Producten</h3>
              <ul className="space-y-1">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Smart Lights
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Beveiliging
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Energiebeheer
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Over Ons</h3>
              <ul className="space-y-1">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Projecten
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact / Socials */}
          <div>
            <h3 className="font-semibold mb-2">Contact</h3>
            <p className="text-gray-400">info@smarthome.com</p>
            <p className="text-gray-400">+31 6 1234 5678</p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="hover:text-white transition-colors">
                🌐
              </a>
              <a href="#" className="hover:text-white transition-colors">
                📘
              </a>
              <a href="#" className="hover:text-white transition-colors">
                🐦
              </a>
              <a href="#" className="hover:text-white transition-colors">
                📸
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} SmartHome Solutions. Alle rechten
          voorbehouden.
        </div>
      </div>
    </footer>
  );
}
export default Footer;
