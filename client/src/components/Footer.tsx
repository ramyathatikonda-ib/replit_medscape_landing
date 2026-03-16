export default function Footer() {
  const footerLinks = [
    { label: "Privacy Policy", url: "#" },
    { label: "Editorial Policy", url: "#" },
    { label: "Advertising Policy", url: "#" },
    { label: "Terms of Use", url: "#" },
    { label: "Your Privacy Choices", url: "#" },
  ];

  const footerSections = [
    {
      title: "About",
      links: [
        { label: "About Medscape", url: "#" },
        { label: "Medscape Staff", url: "#" },
        { label: "Market Research", url: "#" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", url: "#" },
        { label: "Contact Us", url: "#" },
      ],
    },
    {
      title: "Advertising",
      links: [
        { label: "Advertise with Us", url: "#" },
        { label: "Advertising Policy", url: "#" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Account Information", url: "#" },
        { label: "Newsletters & Alerts", url: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-[#00274E] text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-sm mb-3 text-blue-200">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.url} className="text-gray-300 text-xs hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-600 pt-6">
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                className="text-gray-400 text-xs hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-center text-gray-500 text-xs">
            All material on this website is protected by copyright, Copyright 2025 by WebMD LLC.
            This website also contains material copyrighted by 3rd parties.
          </p>
        </div>
      </div>
    </footer>
  );
}
