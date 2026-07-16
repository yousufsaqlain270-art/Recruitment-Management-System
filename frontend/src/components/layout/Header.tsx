function Header() {
  return (
    <header className="bg-white shadow px-8 py-4 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold">
          Dashboard
        </h2>

        <p className="text-gray-500">
          Welcome back!
        </p>
      </div>

      <div className="font-medium">
        Sameer
      </div>
    </header>
  );
}

export default Header;