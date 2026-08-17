export function Header() {
  return (
    <header className="border-b border-nova-gray-200 bg-nova-white">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-8 md:px-16">
        <img src="/logo-nova.png" alt="NovaDigital" className="h-6 w-auto" />
        <a
          href="#lead-form"
          className="rounded-md bg-nova-black px-5 py-2 text-sm font-semibold text-nova-white transition-colors duration-200 ease-nova hover:bg-nova-gray-800"
        >
          Falar com a Nova
        </a>
      </div>
    </header>
  );
}
