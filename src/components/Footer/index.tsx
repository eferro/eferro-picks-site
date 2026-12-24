export function Footer() {
  return (
    <footer className="bg-white shadow-sm mt-auto">
      <div className="max-w-7xl 2xl:max-w-[96rem] mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4">
          <p className="text-center text-gray-600 text-sm">
            © {new Date().getFullYear()} Eduardo Ferro Aldama (eferro). All rights reserved.{' '}
            <a 
              href="https://www.eferro.net" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              Visit my website
            </a>
            {' · '}
            <a 
              href="https://eferro.github.io/eferro-picks-site/data/talks.json" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              JSON API
            </a>
          </p>
          <a href="https://librecounter.org/refer/show" target="_blank" rel="noopener noreferrer">
            <img 
              src="https://librecounter.org/counter.svg" 
              alt="Visit counter by LibreCounter"
              referrerPolicy="unsafe-url" 
              className="h-6 w-auto opacity-50 hover:opacity-75 transition-opacity"
            />
          </a>
        </div>
      </div>
    </footer>
  );
} 