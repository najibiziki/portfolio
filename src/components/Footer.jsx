const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm md:text-base tracking-wide">
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">Najib Iziki</span>. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
